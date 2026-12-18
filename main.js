// ============ ТРЕКИ ============
// Чтобы добавить трек, скопируйте блок {...} ниже, вставьте через запятую и поменяйте поля:
//   t   — название трека
//   a   — исполнитель
//   g   — жанр (по нему работают фильтры в каталоге)
//   p   — прослушивания (число), l — лайки (число)
//   img — путь к обложке (картинка в папке covers/)
//   src — путь к аудио (файл в папке audio/)
//   h   — число 0–360, цвет-заглушка, пока обложка не загружена
const REAL=[
  {t:"mini coup",a:"KUDOKUSHI",g:"Хип-хоп",p:100000,l:37600,h:210,
   img:"covers/track1.png",src:"audio/track1.mp3"},
  
  {t:"CubeCombo",a:"CODE10",g:"Lo-Fi",p:400000,l:95940,h:210,
   img:"covers/track2.png",src:"audio/track2.mp3"},

  {t:"HOLY GRAIL CAVALLI",a:"DATA404, ARLEKIN 40 000",g:"Хип-хоп, Synthwave, Trap",p:10000000,l:5360000,h:210,
   img:"covers/track3.png",src:"audio/track3.mp3"},
  
  {t:"mini coup",a:"KUDOKUSHI",g:"Хип-хоп",p:100000,l:37600,h:210,
   img:"covers/track1.png",src:"audio/track1.mp3"},
  
  {t:"CubeCombo",a:"CODE10",g:"Lo-Fi",p:400000,l:95940,h:210,
   img:"covers/track2.png",src:"audio/track2.mp3"},

  {t:"HOLY GRAIL CAVALLI",a:"DATA404, ARLEKIN 40 000",g:"Хип-хоп, Synthwave, Trap",p:10000000,l:5360000,h:210,
   img:"covers/track3.png",src:"audio/track3.mp3"},

  {t:"mini coup",a:"KUDOKUSHI",g:"Хип-хоп",p:100000,l:37600,h:210,
   img:"covers/track1.png",src:"audio/track1.mp3"},
  
  {t:"CubeCombo",a:"CODE10",g:"Lo-Fi",p:400000,l:95940,h:210,
   img:"covers/track2.png",src:"audio/track2.mp3"},

  {t:"HOLY GRAIL CAVALLI",a:"DATA404, ARLEKIN 40 000",g:"Хип-хоп, Synthwave, Trap",p:10000000,l:5360000,h:210,
   img:"covers/track3.png",src:"audio/track3.mp3"},

  {t:"mini coup",a:"KUDOKUSHI",g:"Хип-хоп",p:100000,l:37600,h:210,
   img:"covers/track1.png",src:"audio/track1.mp3"},
  
  {t:"CubeCombo",a:"CODE10",g:"Lo-Fi",p:400000,l:95940,h:210,
   img:"covers/track2.png",src:"audio/track2.mp3"},

  {t:"HOLY GRAIL CAVALLI",a:"DATA404, ARLEKIN 40 000",g:"Хип-хоп, Synthwave, Trap",p:10000000,l:5360000,h:210,
   img:"covers/track3.png",src:"audio/track3.mp3"},

  
];
const TR=[...REAL];
const fmtN=n=>n>=1000?(n/1000).toFixed(1).replace('.0','')+' тыс.':n;
// фон обложки: картинка, а если файла нет — градиент-заглушка под ней
const cov=t=>(t.img?`url('${t.img}') center/cover no-repeat,`:'')+`linear-gradient(135deg,hsl(${t.h} 32% 30%),hsl(${(t.h+30)%360} 28% 12%))`;
const wv=()=>Array.from({length:36},()=>`<i style="height:${15+Math.random()*85}%"></i>`).join('');
const card=(t,i)=>`<div class="col-6 col-md-4 col-lg-3"><div class="track" data-i="${i}"><div class="cover" style="background:${cov(t)}"><span class="badge-g">${t.g}</span><button class="play" aria-label="Играть"><i class="bi bi-play-fill"></i></button></div><div class="p-3"><div class="fw-semibold text-truncate">${t.t}</div><div class="small text-mut">${t.a}</div><div class="wave">${wv()}</div><div class="small text-mut d-flex justify-content-between"><span><i class="bi bi-play"></i> ${fmtN(t.p)}</span><span><i class="bi bi-heart"></i> ${fmtN(t.l)}</span></div></div></div></div>`;
const page=location.pathname.split('/').pop()||'index.html';
const links=[["index.html","Главная"],["catalog.html","Каталог"],["about.html","О нас"],["contacts.html","Контакты"]];
document.getElementById('site-header').innerHTML=`<nav class="navbar navbar-expand-lg fixed-top"><div class="container"><a class="brand" href="index.html"><i class="bi bi-soundwave"></i>SoundWave</a><div class="d-flex align-items-center gap-2 order-lg-3 ms-auto ms-lg-3"><button id="theme" class="theme-btn" type="button" aria-label="Сменить тему"><i class="bi bi-sun-fill"></i></button><button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nv"><span class="navbar-toggler-icon"></span></button></div><div class="collapse navbar-collapse order-lg-2" id="nv"><ul class="navbar-nav mx-auto">${links.map(l=>`<li class="nav-item"><a class="nav-link ${page==l[0]?'active':''}" href="${l[0]}">${l[1]}</a></li>`).join('')}</ul><div class="d-flex gap-2"><a href="contacts.html" class="btn btn-ghost btn-sm px-3">Войти</a><a href="contacts.html" class="btn btn-acc btn-sm px-3"><i class="bi bi-upload"></i> Загрузить трек</a></div></div></div></nav>`;
document.getElementById('site-footer').innerHTML=`<footer><div class="container"><div class="row g-4"><div class="col-lg-5"><a class="brand mb-3" href="index.html"><i class="bi bi-soundwave"></i>SoundWave</a><p style="max-width:380px">Платформа, где музыку создают, находят и слушают без рекламы между треками.</p><div class="soc"><a href="#" aria-label="Telegram"><i class="bi bi-telegram"></i></a><a href="#" aria-label="ВКонтакте">VK</a><a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a><a href="#" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a></div></div><div class="col-6 col-lg-3"><h6 class="mb-3" style="color:var(--fg)">Навигация</h6>${links.map(l=>`<div class="mb-2"><a href="${l[0]}">${l[1]}</a></div>`).join('')}</div><div class="col-6 col-lg-4"><h6 class="mb-3" style="color:var(--fg)">Жанры</h6><div class="mb-2"><a href="catalog.html?q=Lo-Fi">Lo-Fi</a></div><div class="mb-2"><a href="catalog.html?q=House">House</a></div><div class="mb-2"><a href="catalog.html?q=Хип-хоп">Хип-хоп</a></div><div class="mb-2"><a href="catalog.html?q=Synthwave">Synthwave</a></div></div></div><hr style="border-color:var(--line)"><div class="small">© 2026 SoundWave. Все права защищены.</div></div></footer>`;
document.getElementById('player').innerHTML=`<div class="container d-flex align-items-center gap-3"><div class="pc" id="pcv"></div><div style="min-width:0;width:170px"><div class="fw-semibold text-truncate" id="pt">Выберите трек</div><div class="small text-mut text-truncate" id="pa">SoundWave</div></div><button id="pbtn" aria-label="Играть/пауза"><i class="bi bi-play-fill"></i></button><div class="bar flex-grow-1"><div id="pb"></div></div><span class="small text-mut d-none d-md-inline" id="ptm">0:00</span></div>`;
const au=new Audio();au.preload='metadata';
let cur=-1,on=false;
const tm=x=>isFinite(x)?Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0'):'0:00';
function sync(){document.querySelectorAll('.track').forEach(e=>{const a=+e.dataset.i===cur&&on;e.classList.toggle('on',+e.dataset.i===cur);e.querySelector('.play i').className='bi '+(a?'bi-pause-fill':'bi-play-fill')});document.querySelector('#pbtn i').className='bi '+(on?'bi-pause-fill':'bi-play-fill')}
function pick(i){
  if(i===cur){ if(!TR[i].src)return; on?au.pause():au.play().catch(()=>{}); return }
  const t=TR[i];cur=i;on=false;au.pause();
  pt.textContent=t.t;pa.textContent=t.a;pcv.style.background=cov(t);pb.style.width='0%';ptm.textContent='0:00';
  if(t.src){au.src=t.src;au.play().catch(()=>{pa.textContent='Файл не найден: '+t.src})}
  else pa.textContent=t.a+' · аудио пока недоступно';
  sync()}
