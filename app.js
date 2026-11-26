document.documentElement.lang='bg';
const scenes={
  wash(on){
    const dirt=on?'':'<g fill="#4b3a22" opacity=".75"><ellipse cx="135" cy="140" rx="24" ry="10"/><ellipse cx="185" cy="80" rx="13" ry="18"/><circle cx="168" cy="152" r="7"/><circle cx="128" cy="62" r="6"/><ellipse cx="150" cy="105" rx="9" ry="6"/><circle cx="196" cy="138" r="5"/></g>';
    return `<rect width="320" height="200" fill="#101114"/><g fill="${on?'#9aa0aa':'#77716a'}"><rect x="130" y="8" width="60" height="30" rx="10"/><rect x="108" y="42" width="104" height="90" rx="18"/><rect x="92" y="128" width="136" height="48" rx="16"/></g>
    <path d="M135 50V125M185 50V125M120 150H200" stroke="#0004" stroke-width="3"/>${dirt}${on?'<path d="M245 50l4 14 14 4-14 4-4 14-4-14-14-4 14-4Z" fill="#fff"/>':''}`;
  },
  // interior at night: dashboard, wheel, screen, light lines
  ambient(on){
    const lit=on?'style="stroke:var(--glow);filter:drop-shadow(0 0 5px var(--glow))"':'stroke="#252a31"';
    return `<rect width="320" height="200" fill="#07080a"/><path d="M0 0H320V70Q160 45 0 70Z" fill="#101722"/>
    <path d="M0 88Q160 62 320 88V200H0Z" fill="#14171c"/>
    <rect x="165" y="93" width="75" height="42" rx="4" fill="#1d2633"/>
    <circle cx="82" cy="150" r="46" fill="none" stroke="#2b3038" stroke-width="12"/><path d="M40 150H124M82 150V192" stroke="#2b3038" stroke-width="9"/>
    <g fill="none" stroke-width="3" stroke-linecap="round" ${lit}><path d="M4 100Q160 73 316 100"/><path d="M150 148H316"/><path d="M8 125L22 196"/><path d="M312 125L298 196"/><path d="M168 190L180 155M252 190L240 155"/></g>`;
  },
  tint(on){
    const glass=on?'#07090c':'#a9d3ea';
    const inside=on?'':'<g fill="#33404d"><rect x="122" y="73" width="16" height="35" rx="7"/><circle cx="130" cy="68" r="7"/><rect x="184" y="73" width="16" height="35" rx="7"/><circle cx="192" cy="68" r="7"/></g>';
    return `<rect width="320" height="200" fill="#56616e"/><rect y="158" width="320" height="42" fill="#2a2f36"/>
    <path d="M16 150V118Q24 104 70 99L112 58Q122 50 140 50H200Q222 52 244 72L268 98Q306 104 308 124V150Z" fill="#b3161d"/>
    <path d="M82 99L117 64Q124 57 138 57H158V99ZM168 57H199Q217 59 236 77L255 99H168Z" fill="${glass}"/>${inside}
    <path d="M90 94L122 62" stroke="#fff" stroke-width="4" opacity="${on?.12:.5}"/>
    <g fill="#0b0c0e" stroke="#8d949d" stroke-width="7"><circle cx="76" cy="150" r="23"/><circle cx="248" cy="150" r="23"/></g>`;
  },
  // close-up of paint: swirl marks vs. clean reflection
  polish(on){
    let marks='';
    if(!on){for(let i=0;i<70;i++){const x=(i*97)%320,y=(i*53)%200,r=8+(i*7)%26;marks+=`<path d="M${x} ${y}a${r} ${r} 0 0 1 ${r} ${r}"/>`}}
    const id=on?'pa':'pb';
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${on?'#e0222b':'#8a4a4d'}"/><stop offset="1" stop-color="${on?'#4a0509':'#4d2b2d'}"/></linearGradient></defs>
    <rect width="320" height="200" fill="url(#${id})"/>
    ${on?'<path d="M0 62Q160 30 320 55V72Q160 52 0 88Z" fill="#fff" opacity=".75"/><path d="M0 105Q160 75 320 90V96Q160 84 0 114Z" fill="#fff" opacity=".3"/><path d="M235 120l5 17 17 5-17 5-5 17-5-17-17-5 17-5Z" fill="#fff"/>'
        :'<path d="M0 62Q160 30 320 55V80Q160 60 0 96Z" fill="#fff" opacity=".12"/>'}
    <g fill="none" stroke="#fff" stroke-width=".8" opacity=".45">${marks}</g>`;
  }
};

const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.ba').forEach(box=>{
  const k=box.dataset.k;
  const svg=on=>`<svg class="${on?'after':'before'}" viewBox="0 0 320 200" preserveAspectRatio="none" aria-hidden="true">${scenes[k](on)}</svg>`;
  box.innerHTML=svg(true)+svg(false)+`<span class="l">Преди</span><span class="r">След</span><input type="range" min="0" max="100" value="50" aria-label="Преди и след: ${box.dataset.name}">`;
  const r=box.querySelector('input');let auto=!still;
  const set=v=>box.style.setProperty('--p',v+'%'),stop=()=>auto=false;
  r.addEventListener('pointerdown',stop);r.addEventListener('keydown',stop);
  r.addEventListener('input',()=>{stop();set(r.value)});
  (function tick(t){if(!auto)return;if(t!==undefined){const v=50+42*Math.sin(t/1100);r.value=v;set(v)}requestAnimationFrame(tick)})();
});
const f=document.getElementById('f');
if(f){
  const $=id=>document.getElementById(id);
  const m=location.hash.match(/^#([a-z]+)-([012])$/);
  if(m&&$('c-'+m[1])){$('c-'+m[1]).checked=true;$('q-'+m[1]).selectedIndex=+m[2]}
  const build=()=>{
    const s=[...f.querySelectorAll('input[type=checkbox]:checked')].map(c=>c.value+' ('+$('q-'+c.id.slice(2)).value+')');
    $('msg').value='Здравейте! Интересувам се от: '+(s.length?s.join(', ')+'.':'…')+'\nКола: '+($('car').value.trim()||'…');
    $('status').textContent='';
  };
  f.addEventListener('change',e=>{if(e.target.tagName==='SELECT')$('c-'+e.target.id.slice(2)).checked=true;build()});
  f.addEventListener('input',build);build();
  f.addEventListener('submit',e=>{e.preventDefault();
    const fail=()=>{$('msg').select();$('status').textContent='Копирай маркирания текст ръчно.'};
    if(!navigator.clipboard)return fail();
    navigator.clipboard.writeText($('msg').value).then(()=>$('status').textContent='Копирано.',fail);
  });
}
