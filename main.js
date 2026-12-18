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
  {t:"Название вашего трека",a:"Имя артиста",g:"Электроника",p:0,l:0,h:210,
   img:"covers/track1.jpg",src:"audio/track1.mp3"},
];
// Старые демо-треки без аудио. Когда загрузите все свои — удалите этот блок и строку ...DEMO ниже.
const DEMO=[["Neon Rain","Kira Volt","Synthwave",340,12],["Полночь","Лёд и Пламя","Хип-хоп",280,9],["Deep Blue","Oceanic","House",510,21],["Остаться","Мира","Поп",720,34],["Last Train","Dusty Roads","Рок",190,7],["Lo-Fi Sunday","Cozy Beats","Lo-Fi",860,41],["Gravity","Nova Kane","Электроника",430,18],["Дым","Тень","Хип-хоп",260,11],["Sunset Drive","Kira Volt","Synthwave",390,16],["Ритм города","DJ Север","House",610,27],["Paper Moon","Cozy Beats","Lo-Fi",470,19],["Пульс","Нова","Электроника",330,13]].map((x,i)=>({t:x[0],a:x[1],g:x[2],p:x[3]*1000,l:x[4]*1000,h:(i*47+10)%360}));
const TR=[...REAL,...DEMO];
const fmtN=n=>n>=1000?(n/1000).toFixed(1).replace('.0','')+' тыс.':n;
// фон обложки: картинка, а если файла нет — градиент-заглушка под ней
const cov=t=>(t.img?`url('${t.img}') center/cover no-repeat,`:'')+`linear-gradient(135deg,hsl(${t.h} 32% 30%),hsl(${(t.h+30)%360} 28% 12%))`;
const wv=()=>Array.from({length:36},()=>`<i class="flex-fill rounded-1" style="height:${15+Math.random()*85}%"></i>`).join('');
const card=(t,i)=>`<div class="col-6 col-md-4 col-lg-3"><div class="card track h-100 bg-body-tertiary overflow-hidden" data-i="${i}"><div class="ratio ratio-1x1"><div class="d-flex align-items-end p-3" style="background:${cov(t)}"><span class="badge text-bg-dark bg-opacity-75 fw-normal">${t.g}</span><button class="btn btn-primary btn-circle rounded-circle fs-5 play position-absolute top-0 end-0 m-2" aria-label="Играть"><i class="bi bi-play-fill"></i></button></div></div><div class="card-body"><div class="fw-semibold text-truncate">${t.t}</div><div class="small text-body-secondary text-truncate">${t.a}</div><div class="wave d-flex align-items-center gap-1 my-3">${wv()}</div><div class="small text-body-secondary d-flex justify-content-between"><span><i class="bi bi-play"></i> ${fmtN(t.p)}</span><span><i class="bi bi-heart"></i> ${fmtN(t.l)}</span></div></div></div></div>`;
const page=location.pathname.split('/').pop()||'index.html';
const links=[["index.html","Главная"],["catalog.html","Каталог"],["about.html","О нас"],["contacts.html","Контакты"]];
const soc=`<div class="d-flex gap-2"><a href="#" class="btn btn-outline-secondary btn-circle rounded-circle" aria-label="Telegram"><i class="bi bi-telegram"></i></a><a href="#" class="btn btn-outline-secondary btn-circle rounded-circle fw-bold" aria-label="ВКонтакте">VK</a><a href="#" class="btn btn-outline-secondary btn-circle rounded-circle" aria-label="YouTube"><i class="bi bi-youtube"></i></a><a href="#" class="btn btn-outline-secondary btn-circle rounded-circle" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a></div>`;
const lk='link-body-emphasis link-opacity-75 link-opacity-100-hover link-underline-opacity-0';
document.getElementById('site-header').innerHTML=`<nav class="navbar navbar-expand-lg fixed-top bg-body bg-opacity-75 border-bottom"><div class="container"><a class="navbar-brand fw-bold d-flex align-items-center gap-2" href="index.html"><i class="bi bi-soundwave text-primary fs-3"></i>SoundWave</a><div class="d-flex align-items-center gap-2 order-lg-3 ms-auto ms-lg-3"><button id="theme" class="btn btn-outline-secondary btn-circle rounded-circle" type="button" aria-label="Сменить тему"><i class="bi bi-sun-fill"></i></button><button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nv" aria-label="Меню"><span class="navbar-toggler-icon"></span></button></div><div class="collapse navbar-collapse order-lg-2" id="nv"><ul class="navbar-nav mx-auto">${links.map(l=>`<li class="nav-item"><a class="nav-link ${page==l[0]?'active fw-semibold':''}" href="${l[0]}">${l[1]}</a></li>`).join('')}</ul><div class="d-flex gap-2"><a href="contacts.html" class="btn btn-outline-secondary btn-sm px-3">Войти</a><a href="contacts.html" class="btn btn-primary btn-sm px-3"><i class="bi bi-upload"></i> Загрузить трек</a></div></div></div></nav>`;
document.getElementById('site-footer').innerHTML=`<footer class="border-top mt-5 pt-5 pb-4 text-body-secondary"><div class="container"><div class="row g-4"><div class="col-lg-5"><a class="d-inline-flex align-items-center gap-2 fw-bold fs-5 text-decoration-none text-body-emphasis mb-3" href="index.html"><i class="bi bi-soundwave text-primary fs-3"></i>SoundWave</a><p class="col-lg-8 px-0">Платформа, где музыку создают, находят и слушают без рекламы между треками.</p>${soc}</div><div class="col-6 col-lg-3"><h6 class="mb-3 text-body-emphasis">Навигация</h6><ul class="list-unstyled mb-0">${links.map(l=>`<li class="mb-2"><a class="${lk}" href="${l[0]}">${l[1]}</a></li>`).join('')}</ul></div><div class="col-6 col-lg-4"><h6 class="mb-3 text-body-emphasis">Жанры</h6><ul class="list-unstyled mb-0">${['Lo-Fi','House','Хип-хоп','Synthwave'].map(g=>`<li class="mb-2"><a class="${lk}" href="catalog.html?q=${g}">${g}</a></li>`).join('')}</ul></div></div><hr class="my-4"><div class="small">© 2026 SoundWave. Все права защищены.</div></div></footer>`;
document.getElementById('player').innerHTML=`<div class="container d-flex align-items-center gap-3"><div class="rounded-2 border flex-shrink-0" id="pcv" style="width:48px;height:48px"></div><div class="overflow-hidden" style="width:170px"><div class="fw-semibold text-truncate" id="pt">Выберите трек</div><div class="small text-body-secondary text-truncate" id="pa">SoundWave</div></div><button id="pbtn" class="btn btn-primary btn-circle rounded-circle fs-4" aria-label="Играть/пауза"><i class="bi bi-play-fill"></i></button><div class="progress flex-grow-1" role="progressbar" style="height:6px;cursor:pointer"><div class="progress-bar" id="pb"></div></div><span class="small text-body-secondary d-none d-md-inline" id="ptm">0:00</span></div>`;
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
document.querySelector('#player .progress').onclick=e=>{if(!au.duration)return;const r=e.currentTarget.getBoundingClientRect();au.currentTime=(e.clientX-r.left)/r.width*au.duration};
document.addEventListener('click',e=>{const t=e.target.closest('.track');if(t&&e.target.closest('.play'))pick(+t.dataset.i);if(e.target.closest('#pbtn')&&cur>=0)pick(cur)});
document.querySelectorAll('[data-tracks]').forEach(el=>{el.innerHTML=TR.slice(0,+el.dataset.tracks).map(card).join('')});
const grid=document.getElementById('grid');
if(grid){let g='Все',q=new URLSearchParams(location.search).get('q')||'';const inp=document.getElementById('q');inp.value=q;
const gs=['Все',...new Set(TR.map(t=>t.g))];const chips=document.getElementById('chips');const drawChips=()=>chips.innerHTML=gs.map(x=>`<button type="button" class="btn btn-sm px-3 ${x==g?'btn-primary':'btn-outline-secondary'}">${x}</button>`).join('');drawChips();
const draw=()=>{const s=inp.value.toLowerCase();const r=TR.map((t,i)=>[t,i]).filter(([t])=>(g=='Все'||t.g==g)&&(t.t+t.a+t.g).toLowerCase().includes(s));grid.innerHTML=r.length?r.map(([t,i])=>card(t,i)).join(''):'<p class="text-body-secondary">Ничего не найдено. Попробуйте другой запрос или жанр.</p>';sync()};
inp.oninput=draw;chips.onclick=e=>{const b=e.target.closest('button');if(!b)return;g=b.textContent;drawChips();draw()};draw()}
const bw=document.getElementById('bigwave');if(bw)bw.innerHTML=Array.from({length:44},(_,i)=>`<i class="flex-fill rounded-1 bg-primary bg-opacity-75" style="animation-delay:${(i*.11)%1.4}s;height:${30+Math.abs(Math.sin(i*.5))*70}%"></i>`).join('');
const f=document.getElementById('cform');if(f)f.onsubmit=e=>{e.preventDefault();if(!f.checkValidity()){f.classList.add('was-validated');return}f.reset();f.classList.remove('was-validated');document.getElementById('ok').classList.remove('d-none')};

