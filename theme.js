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
    background:radial-gradient(#e81c2e55 1.5px,transparent 2px) 0 0/10px 10px,linear-gradient(115deg,#0b0b0e 55%,#4a0710)}
  header>.wrap{position:relative;z-index:1}
  footer{border-top:3px solid var(--gold)}
  h1{text-shadow:-3px 0 var(--gold),3px 3px 0 #000}
  h1 span{color:var(--gold);text-shadow:2px 2px 0 #fff}
  h2::after{transform:skewX(-30deg)}
  .card,.step,.q,#start,#sent,#result,.empty{background:#141419e6;color:var(--ink);border:2px solid #fff;border-radius:6px;box-shadow:7px 7px 0 var(--gold)}
  .card:hover,.card:active{translate:-2px -4px;box-shadow:10px 11px 0 var(--gold)}
  .card::before{background:radial-gradient(#0006 2px,transparent 2.5px) 0 0/9px 9px,var(--gold)}
  input,.answer,.filters button,.q button{background:#1d1d24;color:#fff;border-color:#55555f}
  .btn,.filters button[aria-pressed=true]{background:var(--gold)!important;color:#fff!important;border:2px solid #fff}
  .btn{border-radius:4px;box-shadow:4px 4px 0 #000}
  .q button.pick{background:#4a0710;border-color:var(--gold)}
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
  .tw-drop svg{width:44px;margin-top:-6px;filter:drop-shadow(0 0 6px #e81c2e)}
  @keyframes tw-drop{from{translate:0 -45px}to{translate:0 10px}}
  @media(prefers-reduced-motion:reduce){.tw-drop{animation:none}}
  </style>`);
  const header = document.querySelector('header');
  if (!header) return;
  let web = '';
  for (let a = 0; a <= 90; a += 15) web += `M0 0L${200*Math.cos(a*Math.PI/180)} ${200*Math.sin(a*Math.PI/180)}`;
  for (let d = 40; d <= 200; d += 40) web += `M${d} 0A${d} ${d} 0 0 1 0 ${d}`;
  header.insertAdjacentHTML('beforeend', `<svg class="tw tw-web" viewBox="0 0 200 200" aria-hidden="true"><path d="${web}" fill="none" stroke="#e81c2e"/></svg>`);
  const spiders = document.querySelector('.box') ? [['π','4%',18,'5s']] : [['π','5%',110,'4s'],['√','47%',55,'6s'],['∑','93%',150,'5s']];
  const legs = 'M22 26L8 18 3 26M22 31L6 31 2 42M23 36L10 43 9 54M38 26L52 18 57 26M38 31L54 31 58 42M37 36L50 43 51 54';
  for (const [s, x, h, t] of spiders) header.insertAdjacentHTML('beforeend',
    `<div class="tw tw-drop" aria-hidden="true" style="left:${x};--h:${h}px;--t:${t}"><i></i><svg viewBox="0 0 60 60">
    <path d="${legs}" fill="none" stroke="#e81c2e" stroke-width="3"/><circle cx="30" cy="32" r="14" fill="#000" stroke="#e81c2e" stroke-width="2"/>
    <text x="30" y="38" text-anchor="middle" font-size="18" fill="#fff">${s}</text></svg></div>`);
})();