au.onplay=()=>{on=true;sync()};au.onpause=()=>{on=false;sync()};au.onended=()=>{on=false;pb.style.width='0%';sync()};
au.onerror=()=>{on=false;if(cur>=0)pa.textContent='Не удалось загрузить аудио';sync()};
au.ontimeupdate=()=>{if(au.duration)pb.style.width=(au.currentTime/au.duration*100)+'%';ptm.textContent=tm(au.currentTime)+' / '+tm(au.duration)};
document.querySelector('#player .bar').onclick=e=>{if(!au.duration)return;const r=e.currentTarget.getBoundingClientRect();au.currentTime=(e.clientX-r.left)/r.width*au.duration};
document.addEventListener('click',e=>{const t=e.target.closest('.track');if(t&&e.target.closest('.play'))pick(+t.dataset.i);if(e.target.closest('#pbtn')&&cur>=0)pick(cur)});
document.querySelectorAll('[data-tracks]').forEach(el=>{el.innerHTML=TR.slice(0,+el.dataset.tracks).map(card).join('')});
const grid=document.getElementById('grid');
if(grid){let g='Все',q=new URLSearchParams(location.search).get('q')||'';const inp=document.getElementById('q');inp.value=q;
const gs=['Все',...new Set(TR.map(t=>t.g))];document.getElementById('chips').innerHTML=gs.map(x=>`<button class="chip ${x==g?'act':''}">${x}</button>`).join('');
const draw=()=>{const s=inp.value.toLowerCase();const r=TR.map((t,i)=>[t,i]).filter(([t])=>(g=='Все'||t.g==g)&&(t.t+t.a+t.g).toLowerCase().includes(s));grid.innerHTML=r.length?r.map(([t,i])=>card(t,i)).join(''):'<p class="text-mut">Ничего не найдено. Попробуйте другой запрос или жанр.</p>';sync()};
inp.oninput=draw;document.getElementById('chips').onclick=e=>{if(!e.target.classList.contains('chip'))return;g=e.target.textContent;document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('act',c.textContent==g));draw()};draw()}
const bw=document.getElementById('bigwave');if(bw)bw.innerHTML=Array.from({length:44},(_,i)=>`<i style="animation-delay:${(i*.11)%1.4}s;height:${30+Math.abs(Math.sin(i*.5))*70}%"></i>`).join('');
const f=document.getElementById('cform');if(f)f.onsubmit=e=>{e.preventDefault();if(!f.checkValidity()){f.classList.add('was-validated');return}f.reset();f.classList.remove('was-validated');document.getElementById('ok').classList.remove('d-none')};