document.body.insertAdjacentHTML('beforeend','<button id="totop" type="button" class="btn btn-primary btn-circle rounded-circle fs-5 position-fixed end-0 me-3 z-3 d-none" style="bottom:5.5rem" aria-label="Наверх"><i class="bi bi-arrow-up"></i></button>');
const totop=document.getElementById('totop');
const onScroll=()=>totop.classList.toggle('d-none',window.scrollY<=300);
addEventListener('scroll',onScroll,{passive:true});onScroll();
totop.onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
const tb=document.getElementById('theme');
const setTheme=t=>{document.documentElement.setAttribute('data-bs-theme',t);try{localStorage.setItem('theme',t)}catch(e){}tb.innerHTML=`<i class="bi ${t=='dark'?'bi-sun-fill':'bi-moon-stars-fill'}"></i>`;tb.title=t=='dark'?'Светлая тема':'Тёмная тема'};
tb.onclick=()=>setTheme(document.documentElement.getAttribute('data-bs-theme')=='dark'?'light':'dark');
setTheme(document.documentElement.getAttribute('data-bs-theme')||'dark');

// ===== Продолжение трека при переходе между страницами =====
const SW_KEY='sw_player';
setInterval(()=>{
  if(cur<0||!TR[cur]||!TR[cur].src||au.readyState===0)return;
  try{sessionStorage.setItem(SW_KEY,JSON.stringify({i:cur,t:au.currentTime,on:on}))}catch(e){}
},300);
(function restorePlayer(){
  let st;try{st=JSON.parse(sessionStorage.getItem(SW_KEY))}catch(e){}
  if(!st||!TR[st.i]||!TR[st.i].src)return;
  const t=TR[st.i];
  cur=st.i;
  pt.textContent=t.t;pa.textContent=t.a;pcv.style.background=cov(t);
  au.src=t.src;
  au.addEventListener('loadedmetadata',()=>{au.currentTime=st.t;if(st.on)au.play().catch(()=>{})},{once:true});
  sync();
})();
