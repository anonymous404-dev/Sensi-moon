(async()=>{
 const data=await loadData(),devices=allDevices(data);
 shell('Sensitivity Generator',`<section class="pagehead"><div class="eyebrow">PERSONAL SETUP ENGINE</div><h1>SENSITIVITY <span class="gradient">GENERATOR</span></h1><p>Choose your device and performance details. The engine selects the closest matching record from your supplied dataset.</p></section>
 <section class="card"><div class="formgrid">
 <div class="field"><label>DEVICE MODEL</label><select id="device"><option value="">Choose a device</option>${deviceOptions(devices)}</select></div>
 <div class="field"><label>RAM</label><select id="ram">${[2,3,4,6,8,12,16,24].map(x=>`<option value="${x}">${x} GB</option>`).join('')}</select></div>
 <div class="field"><label>DISPLAY REFRESH PREFERENCE</label><select id="hz">${data.refresh.refresh_rate_options_hz.map(x=>`<option value="${x}" ${x===60?'selected':''}>${x} Hz</option>`).join('')}</select></div>
 <div class="field"><label>AIM STYLE</label><select id="style"><option>Steady</option></select></div>
 </div><div class="actions"><button class="btn" id="generate">⚡ GENERATE SENSITIVITY</button><button class="btn secondary" id="reset">RESET</button></div><div id="output" aria-live="polite"></div>
 <div class="field import-field"><label>IMPORT PROFILE JSON</label><input type="file" id="importFile" accept=".json,application/json"></div>
 </section>`);
 const device=$('#device'),ram=$('#ram'),hz=$('#hz'),style=$('#style'),output=$('#output');
 device.onchange=()=>{const d=devices.find(x=>x.id===device.value);if(d){if(d.ram_gb?.length)ram.value=d.ram_gb[0];if(d.refresh_rate_hz&&data.refresh.refresh_rate_options_hz.includes(d.refresh_rate_hz))hz.value=d.refresh_rate_hz;}};
 $('#reset').onclick=()=>{device.value='';ram.value='2';hz.value='60';style.value='Steady';output.innerHTML='';};
 function currentProfile(){const d=devices.find(x=>x.id===device.value),p=recommend(data.profiles,ram.value,hz.value,style.value);return {...p,...readSensitivityResult(),device:d?`${d.brand} ${d.model}`:'Custom device'};}
 $('#generate').onclick=()=>{const d=devices.find(x=>x.id===device.value),p=recommend(data.profiles,ram.value,hz.value,style.value);output.innerHTML=sensitivityMarkup(p,d?`${d.brand} ${d.model}`:'Custom device');
 const result=()=>({...p,...readSensitivityResult(),device:d?`${d.brand} ${d.model}`:'Custom device'});
 $('#copyProfile').onclick=()=>{const v=result();safeCopy(`AURORA SENSI OB56\n${SENS_KEYS.map(([label,key])=>`${label}: ${v[key]}`).join('\n')}`);};
 $('#saveProfile').onclick=()=>{const saved=saveLocalProfile(result());alert(`Saved ${saved.name} to this device.`);};
 $('#exportProfile').onclick=()=>downloadJSON('aurora-sensitivity-profile.json',result());
 };
 $('#importFile').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;try{const p=JSON.parse(await file.text());const values=SENS_KEYS.map(([,k])=>Number(p[k]));if(values.some(v=>!Number.isFinite(v)||v<0||v>200))throw new Error('Invalid sensitivity values');output.innerHTML=sensitivityMarkup({...p,...Object.fromEntries(SENS_KEYS.map(([,k])=>[k,Number(p[k])]))},p.device||'Imported profile');$('#copyProfile').onclick=()=>safeCopy(SENS_KEYS.map(([label,k])=>`${label}: ${readSensitivityResult()[k]}`).join('\n'));$('#saveProfile').onclick=()=>{saveLocalProfile({...p,...readSensitivityResult()});alert('Imported profile saved locally.');};$('#exportProfile').onclick=()=>downloadJSON('aurora-imported-profile.json',{...p,...readSensitivityResult()});}catch(err){alert('Could not import this profile. Check that it contains six numeric values from 0 to 200.');}e.target.value='';};
})();