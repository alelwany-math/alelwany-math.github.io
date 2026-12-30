/* ثيم "سبورة العنكبوت": أسود وأحمر وطباشير وأيقونات زجاجية */
(() => {
  const chalk = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" fill="none" stroke="#ffffff" stroke-opacity=".17">
  <g font-family="serif" font-size="17" fill="#ffffff" fill-opacity=".2" stroke="none"><text x="20" y="40">a² + b² = c²</text><text x="250" y="130">∫ x dx = x²/2 + C</text><text x="40" y="250">(a+b)² = a²+2ab+b²</text><text x="270" y="330">A = π r²</text><text x="90" y="400">sin²θ + cos²θ = 1</text>
  <text x="240" y="45" fill="#ff2b3a" fill-opacity=".45">y = mx + b</text><text x="30" y="145" fill="#ff2b3a" fill-opacity=".45">x = (−b ± √Δ) / 2a</text></g>
  <circle cx="340" cy="230" r="55"/><path d="M340 175L388 258H292Z"/><path d="M20 340H170M95 280V400M30 340q32-70 65 0t65 0"/><path d="M150 190l80 0-80-90z"/></svg>`;
  document.head.insertAdjacentHTML('beforeend', `<style>
  :root{--navy:#0b0b0e;--gold:#e81c2e;--bg:#0b0b0e;--ink:#f4f4f6;--muted:#b9b9c2}
  body{background:url("data:image/svg+xml,${encodeURIComponent(chalk)}") var(--bg);color:var(--ink)}
  header{position:relative;overflow:hidden;border-bottom:6px solid var(--gold);
    background:#0b0b0e}
  header>.wrap{position:relative;z-index:1}
  footer{border-top:3px solid var(--gold)}
  h1{text-shadow:0 4px 14px #000c}
  h1 span{color:#ff2b3d}
  h2::after{transform:skewX(-30deg)}
  .card,.step,.q,#start,#sent,#result,.empty{background:#141419e6;color:var(--ink);border:2px solid #fff;border-radius:6px;box-shadow:7px 7px 0 var(--gold)}
  .card:hover,.card:active{translate:-2px -4px;box-shadow:10px 11px 0 var(--gold)}
  .card::before{background:radial-gradient(#0006 2px,transparent 2.5px) 0 0/9px 9px,var(--gold)}
  input,.answer,.filters button,.q button{background:#1d1d24;color:#fff;border-color:#55555f}
  .btn,.filters button[aria-pressed=true]{background:var(--gold)!important;color:#fff!important;border:2px solid #fff}
  .btn{border-radius:4px;box-shadow:4px 4px 0 #000}
  .q button.pick{background:linear-gradient(160deg,#ffffff70,#3b82f6b3 40%,#1d4ed8d9);box-shadow:inset 0 1px 2px #ffffffd0,inset 0 -8px 16px #93c5fd80,0 8px 22px #2563eb80!important}
  .q button.ok{background:#0f3d22;border-color:#22c55e}
  .q button.no{background:#4a0710;border-color:#ff5a66}
  .review.good{background:#0f3d22}.review.bad{background:#4a0710}
  .timebar{background:#000;border:2px solid var(--gold)}
  .logo,.art span,.step b,.wa i{background:linear-gradient(145deg,#ffffff4d,#ffffff0d 45%,#e81c2e40)!important;color:#fff!important;
    border:1px solid #ffffff80!important;-webkit-backdrop-filter:blur(9px) saturate(1.8);backdrop-filter:blur(9px) saturate(1.8);
    box-shadow:inset 0 2px 3px #ffffffb0,inset 0 -6px 12px #e81c2e66,0 10px 24px #0008!important}
  .art span{border-radius:30%}
  .tw{position:absolute;pointer-events:none}
  .tw-web{top:0;left:0;width:260px;opacity:.45}
  .tw-drop{top:0;display:flex;flex-direction:column;align-items:center;animation:tw-drop var(--t) ease-in-out infinite alternate}
  .tw-drop i{width:2px;height:var(--h);background:#ffffff80}
  .tw-drop svg{width:52px;margin-top:-6px;filter:drop-shadow(0 0 6px #e81c2e)}
  @keyframes tw-drop{from{translate:0 -45px}to{translate:0 10px}}
  @media(prefers-reduced-motion:reduce){.tw-drop{animation:none}}
  </style>`);
  const header = document.querySelector('header');
  if (!header) return;
  let web = '';
  for (let a = 0; a <= 90; a += 15) web += `M0 0L${200*Math.cos(a*Math.PI/180)} ${200*Math.sin(a*Math.PI/180)}`;
  for (let d = 40; d <= 200; d += 40) web += `M${d} 0A${d} ${d} 0 0 1 0 ${d}`;
  header.insertAdjacentHTML('beforeend', `<svg class="tw tw-web" viewBox="0 0 200 200" aria-hidden="true"><path d="${web}" fill="none" stroke="#e81c2e"/></svg>`);
  const spiders = document.querySelector('.box') ? [['π','4%',18,'5s']] : [['π','5%',110,'4s'],['√','28%',55,'6s'],['∑','93%',150,'5s']];
  const legs = 'M22 26L8 18 3 26M22 31L6 31 2 42M23 36L10 43 9 54M38 26L52 18 57 26M38 31L54 31 58 42M37 36L50 43 51 54';
  for (const [s, x, h, t] of spiders) header.insertAdjacentHTML('beforeend',
    `<div class="tw tw-drop" aria-hidden="true" style="left:${x};--h:${h}px;--t:${t}"><i></i><svg viewBox="0 0 60 60">
    <path d="${legs}" fill="none" stroke="#e81c2e" stroke-width="3"/><g transform="translate(14.6 15.2) scale(.06)"><path d="M256 30L476 140V422L256 530L36 422V140Z" fill="#0b0b0e" stroke="#e81c2e" stroke-width="30"/><path fill="#fff" d="M122 205L160 167H193V253H368L400 278L368 302H193V395H122ZM210 167H352L385 191L352 216H210ZM210 340H352L385 364L352 388H210Z"/></g></svg></div>`);
})();

/* طبقة iOS: كبسولات زجاجية سايحة وانتقالات مرنة */
(() => {
  const nav = document.querySelector('header nav');
  if (nav) {
    const text = [...nav.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
    let brand = nav.querySelector(':scope > a:not(.wa)');
    if (text) { brand = document.createElement('span'); brand.textContent = text.textContent.trim(); text.replaceWith(brand); }
    brand?.classList.add('brand');
  }
  document.head.insertAdjacentHTML('beforeend', `<style>
  @view-transition{navigation:auto}
  :root{--spring:cubic-bezier(.32,1.45,.5,1);--glass:linear-gradient(160deg,#ffffff3d,#ffffff0a 50%,#e81c2e33);--shine:inset 0 1px 2px #ffffffa0,inset 0 -8px 16px #e81c2e40,0 12px 30px #0007}
  ::view-transition-old(root){animation:vt-out .3s ease both}
  ::view-transition-new(root){animation:vt-in .55s var(--spring) both}
  @keyframes vt-out{to{opacity:0;scale:.94;filter:blur(8px)}}
  @keyframes vt-in{from{opacity:0;scale:1.06;filter:blur(8px)}}
  .brand,.owner,.wa,.badge,.btn,.filters button,.q button,input,.answer,.logo,.step b,.wa i,.timebar{border:0!important;border-radius:999px!important}
  .brand,.owner,.wa,.badge{background:var(--glass);box-shadow:var(--shine);-webkit-backdrop-filter:blur(12px) saturate(1.8);backdrop-filter:blur(12px) saturate(1.8);padding:6px 18px;margin:0}
  .brand{view-transition-name:brand;font-size:19px;text-decoration:none}
  .wa{padding:4px 16px 4px 6px}
  .step b{width:52px;height:40px}
  textarea.answer{border-radius:28px!important}
  .card,.step,.q,#start,#sent,#result,.empty{border:0;border-radius:36px;background:linear-gradient(160deg,#ffffff24,#ffffff08),#141419cc;box-shadow:var(--shine)}
  .card{transition:translate .5s var(--spring),scale .3s var(--spring)}
  .card:hover{translate:0 -6px;box-shadow:var(--shine)}
  .card:active{scale:.97;box-shadow:var(--shine)}
  .btn,.filters button,.q button{box-shadow:var(--shine)!important;transition:scale .45s var(--spring),background .3s}
  .btn:active,.filters button:active,.q button:not(:disabled):active{scale:.93;translate:none}
  .art span{animation:f 5s ease-in-out infinite,blob 8s ease-in-out infinite alternate}
  @keyframes blob{from{border-radius:58% 42% 52% 48%/50% 56% 44% 50%}to{border-radius:42% 58% 45% 55%/56% 44% 56% 44%}}
  .card,.step,.q,#result,#start{animation:pop .65s var(--spring) backwards}
  .step:nth-child(2),.card:nth-child(2){animation-delay:.08s}.step:nth-child(3),.card:nth-child(3){animation-delay:.16s}
  @keyframes pop{from{opacity:0;transform:translateY(30px) scale(.9)}}
  @media(prefers-reduced-motion:reduce){.card,.step,.q,#result,#start,.art span{animation:none}::view-transition-group(*),::view-transition-old(*),::view-transition-new(*){animation:none!important}}
  </style>`);
})();

/* اللوجو السداسي بدل π */
(() => {
  const logo = document.querySelector('.logo');
  if (!logo) return;
  logo.innerHTML = `<svg viewBox="0 0 512 562" width="44" height="48" aria-hidden="true">
    <path d="M260 0V40M260 520V562" stroke="#e81c2e" stroke-width="16"/>
    <path d="M256 30L476 140V422L256 530L36 422V140Z" fill="#0b0b0e" stroke="#e81c2e" stroke-width="18"/>
    <path d="M256 58L453 153V408L256 503L60 408V153Z" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="7"/>
    <path fill="#fff" d="M122 205L160 167H193V253H368L400 278L368 302H193V395H122ZM210 167H352L385 191L352 216H210ZM210 340H352L385 364L352 388H210Z"/></svg>`;
  document.head.insertAdjacentHTML('beforeend', `<style>.logo{background:none!important;box-shadow:none!important;border:0!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;width:44px;height:48px;filter:drop-shadow(0 4px 10px #e81c2e99)}</style>`);
})();

/* إصلاح المربعات وتخفيف الحركة */
document.head.insertAdjacentHTML('beforeend', `<style>
  .steps{margin-top:28px}
  *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
  ::view-transition-old(root){animation:vt-out .15s ease both}
  ::view-transition-new(root){animation:vt-in .25s ease both}
  @keyframes vt-out{to{opacity:0}}
  @keyframes vt-in{from{opacity:0}}
  .card,.step,.q,#result,#start{animation:pop .3s ease-out backwards}
  @keyframes pop{from{opacity:0;transform:translateY(10px)}}
  .art span{animation:f 7s ease-in-out infinite}
  @media(prefers-reduced-motion:reduce){.card,.step,.q,#result,#start,.art span{animation:none}}
</style>`);

/* أماكن العناكب: يمين ووسط وشمال على كل المقاسات */
document.head.insertAdjacentHTML('beforeend', `<style>
  .tw-drop{width:52px}
  .tw-drop[style*="left:5%"]{left:12px!important}
  .tw-drop[style*="left:28%"]{left:calc(50% - 26px)!important;--h:120px!important}
  .tw-drop[style*="left:93%"]{left:auto!important;right:12px}
  @media(max-width:700px){.tw-drop{width:40px}.tw-drop svg{width:40px}
    .tw-drop[style*="left:5%"]{left:6px!important}
    .tw-drop[style*="left:28%"]{left:calc(50% - 20px)!important}
    .tw-drop[style*="left:93%"]{right:6px}}
</style>`);

/* معادلات حمرا منورة ومتحركة في الهيدر */
(() => {
  const t = [['a² + b² = c²',20,45],['x = (−b ± √Δ) / 2a',220,100],['sin²θ + cos²θ = 1',40,170],['∫ x dx = x²/2 + C',250,235],
    ['(a+b)² = a²+2ab+b²',20,300],['y = mx + b',290,355],['A = π r²',120,400]]
    .map(([s,x,y]) => `<text x="${x}" y="${y}">${s}</text>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" font-family="serif" font-size="19">
  <filter id="g" x="-30%" y="-100%" width="160%" height="300%"><feGaussianBlur stdDeviation="3"/></filter>
  <filter id="w" x="-40%" y="-150%" width="180%" height="400%"><feGaussianBlur stdDeviation="8"/></filter>
  <g fill="#ff0019" filter="url(#w)">${t}${t}</g><g fill="#ff1f33" filter="url(#g)">${t}${t}</g><g fill="#ff6b76">${t}</g></svg>`;
  document.head.insertAdjacentHTML('beforeend', `<style>
  header::before{content:"";position:absolute;left:0;right:0;top:-420px;bottom:0;pointer-events:none;opacity:.75;
    background:url("data:image/svg+xml,${encodeURIComponent(svg)}");animation:eq-move 30s linear infinite,eq-glow 2.5s ease-in-out infinite alternate}
  @keyframes eq-move{to{transform:translateY(420px)}}
  @keyframes eq-glow{from{opacity:.45}to{opacity:.95}}
  @media(prefers-reduced-motion:reduce){header::before{animation:none}}
  </style>`);
})();

/* وقت أي حركة: خلفية الهيدر والعناكب تقف مكانها علشان الموبايلات الضعيفة */
(() => {
  document.head.insertAdjacentHTML('beforeend', '<style>.busy header::before,.busy .tw-drop,.busy .tw-drop *{animation-play-state:paused!important}</style>');
  let timer;
  // النسخة الخفيفة للموبايلات الضعيفة. للتجربة: ?lite=1 يشغلها و ?lite=0 يقفلها
  let slow = false;
  try {
    const forced = new URLSearchParams(location.search).get('lite');
    if (forced) localStorage.setItem('lite', forced);
    const saved = localStorage.getItem('lite');
    slow = saved ? saved === '1' : /Android/.test(navigator.userAgent) && navigator.deviceMemory <= 4;
  } catch {}
  window.lite = () => slow;
  // بيقيس سرعة الرسم الفعلية: لو فريمات كتير اتأخرت يبقى الموبايل ضعيف
  window.measure = ms => {
    let first, last, frames = 0, late = 0;
    const step = now => {
      if (last) { frames++; if (now - last > 28) late++; }
      first ??= now; last = now;
      if (now - first < ms) return requestAnimationFrame(step);
      let saved; try { saved = localStorage.getItem('lite'); } catch {}
      if (!saved && frames && late / frames > .3) { slow = true; try { localStorage.setItem('lite', '1'); } catch {} }
    };
    requestAnimationFrame(step);
  };
  document.head.insertAdjacentHTML('beforeend', '<style>.lite-ghost,.lite-ghost *{box-shadow:none!important;text-shadow:none!important}</style>');
  window.busy = ms => {
    document.documentElement.classList.add('busy');
    clearTimeout(timer); timer = setTimeout(() => document.documentElement.classList.remove('busy'), ms);
  };
})();

/* انتقالات العنكبوت: شبكة عند البداية، وسؤال متعلق بخيط */
(() => {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const make = (css, html = '') => {
    const d = document.createElement('div');
    d.setAttribute('aria-hidden', 'true'); d.style.cssText = css; d.innerHTML = html;
    document.body.append(d); return d;
  };
  const full = 'position:fixed;inset:0;z-index:200;';

  // ١- شبكة العنكبوت
  let web = '';
  const pt = (i, r) => { const t = i / 16 * 2 * Math.PI; return `${(500 + r * Math.cos(t)).toFixed(0)} ${(500 + r * Math.sin(t)).toFixed(0)}`; };
  for (let i = 0; i < 16; i++) web += `M500 500L${pt(i, 720)}`;
  for (let r = 60; r < 720; r += 75) { web += `M${pt(0, r)}`; for (let i = 0; i < 16; i++) web += `Q${pt(i + .5, r * .85)} ${pt(i + 1, r)}`; }
  const webCover = () => make(full + 'background:#0b0b0e',
    `<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><path d="${web}" fill="none" stroke="#ff1f33" stroke-width="3" style="filter:drop-shadow(0 0 6px #ff1f33)"/></svg>`);
  const form = document.getElementById('start');
  if (!form) return;
  // الشبكة تتفرد من زرار «ابدأ الامتحان» وبعدين تتفتح من النص
  const spin = (from, under) => {
    const at = `${from.left + from.width / 2}px ${from.top + from.height / 2}px`;
    const cover = webCover(); cover.style.zIndex = 202;
    cover.animate([{ clipPath: `circle(0 at ${at})` }, { clipPath: `circle(150% at ${at})` }], { duration: 500, easing: 'ease-in', fill: 'forwards' })
      .onfinish = () => {
        under(); let t0;
        const step = t => {
          t0 ??= t; const p = Math.min(1, (t - t0) / 500), r = p * p * 110;
          const m = `radial-gradient(circle,transparent ${r}vmax,#000 ${r + 1}vmax)`;
          cover.style.maskImage = m; cover.style.webkitMaskImage = m;
          p < 1 ? requestAnimationFrame(step) : cover.remove();
        };
        requestAnimationFrame(step);
      };
  };

  // ٢- الشبكة تغطي الشاشة وبعدين الامتحان يبدأ
  let ready = false, counting = false;
  document.addEventListener('submit', e => {
    if (e.target !== form || ready || nameParts(document.getElementById('name').value) < 3) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (counting) return;
    counting = true; document.activeElement?.blur();
    window.measure?.(1000);
    spin(form.querySelector('button').getBoundingClientRect(), () => {
      ready = true; form.requestSubmit();
    });
  }, true);

  // صوت رمي الشبكة «ثويب»، معمول بالكود من غير أي ملف صوت
  let ac = null;
  document.addEventListener('click', () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    // يخلي الصوت يشتغل على الآيفون حتى لو على الصامت
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
    ac ??= new AC();
    if (ac.state !== 'running') ac.resume();
  }, true);
  const thwip = () => {
    if (!ac || ac.state !== 'running') return;
    const t = ac.currentTime, len = .26, buf = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = ac.createBufferSource(), band = ac.createBiquadFilter(), vol = ac.createGain();
    src.buffer = buf; band.type = 'bandpass'; band.Q.value = 3;
    band.frequency.setValueAtTime(900, t);
    band.frequency.exponentialRampToValueAtTime(7500, t + .09);
    band.frequency.exponentialRampToValueAtTime(2200, t + len);
    vol.gain.setValueAtTime(.001, t);
    vol.gain.exponentialRampToValueAtTime(.7, t + .02);
    vol.gain.exponentialRampToValueAtTime(.12, t + .11);
    vol.gain.exponentialRampToValueAtTime(.35, t + .14);
    vol.gain.exponentialRampToValueAtTime(.001, t + len);
    src.connect(band).connect(vol).connect(ac.destination);
    src.start(t);
  };

  // صوت الطيارة: هوا بيعلى وهي طايرة، وبعدين خبطة ولمعة لما تدخل في الاسم
  const tone = (type, from, to, len, level, delay = 0) => {
    const t = ac.currentTime + delay, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(level, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
  };
  window.sfx = {
    fly(len) {
      if (!ac) return;
      if (ac.state !== 'running') ac.resume();
      const t = ac.currentTime, buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * len), ac.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = ac.createBufferSource(), band = ac.createBiquadFilter(), vol = ac.createGain();
      src.buffer = buf; band.type = 'bandpass'; band.Q.value = 1.4;
      band.frequency.setValueAtTime(300, t);
      band.frequency.exponentialRampToValueAtTime(2600, t + len * .7);
      band.frequency.exponentialRampToValueAtTime(700, t + len);
      vol.gain.setValueAtTime(.001, t);
      vol.gain.exponentialRampToValueAtTime(.9, t + len * .65);
      vol.gain.exponentialRampToValueAtTime(.001, t + len);
      src.connect(band).connect(vol).connect(ac.destination);
      src.start(t);
    },
    web() { thwip(); },
    hit() {
      if (!ac) return;
      if (ac.state !== 'running') ac.resume();
      // رنة «تم الدفع»: نغمتين صافيين ورا بعض، التانية أعلى وأطول
      tone('sine', 1319, 1319, .12, .5);
      tone('triangle', 2638, 2638, .07, .08);
      tone('sine', 1976, 1976, .6, .55, .1);
      tone('sine', 3952, 3952, .2, .07, .1);
    }
  };

  // ٣- السؤال القديم يتسحب بخيط والجديد ينزل متعلق
  document.head.insertAdjacentHTML('beforeend', '<style>#list .q{animation:none!important}</style>');
  const list = document.getElementById('list');
  let last = null;
  new MutationObserver(() => {
    if (!list.querySelector('.timebar')) return;
    const now = list.querySelector('.q:not([hidden])');
    if (!now || now === last) return;
    const old = last; last = now;
    if (old) {
      thwip();
      window.busy?.(900);
      const r = now.getBoundingClientRect(), ghost = old.cloneNode(true);
      ghost.hidden = false;
      ghost.querySelectorAll('input[type=file]').forEach(x => x.remove());
      ghost.style.cssText += `;position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;margin:0;z-index:50;pointer-events:none;animation:none`;
      ghost.setAttribute('aria-hidden', 'true');
      // شبكة طرية: بتترمي وتتمرجح زي المطاط، والسؤال يتمط وهي بتسحبه
      const w = r.width, H = 130, n = 8, top = 18;
      ghost.insertAdjacentHTML('beforeend', `<svg width="${w}" height="${H}" style="position:absolute;left:0;bottom:calc(100% - 12px);overflow:visible"><path fill="none" stroke="#e81c2e" stroke-width="1.8" stroke-linecap="round"/></svg>`);
      const net = ghost.lastElementChild.firstElementChild;
      document.body.append(ghost);
      ghost.style.transformOrigin = '50% 0';
      const f = v => v.map(c => c.toFixed(1)).join(' ');
      const boing = u => u <= 0 ? 0 : u >= 1 ? 1 : 1 - Math.exp(-6 * u) * Math.cos(10 * u);
      const draw = t => {
        const shot = boing(t / 260), wob = Math.sin(t / 32) * 18 * Math.exp(-t / 210);
        const joint = [w / 2 + wob, top];
        const tips = Array.from({ length: n + 1 }, (_, i) => {
          const x = w * (.06 + .88 * i / n), y = H - (i === 0 || i === n ? 0 : 3);
          return [joint[0] + (x - joint[0]) * shot, joint[1] + (y - joint[1]) * shot];
        });
        const bend = tips.map((p, i) => [(joint[0] + p[0]) / 2 + wob * (i % 2 ? .8 : -.8), (joint[1] + p[1]) / 2 + 7]);
        const on = (i, k) => [0, 1].map(j => (1 - k) * (1 - k) * joint[j] + 2 * (1 - k) * k * bend[i][j] + k * k * tips[i][j]);
        let d = `M${w / 2} -900Q${f([w / 2 + wob * 3, -440])} ${f(joint)}`;
        tips.forEach((p, i) => d += `M${f(joint)}Q${f(bend[i])} ${f(p)}`);
        for (const k of [.3, .55, .76, .95]) {
          d += `M${f(on(0, k))}`;
          for (let i = 1; i <= n; i++) { const a = on(i - 1, k), c = on(i, k); d += `Q${f([(a[0] + c[0]) / 2, (a[1] + c[1]) / 2 + (7 + wob * .4) * k])} ${f(c)}`; }
        }
        net.setAttribute('d', d);
      };
      if (window.lite?.()) {
        // خفيف: الشبكة تترسم مرة واحدة وتتحرك مع السؤال كقطعة واحدة
        draw(2000);
        ghost.classList.add('lite-ghost'); ghost.style.willChange = 'transform';
        ghost.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(0,12px,0)', offset: .3 }, { transform: `translate3d(0,${-(r.top + r.height + 180)}px,0)` }],
          { duration: 420, easing: 'ease-in', fill: 'forwards' }).onfinish = () => ghost.remove();
      } else {
      draw(0);
      let t0;
      const frame = now => {
        t0 ??= now;
        const t = now - t0;
        draw(t);
        // لحظة ما تمسكه ينزل سنة، وبعدين يتمط ويتشد لفوق
        const dip = Math.sin(Math.min(1, Math.max(0, (t - 130) / 110)) * Math.PI) * 14;
        const p = Math.min(1, Math.max(0, (t - 220) / 260)), pull = p * p;
        ghost.style.translate = `0 ${dip - pull * (r.top + r.height + 180)}px`;
        const stretch = Math.sin(p * Math.PI) * .07;
        ghost.style.transform = `scale(${1 - stretch},${1 + stretch})`;
        t < 480 ? requestAnimationFrame(frame) : ghost.remove();
      };
      requestAnimationFrame(frame);
      }
    }
    now.animate([
      { transform: 'translateY(-70px) rotate(-4deg)', opacity: 0 },
      { transform: 'translateY(8px) rotate(2.5deg)', opacity: 1, offset: .55 },
      { transform: 'translateY(-3px) rotate(-1deg)', offset: .78 },
      { transform: 'none' }], { duration: 420, delay: old ? 300 : 0, easing: 'ease-out', fill: 'backwards' });
  }).observe(list, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
})();

/* فلترة الصفوف: الشبكة تسحب الكروت التانية لفوق، واللي راجع ينزل متعلق */
(() => {
  const grid = document.getElementById('grid');
  if (!grid || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const net = w => {
    const H = 100, n = 8, top = 14;
    const end = i => [w * (.08 + .84 * i / n), H - 2];
    const on = (i, k) => { const [x, y] = end(i); return [w / 2 + (x - w / 2) * k, top + (y - top) * k]; };
    const f = v => v.map(c => c.toFixed(1)).join(' ');
    let d = `M${w / 2} -900V${top}`;
    for (let i = 0; i <= n; i++) d += `M${w / 2} ${top}L${f(end(i))}l0 10`;
    for (const k of [.3, .55, .78, .95]) {
      d += `M${f(on(0, k))}`;
      for (let i = 0; i < n; i++) { const a = on(i, k), b = on(i + 1, k); d += `Q${f([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 12 * k])} ${f(b)}`; }
    }
    return `<svg width="${w}" height="${H}" style="position:absolute;left:0;bottom:calc(100% - 10px);overflow:visible"><path d="${d}" fill="none" stroke="#e81c2e" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  };
  const key = c => c.querySelector('a')?.getAttribute('href');
  document.addEventListener('click', e => {
    if (!e.target.closest('#filters button')) return;
    const before = [...grid.querySelectorAll('.card')].map(c => ({ c, id: key(c), r: c.getBoundingClientRect() }));
    requestAnimationFrame(() => {
      const now = [...grid.querySelectorAll('.card')];
      if (now.length === before.length && now.every((c, i) => c === before[i].c)) return;
      const ids = new Set(now.map(key));
      const gone = before.filter(o => !ids.has(o.id));
      for (const { c, r } of gone) {
        const box = document.createElement('div'), copy = c.cloneNode(true);
        box.setAttribute('aria-hidden', 'true');
        box.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:50;pointer-events:none`;
        copy.style.cssText += ';animation:none;width:100%;height:100%';
        box.append(copy); box.insertAdjacentHTML('beforeend', net(r.width));
        document.body.append(box);
        box.lastElementChild.animate([{ clipPath: 'inset(-900px 0 100% 0)' }, { clipPath: 'inset(-900px 0 -20px 0)' }], { duration: 140, easing: 'ease-in', fill: 'backwards' });
        box.animate([{ translate: '0 0' }, { translate: '0 0', offset: .3 }, { translate: '0 14px', offset: .48 }, { translate: `0 -${r.bottom + 140}px` }], { duration: 480, easing: 'ease-in', fill: 'forwards' })
          .onfinish = () => box.remove();
      }
      for (const card of now) {
        card.style.animation = 'none';
        const old = before.find(o => o.id === key(card)), r = card.getBoundingClientRect();
        if (old) card.animate([{ transform: `translate(${old.r.left - r.left}px,${old.r.top - r.top}px)` }, { transform: 'none' }],
          { duration: 400, delay: gone.length ? 260 : 0, easing: 'cubic-bezier(.3,1.2,.5,1)', fill: 'backwards' });
        else card.animate([
          { transform: 'translateY(-90px) rotate(-4deg)', opacity: 0 },
          { transform: 'translateY(8px) rotate(2.5deg)', opacity: 1, offset: .55 },
          { transform: 'translateY(-3px) rotate(-1deg)', offset: .78 },
          { transform: 'none' }], { duration: 450, delay: gone.length ? 260 : 0, easing: 'ease-out', fill: 'backwards' });
      }
    });
  }, true);
})();
