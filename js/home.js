(async()=>{const d=await loadData();shell('Home',`
<section class="winterland-feature">
 <div class="winterland-image"></div><div class="winterland-overlay"></div>
 <div class="winterland-copy"><span class="winterland-label">ZORO X PANEL · WINTERLANDS BEFORE DAWN</span>
 <h2>STEP INTO<br><span>A NEW DAWN.</span></h2>
 <p>Winter atmosphere. Focused aim. Your own playstyle.</p>
 <a class="btn winterland-cta" href="generator.html">ENTER THE AIM LAB</a></div>
 <div class="winterland-bottom"><span>WINTERLANDS / OB56</span><span>PRECISION STARTS HERE</span></div>
</section>
<section class="hero hero-text">
 <div class="hero-copy">
  <div class="eyebrow">OB56 COMMUNITY AIM LAB · PLAYER EDITION</div>
  <h1>YOUR AIM.<br><span class="gradient">YOUR CONTROL.</span></h1>
  <p class="lead">Welcome to ZORO X PANEL — a practical Free Fire toolkit built to help you explore device-based sensitivity starting points, compare setups and shape a HUD that feels natural to play.</p>
  <div class="actions"><a class="btn" href="generator.html">⚡ GENERATE MY SENSI</a><a class="btn secondary" href="devices.html">EXPLORE DEVICES</a></div>
  <p class="muted hero-meta">${d.profiles.length} supplied profiles · ${d.devices.brands.length} brands · ${allDevices(d).length} device entries</p>
 </div>
 <aside class="winter-hero">
  <div class="winter-hero-image" aria-label="Winterlands Before Dawn artwork"></div>
  <div class="winter-hero-shade"></div>
  <div class="winter-hero-caption"><span>WINTERLANDS BEFORE DAWN</span><strong>A NEW DAWN FOR YOUR AIM.</strong><small>OB56 COMMUNITY AIM LAB</small></div>
 </aside>
</section>
<section class="section">
 <div class="section-head"><div><div class="eyebrow">THE PLAYER'S TOOLKIT</div><h2>CHOOSE YOUR NEXT MOVE</h2><p class="sub">Fast, lightweight tools designed for mobile players.</p></div></div>
 <div class="grid">
  <a class="card feature-card" href="generator.html"><div class="icon">🎯</div><h3>Sensitivity Generator</h3><p>Find a dataset-based starting profile using your device, RAM and refresh preference.</p><span>OPEN TOOL ↗</span></a>
  <a class="card feature-card" href="devices.html"><div class="icon">📱</div><h3>Device Database</h3><p>Search device entries and check which specifications are confirmed or still need verification.</p><span>EXPLORE ↗</span></a>
  <a class="card feature-card" href="compare.html"><div class="icon">⚖️</div><h3>Compare Profiles</h3><p>Compare supplied sensitivity profiles side by side before choosing a starting point.</p><span>COMPARE ↗</span></a>
  <a class="card feature-card" href="hud-builder.html"><div class="icon">🕹️</div><h3>HUD Gallery & Builder</h3><p>Review the supplied two- and three-finger HUD references and arrange sample controls.</p><span>BUILD HUD ↗</span></a>
  <a class="card feature-card" href="dpi-calculator.html"><div class="icon">⌗</div><h3>DPI Utility</h3><p>Understand display density and scaling without assuming one DPI fits every phone.</p><span>OPEN UTILITY ↗</span></a>
  <a class="card feature-card" href="crosshair-guide.html"><div class="icon">✛</div><h3>Aim & Crosshair Tips</h3><p>Simple practice principles for steadier tracking and more consistent aim.</p><span>READ TIPS ↗</span></a>
 </div>
</section>
<section class="section tips-section">
 <div class="eyebrow">AURORA FIELD GUIDE</div><h2>4 SMALL HABITS. BETTER CONTROL.</h2>
 <div class="tip-grid">
  <article class="tip-card"><b>01 / TRACK</b><h3>Keep your crosshair ready</h3><p>Move with your crosshair near the level where opponents are likely to appear. Avoid starting every engagement by flicking from the floor.</p></article>
  <article class="tip-card"><b>02 / TUNE</b><h3>Make one change at a time</h3><p>Adjust one sensitivity value, test it in training, then decide whether it helped. Changing everything together makes results hard to judge.</p></article>
  <article class="tip-card"><b>03 / CONTROL</b><h3>Use a comfortable HUD</h3><p>Place buttons where your fingers can reach them naturally. Comfort and repeatability matter more than copying another player's layout.</p></article>
  <article class="tip-card"><b>04 / PRACTICE</b><h3>Build consistency first</h3><p>Practice the same movement and aim routine for a few sessions before deciding a profile is not working.</p></article>
 </div>
</section>
<section class="section">
 <div class="creator-card"><div><div class="eyebrow">CREATOR</div><h2>BUILT FOR THE COMMUNITY.</h2><p class="sub">AURORA SENSI OB56 is a free community toolkit. Use the recommendations as starting points and personalize them in-game.</p><a class="btn secondary" href="https://www.instagram.com/_n4ndhu_sudo_su/" target="_blank" rel="noopener">VISIT CREATOR ↗</a></div></div>
</section>
`);})();