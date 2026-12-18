function recommend(profiles,ram,hz,style='Steady'){
 const candidates=profiles.filter(p=>Number(p.RAM_GB)===Number(ram));
 const pool=candidates.length?candidates:profiles;
 return pool.reduce((best,p)=>{
  const score=Math.abs(Number(p.Refresh_Rate_Hz)-Number(hz))+(p.Aim_Style===style?0:1000);
  return !best||score<best.score?{p,score}:best;
 },null).p;
}
const SENS_KEYS=[['General','General'],['Red Dot','Red_Dot'],['2X Scope','2X_Scope'],['4X Scope','4X_Scope'],['Sniper Scope','Sniper_Scope'],['Free Look','Free_Look']];
function sensitivityMarkup(p,device){
 const values=SENS_KEYS.map(([label,key])=>`<label class="sens-edit"><span>${label}</span><input type="number" min="0" max="200" step="1" data-sens="${key}" value="${Math.max(0,Math.min(200,Number(p[key])||0))}"><small class="sens-track"><i style="width:${Math.max(0,Math.min(100,(Number(p[key])||0)/2))}%"></i></small></label>`).join('');
 return `<div class="result"><div class="pill">PROFILE ${p.Profile||'CUSTOM'} · ${p.Aim_Style||'Steady'}</div><h2>Your sensitivity setup</h2><p class="muted">${device} · ${p.RAM_GB} GB RAM · closest dataset refresh group: ${p.Refresh_Rate_Hz} Hz</p><div class="sens-edit-grid">${values}</div><div class="actions"><button class="btn" id="copyProfile">COPY ALL VALUES</button><button class="btn secondary" id="saveProfile">SAVE PROFILE</button><button class="btn secondary" id="exportProfile">EXPORT JSON</button></div><div class="notice">All six values are editable on a 0–200 scale. Dataset values are community starting points, not official or guaranteed device-specific settings.</div></div>`;
}
function readSensitivityResult(){
 const out={};document.querySelectorAll('[data-sens]').forEach(input=>{out[input.dataset.sens]=Math.max(0,Math.min(200,Math.round(Number(input.value)||0)));input.value=out[input.dataset.sens];});return out;
}
function downloadJSON(filename,data){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);}
function saveLocalProfile(profile){
 const key='aurora_saved_profiles_v1';const list=JSON.parse(localStorage.getItem(key)||'[]');const record={...profile,id:'local-'+Date.now(),name:profile.name||`My Profile ${list.length+1}`,savedAt:new Date().toISOString()};list.unshift(record);localStorage.setItem(key,JSON.stringify(list));return record;
}
