window.addEventListener('DOMContentLoaded', () => {
  const tabs = document.getElementById('modeTabs');
  const clockTab = document.getElementById('tab-clock');
  if (!tabs || !clockTab) return;

  const btn = document.createElement('button');
  btn.dataset.m = 'extra';
  btn.textContent = '✨ Екстра v2.0';
  tabs.appendChild(btn);

  const panel = document.createElement('div');
  panel.id = 'tab-extra';
  panel.className = 'box';
  panel.style.display = 'none';
  panel.innerHTML = `
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
      <button class="exBtn act" data-ex="weather">🌤 Погода</button>
      <button class="exBtn" data-ex="qr">📱 QR-код</button>
      <button class="exBtn" data-ex="games2">🕹 Ігри+</button>
      <button class="exBtn" data-ex="3d">🧊 3D / Космос</button>
      <button class="exBtn" data-ex="zen">🔥 Камін / Рибки</button>
      <button class="exBtn" data-ex="tools">📐 Рівень / Кубик</button>
      <button class="exBtn" data-ex="morse">📡 Азбука Морзе</button>
    </div>
    <div id="ex-weather" class="exSub">
      <input id="wCity" value="Poltava" style="width:130px;">
      <button id="btnGetW" class="ok">🔄 Оновити</button>
      <select id="wForceFx" style="margin-left:4px;">
        <option value="auto">Авто (з інтернету)</option>
        <option value="sun">☀️ Тест: Ясно (бліки)</option>
        <option value="cloud">☁️ Тест: Хмарно</option>
        <option value="rain">🌧 Тест: Дощ + бризки</option>
        <option value="snow">❄️ Тест: Сніг</option>
      </select>
      <div id="wStatus" style="font-size:12px;margin-top:4px;">Натисніть Оновити</div>
    </div>
    <div id="ex-qr" class="exSub" style="display:none;">
      <input id="qrText" value="https://github.com" style="width:220px;">
      <button id="btnGenQR" class="ok">⚡ Створити QR</button>
    </div>
    <div id="ex-games2" class="exSub" style="display:none;">
      <button id="gFlappy" class="act">🐦 Flappy Bird</button>
      <button id="gArkanoid">🧱 Арканоїд</button>
      <button id="g2Reset">🔄 Заново</button>
      <span style="margin-left:8px;">Рахунок: <b id="g2Score">0</b></span>
      <div style="margin-top:6px;display:flex;gap:8px;">
        <button id="g2Left" style="padding:8px 18px;">⬅</button>
        <button id="g2Act" style="padding:8px 18px;">⬆ Стрибок / Старт</button>
        <button id="g2Right" style="padding:8px 18px;">➡</button>
      </div>
    </div>
    <div id="ex-3d" class="exSub" style="display:none;">
      <button class="scBtn act" data-sc="cube">🧊 3D Куб</button>
      <button class="scBtn" data-sc="stars">🌌 Зірки</button>
      <button class="scBtn" data-sc="matrix2">🟩 Матриця</button>
      <button id="btnGyro">📱 Гіроскоп: ВИМК</button>
    </div>
    <div id="ex-zen" class="exSub" style="display:none;">
      <button class="znBtn act" data-zn="fire">🔥 Камін</button>
      <button class="znBtn" data-zn="fish">🐠 Акваріум</button>
      <button class="znBtn" data-zn="rain2">🌧 Дощ</button>
    </div>
    <div id="ex-tools" class="exSub" style="display:none;">
      <button class="tlBtn act" data-tl="level">📐 Ватерпас</button>
      <button class="tlBtn" data-tl="dice">🎲 Кубик D6</button>
      <button class="tlBtn" data-tl="coin">🪙 Монетка</button>
      <button id="btnRoll" class="ok">🎯 Кинути!</button>
    </div>
    <div id="ex-morse" class="exSub" style="display:none;">
      <div style="font-size:11px;background:#111;padding:6px;border-radius:6px;margin-bottom:6px;line-height:1.4;">
        <b>Алфавіт Морзе:</b> A .- | B -... | C -.-. | D -.. | E . | F ..-. | G --. | H .... | I .. | J .--- | K -.- | L .-.. | M -- | N -. | O --- | P .--. | Q --.- | R .-. | S ... | T - | U ..- | V ...- | W .-- | X -..- | Y -.-- | Z --..
      </div>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
        <button id="btnMorseKey" style="padding:12px 20px;font-size:15px;background:#0a84ff;color:#fff;border-radius:8px;">🔘 КЛЮЧ (Клік = . | Тримати = -)</button>
        <button id="btnMorseSpace">␣ Пробіл</button>
        <button id="btnMorseBack">⌫</button>
        <button id="btnMorseClear">🗑</button>
      </div>
      <div style="margin-top:6px;font-size:13px;">Код: <b id="mCode" style="color:#ffd60a;"></b> | Слово: <b id="mWord" style="color:#30d158;"></b></div>
      <div style="margin-top:6px;display:flex;gap:8px;align-items:center;">
        <button id="btnMorseOLED" class="ok">📺 Вивести на OLED</button>
        <label><input type="checkbox" id="mScroll" checked> Біжуча прокрутка</label>
      </div>
    </div>
  `;
  clockTab.parentNode.insertBefore(panel, clockTab.nextSibling);

  document.querySelectorAll('#modeTabs button').forEach(b => b.onclick = () => {
    document.querySelectorAll('#modeTabs button').forEach(x => x.classList.remove('act'));
    b.classList.add('act'); appMode = b.dataset.m;
    ['studio','slide','mirror','eq','anim','ticker','eyes','game','clock','export','extra'].forEach(t => {
      const el = document.getElementById('tab-' + t); if (el) el.style.display = (t === appMode) ? 'block' : 'none';
    });
    if (appMode === 'game') initGame();
  });

  let exSub = 'weather';
  document.querySelectorAll('.exBtn').forEach(b => b.onclick = () => {
    document.querySelectorAll('.exBtn').forEach(x => x.classList.remove('act'));
    b.classList.add('act'); exSub = b.dataset.ex;
    document.querySelectorAll('.exSub').forEach(s => s.style.display = 'none');
    document.getElementById('ex-' + exSub).style.display = 'block';
    if (exSub === 'qr') makeQR();
    if (exSub === 'weather' && !wData) fetchWeather();
  });

  let wData = null;
  const snowFlakes = Array.from({length: 28}, () => ({x: Math.random()*128, y: Math.random()*64, s: Math.random()*0.8+0.4, ph: Math.random()*6}));
  const wRain = Array.from({length: 22}, () => ({x: Math.random()*128, y: Math.random()*64, sp: Math.random()*2+3}));
  const splashes = [];

  function parseWeatherType(code) {
    if (code === 0 || code === 1) return { type: 'sun', label: 'Ясно' };
    if (code >= 2 && code <= 48) return { type: 'cloud', label: 'Хмарно' };
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return { type: 'rain', label: 'Дощ' };
    if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return { type: 'snow', label: 'Сніг' };
    return { type: 'cloud', label: 'Хмарно' };
  }

  async function fetchWeather() {
    const city = document.getElementById('wCity').value.trim() || 'Poltava';
    document.getElementById('wStatus').textContent = 'Завантаження...';
    try {
      const geoUrl = 'https:/' + '/geocoding-api.' + 'open-meteo' + '.com/v1/search?count=1&name=' + encodeURIComponent(city);
      const g = await (await fetch(geoUrl)).json();
      if (!g.results || !g.results.length) { document.getElementById('wStatus').textContent = 'Місто не знайдено'; return; }
      const { latitude, longitude, name } = g.results[0];
      const wUrl = 'https:/' + '/api.' + 'open-meteo' + '.com/v1/forecast?latitude=' + latitude + '&longitude=' + longitude + '&current_weather=true';
      const w = await (await fetch(wUrl)).json();
      const info = parseWeatherType(w.current_weather.weathercode);
      wData = { name, temp: Math.round(w.current_weather.temperature), wind: Math.round(w.current_weather.windspeed), type: info.type, label: info.label };
      document.getElementById('wStatus').textContent = `${name}: ${wData.temp}°C (${info.label}), вітер ${wData.wind} км/год`;
    } catch(e) { document.getElementById('wStatus').textContent = 'Помилка мережі'; }
  }
  document.getElementById('btnGetW').onclick = fetchWeather;

  let qrBuf = new Uint8Array(W * H);
  function makeQR() {
    if (typeof qrcode === 'undefined') return;
    const txt = document.getElementById('qrText').value || 'Arduino OLED';
    const qr = qrcode(0, 'L'); qr.addData(txt); qr.make();
    const cnt = qr.getModuleCount(), scale = Math.max(1, Math.floor(60 / cnt));
    const ox = Math.floor((W - cnt * scale) / 2), oy = Math.floor((H - cnt * scale) / 2);
    qrBuf.fill(0);
    for (let r = 0; r < cnt; r++) for (let c = 0; c < cnt; c++) {
      if (qr.isDark(r, c)) {
        for (let dy = 0; dy < scale; dy++) for (let dx = 0; dx < scale; dx++) {
          const px = ox + c * scale + dx, py = oy + r * scale + dy;
          if (px >= 0 && px < W && py >= 0 && py < H) qrBuf[py * W + px] = 1;
        }
      }
    }
  }
  document.getElementById('btnGenQR').onclick = makeQR;
  let g2Type = 'flappy', g2Score = 0, g2Over = false, fbY = 30, fbV = 0, pipes = [{x:120, gap:22}];
  let padX = 50, bx = 64, by = 45, bvx = 2.2, bvy = -2.2, bricks = [];
  function initG2() {
    g2Over = false; g2Score = 0; document.getElementById('g2Score').textContent = 0;
    if (g2Type === 'flappy') { fbY = 28; fbV = 0; pipes = [{x:125, gap:18}, {x:195, gap:26}]; }
    else { padX = 50; bx = 64; by = 48; bvx = 2; bvy = -2.2; bricks = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) bricks.push({x: c*15+4, y: r*6+4, on: true}); }
  }
  document.getElementById('gFlappy').onclick = e => { g2Type='flappy'; e.target.classList.add('act'); document.getElementById('gArkanoid').classList.remove('act'); initG2(); };
  document.getElementById('gArkanoid').onclick = e => { g2Type='ark'; e.target.classList.add('act'); document.getElementById('gFlappy').classList.remove('act'); initG2(); };
  document.getElementById('g2Reset').onclick = initG2;
  document.getElementById('g2Act').onclick = () => { if (g2Over) return initG2(); if (g2Type === 'flappy') fbV = -4.2; };
  document.getElementById('g2Left').onclick = () => { padX = Math.max(0, padX - 14); };
  document.getElementById('g2Right').onclick = () => { padX = Math.min(W - 26, padX + 14); };

  let scType = 'cube', gyroOn = false, tiltX = 0, tiltY = 0, angX = 0, angY = 0;
  const stars = Array.from({length:45}, () => ({x:(Math.random()-0.5)*128, y:(Math.random()-0.5)*64, z:Math.random()*64+1}));
  const matDrops = Array.from({length:32}, () => Math.random()*64);
  document.querySelectorAll('.scBtn').forEach(b => b.onclick = () => { document.querySelectorAll('.scBtn').forEach(x=>x.classList.remove('act')); b.classList.add('act'); scType=b.dataset.sc; });
  document.getElementById('btnGyro').onclick = async e => {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') { try { await DeviceOrientationEvent.requestPermission(); } catch(err){} }
    gyroOn = !gyroOn; e.target.textContent = gyroOn ? '📱 Гіроскоп: УВІМК' : '📱 Гіроскоп: ВИМК';
  };
  window.addEventListener('deviceorientation', e => { if (e.gamma !== null) { tiltX = e.gamma * 0.05; tiltY = (e.beta - 45) * 0.05; } });

  let znType = 'fire';
  const fireBuf = new Uint8Array(W * H);
  const fishes = [{x:20,y:20,vx:1.2},{x:80,y:42,vx:-1},{x:50,y:30,vx:1.5}];
  const rainDrops = Array.from({length:30}, () => ({x:Math.random()*W, y:Math.random()*H}));
  document.querySelectorAll('.znBtn').forEach(b => b.onclick = () => { document.querySelectorAll('.znBtn').forEach(x=>x.classList.remove('act')); b.classList.add('act'); znType=b.dataset.zn; });

  let tlType = 'level', diceVal = 6, coinSide = 'ОРЕЛ', rollAnim = 0;
  document.querySelectorAll('.tlBtn').forEach(b => b.onclick = () => { document.querySelectorAll('.tlBtn').forEach(x=>x.classList.remove('act')); b.classList.add('act'); tlType=b.dataset.tl; });
  document.getElementById('btnRoll').onclick = () => { rollAnim = 15; diceVal = Math.floor(Math.random() * 6) + 1; coinSide = Math.random() < 0.5 ? 'ОРЕЛ' : 'РЕШКА'; };

  const MORSE_MAP = {'.-':'A','-...':'B','-.-.':'C','-..':'D','.':'E','..-.':'F','--.':'G','....':'H','..':'I','.---':'J','-.-':'K','.-..':'L','--':'M','-.':'N','---':'O','.--.':'P','--.-':'Q','.-.':'R','...':'S','-':'T','..-':'U','...-':'V','.--':'W','-..-':'X','-.--':'Y','--..':'Z','-----':'0','.----':'1','..---':'2','...--':'3','....-':'4','.....':'5','-....':'6','--...':'7','---..':'8','----.':'9'};
  let curCode = '', morseWord = '', keyDownT = 0, letterTimer = null, morseOnOLED = false, morseScrollX = 128, mOsc = null, mAc = null;
  function beepStart() { try { if (!mAc) mAc = new (window.AudioContext || window.webkitAudioContext)(); mOsc = mAc.createOscillator(); mOsc.frequency.value = 650; mOsc.connect(mAc.destination); mOsc.start(); } catch(e){} }
  function beepStop() { try { if (mOsc) { mOsc.stop(); mOsc.disconnect(); mOsc = null; } } catch(e){} }

  const keyBtn = document.getElementById('btnMorseKey');
  keyBtn.addEventListener('pointerdown', e => { e.preventDefault(); clearTimeout(letterTimer); keyDownT = Date.now(); beepStart(); });
  keyBtn.addEventListener('pointerup', e => {
    e.preventDefault(); if (!keyDownT) return; beepStop();
    const dur = Date.now() - keyDownT; keyDownT = 0; curCode += (dur > 220) ? '-' : '.';
    document.getElementById('mCode').textContent = curCode;
    letterTimer = setTimeout(() => { morseWord += (MORSE_MAP[curCode] || '?'); curCode = ''; document.getElementById('mCode').textContent = ''; document.getElementById('mWord').textContent = morseWord; }, 850);
  });
  document.getElementById('btnMorseSpace').onclick = () => { morseWord += ' '; document.getElementById('mWord').textContent = morseWord; };
  document.getElementById('btnMorseBack').onclick = () => { if (curCode) curCode = curCode.slice(0,-1); else morseWord = morseWord.slice(0,-1); document.getElementById('mCode').textContent = curCode; document.getElementById('mWord').textContent = morseWord; };
  document.getElementById('btnMorseClear').onclick = () => { curCode = ''; morseWord = ''; document.getElementById('mCode').textContent = ''; document.getElementById('mWord').textContent = ''; morseOnOLED = false; };
  document.getElementById('btnMorseOLED').onclick = () => { morseOnOLED = true; morseScrollX = 128; };

  let cloudX = 0, sunT = 0;
  const exImgD = ctx.createImageData(W, H);

  setInterval(() => {
    if (appMode !== 'extra') return;
    let out = new Uint8Array(W * H);

    if (exSub === 'weather') {
      const modeFx = document.getElementById('wForceFx').value;
      const activeFx = modeFx === 'auto' ? (wData ? wData.type : 'sun') : modeFx;
      out = textToBuf(c => {
        const cityTxt = wData ? wData.name.toUpperCase() : 'POLTAVA';
        const tempTxt = wData ? ((wData.temp > 0 ? '+' : '') + wData.temp + '°C') : '+18°C';
        const labelTxt = modeFx === 'auto' ? (wData ? wData.label : 'Ясно') : {sun:'Ясно',cloud:'Хмарно',rain:'Дощ',snow:'Сніг'}[modeFx];
        c.font = 'bold 11px sans-serif'; c.fillText(cityTxt, 6, 13);
        c.font = 'bold 26px monospace'; c.fillText(tempTxt, 6, 42);
        c.font = '10px sans-serif'; c.fillText(labelTxt, 6, 58);

        if (activeFx === 'sun') {
          sunT += 0.15;
          const r = 10 + Math.sin(sunT) * 1.5;
          c.beginPath(); c.arc(104, 24, r, 0, Math.PI * 2); c.fill();
          for (let a = 0; a < 8; a++) {
            const ang = sunT * 0.4 + a * (Math.PI / 4);
            c.beginPath();
            c.moveTo(104 + Math.cos(ang) * (r + 3), 24 + Math.sin(ang) * (r + 3));
            c.lineTo(104 + Math.cos(ang) * (r + 7), 24 + Math.sin(ang) * (r + 7));
            c.stroke();
          }
        } else if (activeFx === 'cloud') {
          cloudX = (cloudX + 0.6) % 40;
          const cx = 86 + Math.sin(cloudX * 0.15) * 6;
          c.beginPath(); c.arc(cx, 26, 8, 0, Math.PI*2); c.arc(cx+9, 23, 10, 0, Math.PI*2); c.arc(cx+19, 26, 7, 0, Math.PI*2); c.fill();
        }
      });

      if (activeFx === 'snow') {
        snowFlakes.forEach(f => {
          f.y = (f.y + f.s) % 64;
          f.x = (f.x + Math.sin(f.y * 0.1 + f.ph) * 0.5 + 128) % 128;
          const px = Math.floor(f.x), py = Math.floor(f.y);
          out[py * W + px] = 1;
          if (f.s > 0.8 && px + 1 < W) out[py * W + px + 1] = 1;
        });
      } else if (activeFx === 'rain') {
        wRain.forEach(r => {
          r.y += r.sp;
          if (r.y >= 62) {
            splashes.push({ x: r.x, y: 62, life: 5 });
            r.y = 0; r.x = Math.random() * 128;
          }
          const px = Math.floor(r.x), py = Math.floor(r.y);
          if (py >= 0 && py < 63) { out[py * W + px] = 1; if (py + 1 < 63) out[(py + 1) * W + px] = 1; }
        });
        for (let i = splashes.length - 1; i >= 0; i--) {
          const sp = splashes[i];
          const d = 6 - sp.life;
          const lx = Math.floor(sp.x - d), rx = Math.floor(sp.x + d), sy = Math.max(0, 62 - Math.min(3, d));
          if (lx >= 0 && lx < W) out[sy * W + lx] = 1;
          if (rx >= 0 && rx < W) out[sy * W + rx] = 1;
          sp.life--;
          if (sp.life <= 0) splashes.splice(i, 1);
        }
      }
    } else if (exSub === 'qr') {
      out.set(qrBuf);
    } else if (exSub === 'games2') {
      if (g2Over) {
        out = textToBuf(c => { c.font='bold 13px monospace'; c.fillText('GAME OVER!', 24, 24); c.font='11px monospace'; c.fillText('Score: '+g2Score, 34, 46); });
      } else if (g2Type === 'flappy') {
        fbY += fbV; fbV += 0.45; if (fbY < 0 || fbY > 58) g2Over = true;
        for (let dy=0; dy<5; dy++) for (let dx=0; dx<6; dx++) out[Math.round(fbY+dy)*W + (22+dx)] = 1;
        pipes.forEach(p => {
          p.x -= 2.2;
          if (p.x < -10) { p.x = 132; p.gap = 10 + Math.floor(Math.random()*28); g2Score++; document.getElementById('g2Score').textContent = g2Score; }
          for (let x=Math.max(0,Math.round(p.x)); x<Math.min(W,Math.round(p.x+10)); x++) {
            for (let y=0; y<p.gap; y++) out[y*W+x] = 1;
            for (let y=p.gap+22; y<H; y++) out[y*W+x] = 1;
          }
          if (p.x < 28 && p.x + 10 > 22 && (fbY < p.gap || fbY + 5 > p.gap + 22)) g2Over = true;
        });
      } else {
        bx += bvx; by += bvy;
        if (bx <= 1 || bx >= W-3) bvx = -bvx;
        if (by <= 1) bvy = -bvy;
        if (by >= 57 && bx >= padX-2 && bx <= padX+28) bvy = -Math.abs(bvy);
        if (by > 63) g2Over = true;
        bricks.forEach(b => {
          if (!b.on) return;
          if (bx >= b.x && bx <= b.x+13 && by >= b.y && by <= b.y+4) { b.on = false; bvy = -bvy; g2Score++; document.getElementById('g2Score').textContent = g2Score; }
          for (let dy=0; dy<4; dy++) for (let dx=0; dx<13; dx++) out[(b.y+dy)*W+(b.x+dx)] = 1;
        });
        for (let dx=0; dx<26; dx++) { out[59*W+padX+dx]=1; out[60*W+padX+dx]=1; }
        for (let dy=0; dy<3; dy++) for (let dx=0; dx<3; dx++) { const px=Math.round(bx+dx), py=Math.round(by+dy); if(px>=0&&px<W&&py>=0&&py<H) out[py*W+px]=1; }
      }
    } else if (exSub === '3d') {
      if (scType === 'cube') {
        angX += gyroOn ? tiltY * 0.15 : 0.05; angY += gyroOn ? tiltX * 0.15 : 0.07;
        const pts = [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]].map(([x,y,z]) => {
          let y1 = y*Math.cos(angX) - z*Math.sin(angX), z1 = y*Math.sin(angX) + z*Math.cos(angX);
          let x2 = x*Math.cos(angY) + z1*Math.sin(angY), z2 = -x*Math.sin(angY) + z1*Math.cos(angY);
          const f = 55 / (z2 + 3.5);
          return [Math.round(64 + x2*f), Math.round(32 + y1*f)];
        });
        const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
        out = textToBuf(c => { c.lineWidth=1.5; edges.forEach(([a,b]) => { c.beginPath(); c.moveTo(pts[a][0],pts[a][1]); c.lineTo(pts[b][0],pts[b][1]); c.stroke(); }); });
      } else if (scType === 'stars') {
        stars.forEach(s => {
          s.z -= 1.8; if (s.z <= 1) { s.x=(Math.random()-0.5)*128; s.y=(Math.random()-0.5)*64; s.z=64; }
          const px = Math.round(64 + (s.x / s.z) * 32), py = Math.round(32 + (s.y / s.z) * 32);
          if (px>=0 && px<W && py>=0 && py<H) out[py*W+px] = 1;
        });
      } else {
        for (let i=0; i<32; i++) {
          matDrops[i] = (matDrops[i] + 1.5) % 64;
          for (let t=0; t<12; t+=2) { const y = Math.floor((matDrops[i]-t+64)%64); out[y*W + i*4 + 1] = 1; }
        }
      }
    } else if (exSub === 'zen') {
      if (znType === 'fire') {
        for (let x=0; x<W; x++) fireBuf[63*W+x] = Math.random() > 0.25 ? 255 : 0;
        for (let y=20; y<63; y++) for (let x=1; x<W-1; x++) {
          const v = ((fireBuf[(y+1)*W+x-1] + fireBuf[(y+1)*W+x] + fireBuf[(y+1)*W+x+1] + fireBuf[Math.min(63,y+2)*W+x]) >> 2) - 4;
          fireBuf[y*W+x] = v > 0 ? v : 0;
          if (fireBuf[y*W+x] > 95) out[y*W+x] = 1;
        }
      } else if (znType === 'fish') {
        out = textToBuf(c => {
          fishes.forEach(f => {
            f.x += f.vx; if (f.x > 118 || f.x < 10) f.vx = -f.vx;
            c.beginPath(); c.ellipse(f.x, f.y, 7, 4, 0, 0, Math.PI*2); c.fill();
            const dir = f.vx > 0 ? -1 : 1;
            c.beginPath(); c.moveTo(f.x+dir*6, f.y); c.lineTo(f.x+dir*12, f.y-4); c.lineTo(f.x+dir*12, f.y+4); c.fill();
          });
        });
      } else {
        rainDrops.forEach(r => { r.y = (r.y + 3.5) % 64; r.x = (r.x + 0.8) % 128; const x=Math.floor(r.x), y=Math.floor(r.y); out[y*W+x]=1; if(y+1<H)out[(y+1)*W+x]=1; });
      }
    } else if (exSub === 'tools') {
      if (tlType === 'level') {
        const bxPos = Math.max(16, Math.min(112, Math.round(64 + tiltX * 22)));
        out = textToBuf(c => {
          c.strokeRect(10, 22, 108, 20);
          c.beginPath(); c.moveTo(54, 22); c.lineTo(54, 42); c.moveTo(74, 22); c.lineTo(74, 42); c.stroke();
          c.beginPath(); c.arc(bxPos, 32, 7, 0, Math.PI*2); c.fill();
          c.font='10px monospace'; c.fillText('Кут: ' + Math.round(tiltX*18) + '°', 42, 56);
        });
      } else {
        if (rollAnim > 0) rollAnim--;
        const showTxt = tlType === 'dice' ? ('[ ' + (rollAnim>0 ? (Math.floor(Math.random()*6)+1) : diceVal) + ' ]') : (rollAnim>0 ? '...' : coinSide);
        out = textToBuf(c => { c.font='bold 22px monospace'; c.fillText(showTxt, 26, 40); });
      }
    } else if (exSub === 'morse') {
      out = textToBuf(c => {
        if (morseOnOLED && morseWord) {
          c.font='bold 22px sans-serif';
          if (document.getElementById('mScroll').checked) {
            morseScrollX -= 2.2;
            if (morseScrollX < -morseWord.length * 14) morseScrollX = 128;
            c.fillText(morseWord, morseScrollX, 42);
          } else {
            c.fillText(morseWord, 6, 42);
          }
        } else {
          c.font='bold 14px monospace'; c.fillText(curCode || '...', 8, 22);
          c.font='bold 18px sans-serif'; c.fillText(morseWord || 'Тисни КЛЮЧ', 8, 50);
        }
      });
    }

    frame = out;
    for (let y=0; y<H; y++) for (let x=0; x<W; x++) {
      const i = (y*W+x)*4, on = frame[y*W+x];
      exImgD.data[i] = on?(y<16?255:0):10; exImgD.data[i+1] = on?(y<16?215:191):11; exImgD.data[i+2] = on?(y<16?0:255):16; exImgD.data[i+3] = 255;
    }
    ctx.putImageData(exImgD, 0, 0);
    if (live && isConn) sendToOLED(frame, false);
  }, 55);
});
