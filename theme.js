/* ثيم العناكب الرياضية. للإلغاء: امسح سطر theme.js من الصفحة */
(() => {
  document.head.insertAdjacentHTML('beforeend', `<style>
  :root{--navy:#141238;--gold:#ffc233;--bg:#eef0fb}
  body{background:radial-gradient(#1412381f 1px,transparent 1.6px) 0 0/18px 18px,var(--bg)}
  header{position:relative;overflow:hidden;background:linear-gradient(135deg,#141238,#2b1a6b);border-bottom:5px solid #000}
  header>.wrap{position:relative;z-index:1}
  h1{text-shadow:4px 4px 0 #000}
  .btn,.filters button{border:3px solid #000!important;border-radius:8px;box-shadow:4px 4px 0 #000}
  .btn:active,.filters button:active{translate:4px 4px;box-shadow:none}
  .card,.step,.q,#start,#sent,#result{border:3px solid #000;border-radius:10px;box-shadow:6px 6px 0 #000}
  .card:hover,.card:active{translate:-2px -4px;box-shadow:9px 11px 0 #000}
  .card::before{background:repeating-radial-gradient(circle at 100% 0,transparent 0 17px,#ffffff55 18px 19px),
    repeating-conic-gradient(from 180deg at 100% 0,#ffffff55 0 .6deg,transparent .6deg 15deg),#2b1a6b}
  .art span{border:3px solid #000;border-radius:50%;box-shadow:5px 5px 0 #000}
  .tw{position:absolute;pointer-events:none}
  .tw-web{top:0;left:0;width:240px;opacity:.3}
  .tw-drop{top:0;display:flex;flex-direction:column;align-items:center;animation:tw-drop var(--t) ease-in-out infinite alternate}
  .tw-drop i{width:2px;height:var(--h);background:#ffffff80}
  .tw-drop svg{width:42px;margin-top:-6px}
  @keyframes tw-drop{from{translate:0 -45px}to{translate:0 10px}}
  @media(prefers-reduced-motion:reduce){.tw-drop{animation:none}}
  </style>`);
  const header = document.querySelector('header');
  if (!header) return;
  let web = '';
  for (let a = 0; a <= 90; a += 15) web += `M0 0L${200*Math.cos(a*Math.PI/180)} ${200*Math.sin(a*Math.PI/180)}`;
  for (let d = 40; d <= 200; d += 40) web += `M${d} 0A${d} ${d} 0 0 1 0 ${d}`;
  header.insertAdjacentHTML('beforeend', `<svg class="tw tw-web" viewBox="0 0 200 200" aria-hidden="true"><path d="${web}" fill="none" stroke="#fff"/></svg>`);
  const home = !document.querySelector('.box');
  const spiders = home ? [['π','5%',110,'4s'],['√','47%',55,'6s'],['∑','93%',150,'5s']] : [['π','4%',18,'5s']];
  const legs = 'M22 26L8 18 3 26M22 31L6 31 2 42M23 36L10 43 9 54M38 26L52 18 57 26M38 31L54 31 58 42M37 36L50 43 51 54';
  for (const [s, x, h, t] of spiders) header.insertAdjacentHTML('beforeend',
    `<div class="tw tw-drop" aria-hidden="true" style="left:${x};--h:${h}px;--t:${t}"><i></i><svg viewBox="0 0 60 60">
    <path d="${legs}" fill="none" stroke="#ffc233" stroke-width="3"/><circle cx="30" cy="32" r="14" fill="#000" stroke="#ffc233" stroke-width="2"/>
    <text x="30" y="38" text-anchor="middle" font-size="18" fill="#fff">${s}</text></svg></div>`);
})();