document.body.insertAdjacentHTML('beforeend','<button id="totop" type="button" aria-label="Наверх"><i class="bi bi-arrow-up"></i></button>');
const totop=document.getElementById('totop');
const onScroll=()=>totop.classList.toggle('show',window.scrollY>300);
addEventListener('scroll',onScroll,{passive:true});onScroll();
totop.onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const tb=document.getElementById('theme');
const setTheme=t=>{document.documentElement.setAttribute('data-bs-theme',t);try{localStorage.setItem('theme',t)}catch(e){}tb.innerHTML=`<i class="bi ${t=='dark'?'bi-sun-fill':'bi-moon-stars-fill'}"></i>`;tb.title=t=='dark'?'Светлая тема':'Тёмная тема'};
tb.onclick=()=>setTheme(document.documentElement.getAttribute('data-bs-theme')=='dark'?'light':'dark');
setTheme(document.documentElement.getAttribute('data-bs-theme')||'dark');

// ===== Продолжение трека при переходе между страницами =====
const SW_KEY='sw_player';

setInterval(()=>{
  if(cur<0||au.readyState===0)return;
  try{sessionStorage.setItem(SW_KEY,JSON.stringify({i:cur,t:au.currentTime,on:on}))}catch(e){}
},300);

(function restorePlayer(){
  let s;try{s=JSON.parse(sessionStorage.getItem(SW_KEY))}catch(e){}
  if(!s||!TR[s.i]||!TR[s.i].src)return;
  const t=TR[s.i];
  cur=s.i;
  pt.textContent=t.t;pa.textContent=t.a;pcv.style.background=cov(t);
  au.src=t.src;
  au.addEventListener('loadedmetadata',()=>{
    au.currentTime=s.t;
    if(s.on)au.play().catch(()=>{});
  },{once:true});
  sync();
})();
