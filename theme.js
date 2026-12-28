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
