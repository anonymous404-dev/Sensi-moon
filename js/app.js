const AURORA_CHANNEL='https://whatsapp.com/channel/0029VbC3YN5vKAEvtoKsC2r';
const AURORA_UNLOCK_KEY='aurora_ob56_channel_gate_v2';
const AURORA_MUSIC_KEY='aurora_theme_enabled_v1';
const AURORA_ASSET_PREFIX=location.pathname.includes('/admin/')?'../':'';
function auroraGate(){
 if(localStorage.getItem(AURORA_UNLOCK_KEY)==='1') return false;
 document.body.innerHTML=`<main class="gate-screen">
 <section class="gate-card">
  <div class="gate-brand"><img class="brand-logo-large" src="assets/zoro-x-panel-logo.png" alt="ZORO X PANEL logo"><span class="brand-name">ZORO X PANEL</span><small>ELITE GAMING CONTROL SYSTEM</small></div>
  <div class="gate-step">WINTERLANDS BEFORE DAWN · ZORO X PANEL</div><button class="music-toggle gate-music" id="gateMusic" type="button">♫ THEME MUSIC</button><audio id="gateTheme" src="assets/winterland-theme.mp3" loop preload="auto"></audio>
  <div class="winter-gate-art" role="img" aria-label="Winterlands Before Dawn artwork"></div>
  <h1>STEP INTO A <em>NEW DAWN.</em></h1>
  <p class="gate-copy">A winter-inspired Free Fire toolkit. Explore device-based sensitivity starting points, compare setups and build a HUD that feels right for you.</p>
  <div class="tip-panel"><span class="tip-label">QUICK GAME TIP 01</span><strong>TRACK FIRST. DRAG SECOND.</strong><p>Keep your crosshair near upper-body level while moving. Make small, controlled adjustments instead of over-dragging.</p></div>
  <div class="tip-panel"><span class="tip-label">QUICK GAME TIP 02</span><strong>CHANGE ONE SETTING AT A TIME.</strong><p>Test a sensitivity change in training before adjusting another value. Consistency makes it easier to notice what works.</p></div>
  <div class="channel-step">
   <a class="btn channel-btn" id="channelOpen" href="${AURORA_CHANNEL}" target="_blank" rel="noopener">FOLLOW WHATSAPP CHANNEL ↗</a>
   <button class="btn continue-btn" id="channelContinue" disabled>ENTER ZORO X PANEL</button>
   <small id="channelHint">Open the channel link, return here, then enter. Membership is not verified by this website.</small>
  </div>
  <div class="gate-credit">PLAYER TOOLKIT <b>· FREE COMMUNITY PROJECT</b></div>
 </section></main>`;
 let opened=false;
 const gateAudio=document.getElementById('gateTheme'),gateMusic=document.getElementById('gateMusic');
 const playGateMusic=async()=>{try{await gateAudio.play();localStorage.setItem(AURORA_MUSIC_KEY,'1');gateMusic.textContent='Ⅱ MUSIC ON';}catch(e){gateMusic.textContent='♫ TAP FOR MUSIC';}};
 if(localStorage.getItem(AURORA_MUSIC_KEY)!=='0'){playGateMusic();const gesture=()=>{if(localStorage.getItem(AURORA_MUSIC_KEY)!=='0'&&gateAudio.paused)playGateMusic();};document.addEventListener('pointerdown',gesture,{once:true});document.addEventListener('keydown',gesture,{once:true});}
 gateMusic.addEventListener('click',async()=>{if(gateAudio.paused)await playGateMusic();else{gateAudio.pause();localStorage.setItem(AURORA_MUSIC_KEY,'0');gateMusic.textContent='♫ MUSIC OFF';}});
 document.getElementById('channelOpen').addEventListener('click',()=>{opened=true;const b=document.getElementById('channelContinue');b.disabled=false;document.getElementById('channelHint').textContent='Channel link opened. Return here and enter the toolkit.';});
 document.getElementById('channelContinue').addEventListener('click',()=>{if(opened){localStorage.setItem(AURORA_UNLOCK_KEY,'1');location.reload();}});
 return true;
}
const AURORA_GATED=auroraGate();
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const pages=[['Home','index.html'],['Generate','generator.html'],['Devices','devices.html'],['Compare','compare.html'],['HUD Gallery','hud-builder.html'],['DPI Tool','dpi-calculator.html'],['Crosshair Tips','crosshair-guide.html'],['Saved Profiles','profiles.html']];
function shell(title,body){
 if(AURORA_GATED)return;
 document.title=title+' | ZORO X PANEL';
 document.body.innerHTML=`<header class="top"><div class="wrap nav"><a class="brand" href="index.html"><img class="brand-logo" src="assets/zoro-x-panel-logo.png" alt="ZORO X PANEL logo"><span class="brand-name">ZORO <b>X PANEL</b></span></a><button class="menu" id="menu" aria-expanded="false">MENU</button><button class="music-toggle" id="siteMusic" aria-label="Toggle theme music" aria-pressed="false">♫ MUSIC OFF</button><audio id="siteTheme" src="assets/winterland-theme.mp3" loop preload="auto"></audio><nav class="links" id="links">${pages.map(([n,u])=>`<a href="${u}" class="${location.pathname.endsWith(u)?'active':''}">${n}</a>`).join('')}</nav></div></header><main class="wrap">${body}</main><footer class="footer"><div class="wrap">ZORO X PANEL · Community-made settings guide. Not affiliated with Garena. Recommendations are starting points, not guaranteed results.</div></footer>`;
 $('#menu').onclick=()=>{const open=$('#links').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open));};
 const music=$('#siteMusic'),audio=$('#siteTheme');
 if(music&&audio){
   let enabled=localStorage.getItem(AURORA_MUSIC_KEY)!=='0';
   const paint=()=>{music.textContent=audio.paused?'♫ MUSIC OFF':'♫ MUSIC ON';music.setAttribute('aria-pressed',String(!audio.paused));};
   const start=async()=>{try{await audio.play();localStorage.setItem(AURORA_MUSIC_KEY,'1');paint();}catch(e){music.textContent='TAP FOR MUSIC';}};
   if(enabled){start();const firstGesture=()=>{if(localStorage.getItem(AURORA_MUSIC_KEY)!=='0'&&audio.paused)start();};document.addEventListener('pointerdown',firstGesture,{once:true});document.addEventListener('keydown',firstGesture,{once:true});}
   music.onclick=async()=>{if(audio.paused){await start();}else{audio.pause();localStorage.setItem(AURORA_MUSIC_KEY,'0');paint();}};
   audio.addEventListener('play',paint);audio.addEventListener('pause',paint);
 }
}
async function loadData(){
 const get=async path=>{const response=await fetch(path);if(!response.ok)throw new Error(`Unable to load ${path} (${response.status})`);return response;};
 const [d,r,c]=await Promise.all([get('data/devices.json').then(x=>x.json()),get('data/refresh-rates.json').then(x=>x.json()),get('data/sensitivity-profiles.csv').then(x=>x.text())]);
 return {devices:d,refresh:r,profiles:parseCSV(c)};
}
function parseCSV(s){
 const rows=[];let row=[],cell='',quoted=false;
 for(let i=0;i<s.length;i++){const ch=s[i];if(ch==='"'){if(quoted&&s[i+1]==='"'){cell+='"';i++;}else quoted=!quoted;}else if(ch===','&&!quoted){row.push(cell);cell='';}else if((ch==='\n'||ch==='\r')&&!quoted){if(ch==='\r'&&s[i+1]==='\n')i++;row.push(cell);if(row.some(v=>v!==''))rows.push(row);row=[];cell='';}else cell+=ch;}
 if(cell.length||row.length){row.push(cell);rows.push(row);}const keys=rows.shift()||[];
 return rows.map(vals=>Object.fromEntries(keys.map((k,i)=>[k,vals[i]===''||vals[i]===undefined?vals[i]:Number.isNaN(Number(vals[i]))?vals[i]:Number(vals[i])])));
}
function allDevices(data){return data.devices.brands.flatMap(b=>b.models.map(m=>({...m,brand:b.brand})));}
function deviceOptions(devices){return devices.map(d=>`<option value="${d.id}">${d.brand} ${d.model}</option>`).join('')}
function safeCopy(text){if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>alert('Copied!'));else alert(text)}
