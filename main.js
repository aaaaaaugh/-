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
  {t:"Cubecombo",a:"CODE10",g:"Хип-хоп",p:74574,l:73448,h:230,
   album:"Playastation",
   img:"covers/track2.png",src:"audio/track2.mp3"},
  
  {t:"Glattstyle 1",a:"CODE10",g:"Реп",p:72344,l:63458,h:215,
   album:"GLATT",
   img:"covers/glattstyle1.jpeg",src:"audio/glattstyle1.mp3"},

  {t:"HOLY GRAIL CAVALLI",a:"ARLEKIN 40000",g:"Хип-хоп",p:77674,l:77668,h:215,
   album:"HELL'S PARADISE 2",
   img:"covers/track3.png",src:"audio/track3.mp3"}, 

  {t:"PHANTOM",a:"ARLEKIN 40000",g:"Хип-хоп",p:77344,l:73458,h:215,
   album:"HELL'S PARADISE 2",
   img:"covers/track3.png",src:"audio/track4.mp3"},

  

  

  
];
// Старые демо-треки без аудио. Когда загрузите все свои — удалите этот блок и строку ...DEMO ниже.
const DEMO=[["Neon Rain","Kira Volt","Synthwave",340,12],["Полночь","Лёд и Пламя","Хип-хоп",280,9],["Deep Blue","Oceanic","House",510,21],["Остаться","Мира","Поп",720,34],["Last Train","Dusty Roads","Рок",190,7],["Lo-Fi Sunday","Cozy Beats","Lo-Fi",860,41],["Gravity","Nova Kane","Электроника",430,18],["Дым","Тень","Хип-хоп",260,11],["Sunset Drive","Kira Volt","Synthwave",390,16],["Ритм города","DJ Север","House",610,27],["Paper Moon","Cozy Beats","Lo-Fi",470,19],["Пульс","Нова","Электроника",330,13]].map((x,i)=>({t:x[0],a:x[1],g:x[2],p:x[3]*1000,l:x[4]*1000,h:(i*47+10)%360}));
const TR=[...REAL,...DEMO];
// ============ ИСПОЛНИТЕЛИ ============
// Профиль открывается по ссылке artist.html?id=<id>. Чтобы добавить исполнителя — скопируйте блок ниже,
// вставьте через запятую и поменяйте поля. Все поля, кроме id и name, необязательны.
//
//   id        — латиницей, без пробелов (то же, что и ключ перед двоеточием)
//   name      — имя. ДОЛЖНО СОВПАДАТЬ с полем a у треков в REAL/DEMO — так сайт связывает треки и профиль
//   location  — город/страна под именем, например "Москва, Россия" ("" — не показывать)
//   badge     — плашка под именем, например "ARTIST PRO" ("" — не показывать)
//   bio       — краткая информация об исполнителе (справа от списка треков)
//   avatar    — круглая аватарка, файл в папке artists_pfp/  (нет файла — покажется первая буква имени)
//   banner    — широкая картинка в шапке профиля, тоже в artists_pfp/ (нет файла — цветной фон)
//   followers — подписчики (число), following — подписки (число)
//   tracks    — число треков для статистики; если не указать, сайт посчитает сам по списку треков
//
// Лайки и прослушивания у каждого трека задаются в самих треках: поля l (лайки) и p (прослушивания).
const ARTISTS = {
 
  
  "ARLEKIN 40000": {
    id: "ARLEKIN 40000",
    name: "ARLEKIN 40000",
    location: "Москва, Россия",
    badge: "ARTIST PRO",
    bio: "Электронная музыка и русский треп",
    avatar: "artists_pfp/artist1.png",
    banner: "artists_pfp/banner1.png",
    followers: 87553,
    following: 2
  },

  "cozy-beats": {
    id: "cozy-beats",
    name: "Cozy Beats",
    location: "Санкт-Петербург, Россия",
    badge: "",
    bio: "Музыка для отдыха, работы и спокойных вечеров.",
    avatar: "artists_pfp/cozy-beats.jpg",
    banner: "",
    followers: 12400,
    following: 18
  },

  "neon-dream": {
    id: "neon-dream",
    name: "Neon Dream",
    location: "",
    badge: "",
    bio: "Современное звучание и ночная атмосфера.",
    avatar: "",
    banner: "",
    followers: 0,
    following: 0
  }
};

// Значения по умолчанию для любых незаполненных полей
const ARTIST_DEFAULTS = { location: "", badge: "", bio: "", avatar: "", banner: "", followers: 0, following: 0, tracks: null };
Object.keys(ARTISTS).forEach(k => { ARTISTS[k] = { ...ARTIST_DEFAULTS, ...ARTISTS[k] }; });

// Профили для остальных исполнителей из треков создаются автоматически
TR.forEach(t => {
  const name = String(t.a).trim();
  const id = name.toLowerCase()
    .replace(/ё/g, "е")
    .replace(/[^a-zа-я0-9]+/gi, "-")
    .replace(/^-|-$/g, "");

  if (!Object.values(ARTISTS).some(a => a.name.toLowerCase() === name.toLowerCase())) {
    ARTISTS[id] = { ...ARTIST_DEFAULTS, id, name, bio: "Профиль исполнителя SoundWave." };
  }
});

// ============ ВАШ ПРОФИЛЬ ============
// Страница profile.html (пункт «Профиль» в меню). Поля те же, что у исполнителя, заполняются вручную.
//   name / location / badge / bio — имя, город, плашка, краткая информация
//   avatar / banner — картинки в папке artists_pfp/ (нет файла — первая буква имени и цветной фон)
//   followers — подписчики (число)
//   following — подписки (число). null — сайт сам посчитает по тем, на кого вы подписаны
//   tracks    — число треков. null — сайт сам посчитает по трекам, у которых исполнитель = name
const PROFILE = {
  ...ARTIST_DEFAULTS,
  name: "Ваше имя",
  location: "Москва, Россия",
  badge: "",
  bio: "Расскажите о себе. Этот текст меняется в main.js, в блоке PROFILE.",
  avatar: "artists_pfp/me.jpg",
  banner: "artists_pfp/me-banner.jpg",
  followers: 0,
  following: null,
  tracks: null
};

function getArtistId(name) {
  const artist = Object.values(ARTISTS).find(
    a => a.name.toLowerCase() === String(name).toLowerCase()
  );

  return artist ? artist.id : null;
}

function getArtistTracks(artistId) {
  const artist = ARTISTS[artistId];
  if (!artist) return [];

  return TR.map((t, i) => ({ ...t, index: i }))
    .filter(t => t.a === artist.name)
    .sort((a, b) => b.p - a.p);
}

// Подписки
let subscriptions = [];

try {
  subscriptions = JSON.parse(
    localStorage.getItem("sw_subscriptions")
  );
} catch (e) {}

if (!Array.isArray(subscriptions)) subscriptions = [];

// счётчик подписок в меню профиля
function syncSubs() {
  document.querySelectorAll('.scnt').forEach(b => {
    b.textContent = subscriptions.length;
    b.classList.toggle('d-none', !subscriptions.length);
  });
}

function saveSubscriptions() {
  try {
    localStorage.setItem(
      "sw_subscriptions",
      JSON.stringify(subscriptions)
    );
  } catch (e) {}
}

function isSubscribed(id) {
  return subscriptions.includes(id);
}

function toggleSubscription(id) {
  if (isSubscribed(id)) {
    subscriptions = subscriptions.filter(x => x !== id);
  } else {
    subscriptions.push(id);
  }

  saveSubscriptions();
  syncSubs();
}

// ===== ЛАЙКИ И ОЧЕРЕДЬ =====
// Лайки хранятся в браузере (localStorage). Трек опознаётся по названию + артисту.
// Если потом переименуете трек — задайте ему постоянное поле id:"что-угодно", и лайк не потеряется.
const tid=t=>t.id||t.t+'|'+t.a;
let likes=[];try{likes=JSON.parse(localStorage.getItem('sw_likes'))}catch(e){}
if(!Array.isArray(likes))likes=[];
const isL=i=>likes.includes(tid(TR[i]));
const saveL=()=>{try{localStorage.setItem('sw_likes',JSON.stringify(likes))}catch(e){}};
let view=[];            // индексы треков, которые сейчас показаны на странице (из них строится очередь)
let drawFav=null;       // перерисовка списка на странице «Избранное»
let shuf=false;try{shuf=localStorage.getItem('sw_shuf')==='1'}catch(e){}
const playable=i=>!!TR[i].src;
const fmtN=n=>n>=1e6?(n/1e6).toFixed(2).replace(/\.?0+$/,'')+' млн':n>=1000?(n/1000).toFixed(1).replace('.0','')+' тыс.':n;
// фон обложки: картинка, а если файла нет — градиент-заглушка под ней
const cov=t=>(t.img?`url('${t.img}') center/cover no-repeat,`:'')+`linear-gradient(135deg,hsl(${t.h} 32% 30%),hsl(${(t.h+30)%360} 28% 12%))`;
// ссылка на профиль исполнителя (с маленькой аватаркой, если она задана)
const aLink=name=>{const id=getArtistId(name),A=id&&ARTISTS[id];return `<a href="${id?'artist.html?id='+encodeURIComponent(id):'#'}" class="artist-link text-body-secondary text-decoration-none">${A&&A.avatar?`<img src="${A.avatar}" alt="" width="20" height="20" class="rounded-circle object-fit-cover align-text-bottom me-1" onerror="this.remove()">`:''}${name}</a>`};
const wv=()=>Array.from({length:36},()=>`<i class="flex-fill rounded-1" style="height:${15+Math.random()*85}%"></i>`).join('');
const card=(t,i)=>`<div class="col-6 col-md-4 col-lg-3"><div class="card track h-100 bg-body-tertiary overflow-hidden" data-i="${i}"><div class="ratio ratio-1x1"><div class="d-flex align-items-end p-3" style="background:${cov(t)}"><span class="badge text-bg-dark bg-opacity-75 fw-normal">${t.g}</span><button class="btn btn-primary btn-circle rounded-circle fs-5 play position-absolute top-0 end-0 m-2" aria-label="Играть"><i class="bi bi-play-fill"></i></button><button type="button" class="btn btn-circle rounded-circle fs-5 like like-ov position-absolute top-0 start-0 m-2" aria-label="В избранное"><i class="bi bi-heart"></i></button></div></div><div class="card-body"><div class="fw-semibold text-truncate">${t.t}</div><div class="small text-truncate">
  ${aLink(t.a)}
</div><div class="wave d-flex align-items-center gap-1 my-3">${wv()}</div><div class="small text-body-secondary d-flex justify-content-between"><span><i class="bi bi-play"></i> ${fmtN(t.p)}</span><button type="button" class="btn btn-link like like-txt small" aria-label="В избранное"><i class="bi bi-heart"></i> <span class="lc">${fmtN(t.l)}</span></button></div></div></div></div>`;
const page=location.pathname.split('/').pop()||'index.html';
const links=[["index.html","Главная"],["catalog.html","Каталог"],["about.html","О нас"],["contacts.html","Контакты"]];
const flinks=[...links.slice(0,2),["favorites.html","Избранное"],["subscriptions.html","Подписки"],...links.slice(2)];
const soc=`<div class="d-flex gap-2"><a href="#" class="btn btn-outline-secondary btn-circle rounded-circle" aria-label="Telegram"><i class="bi bi-telegram"></i></a><a href="#" class="btn btn-outline-secondary btn-circle rounded-circle fw-bold" aria-label="ВКонтакте">VK</a><a href="#" class="btn btn-outline-secondary btn-circle rounded-circle" aria-label="YouTube"><i class="bi bi-youtube"></i></a><a href="#" class="btn btn-outline-secondary btn-circle rounded-circle" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a></div>`;
const lk='link-body-emphasis link-opacity-75 link-opacity-100-hover link-underline-opacity-0';
document.getElementById('site-header').innerHTML=`<nav class="navbar navbar-expand-lg fixed-top bg-body bg-opacity-75 border-bottom"><div class="container"><a class="navbar-brand fw-bold d-flex align-items-center gap-2" href="index.html"><i class="bi bi-soundwave text-primary fs-3"></i>SoundWave</a><div class="d-flex align-items-center gap-2 order-lg-3 ms-auto ms-lg-3"><button id="theme" class="btn btn-outline-secondary btn-circle rounded-circle" type="button" aria-label="Сменить тему"><i class="bi bi-sun-fill"></i></button><div class="dropdown"><button class="btn btn-outline-secondary btn-circle rounded-circle" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Меню профиля"><i class="bi bi-person-fill"></i></button><ul class="dropdown-menu dropdown-menu-end shadow"><li><a class="dropdown-item d-flex align-items-center gap-2 ${page=='profile.html'?'active':''}" href="profile.html"><i class="bi bi-person"></i> Профиль</a></li><li><a class="dropdown-item d-flex align-items-center gap-2 ${page=='favorites.html'?'active':''}" href="favorites.html"><i class="bi bi-heart"></i> Избранное <span class="badge rounded-pill text-bg-primary ms-auto fcnt d-none"></span></a></li><li><a class="dropdown-item d-flex align-items-center gap-2 ${page=='subscriptions.html'?'active':''}" href="subscriptions.html"><i class="bi bi-people"></i> Подписки <span class="badge rounded-pill text-bg-primary ms-auto scnt d-none"></span></a></li></ul></div><button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nv" aria-label="Меню"><span class="navbar-toggler-icon"></span></button></div><div class="collapse navbar-collapse order-lg-2" id="nv"><ul class="navbar-nav mx-auto">${links.map(l=>`<li class="nav-item"><a class="nav-link ${page==l[0]?'active fw-semibold':''}" href="${l[0]}">${l[1]}</a></li>`).join('')}</ul><div class="d-flex gap-2"><a href="contacts.html" class="btn btn-primary btn-sm px-3"><i class="bi bi-upload"></i> Загрузить трек</a></div></div></div></nav>`;
syncSubs();
document.getElementById('site-footer').innerHTML=`<footer class="border-top mt-5 pt-5 pb-4 text-body-secondary"><div class="container"><div class="row g-4"><div class="col-lg-5"><a class="d-inline-flex align-items-center gap-2 fw-bold fs-5 text-decoration-none text-body-emphasis mb-3" href="index.html"><i class="bi bi-soundwave text-primary fs-3"></i>SoundWave</a><p class="col-lg-8 px-0">Платформа, где музыку создают, находят и слушают без рекламы между треками.</p>${soc}</div><div class="col-6 col-lg-3"><h6 class="mb-3 text-body-emphasis">Навигация</h6><ul class="list-unstyled mb-0">${flinks.map(l=>`<li class="mb-2"><a class="${lk}" href="${l[0]}">${l[1]}</a></li>`).join('')}</ul></div><div class="col-6 col-lg-4"><h6 class="mb-3 text-body-emphasis">Жанры</h6><ul class="list-unstyled mb-0">${['Lo-Fi','House','Хип-хоп','Synthwave'].map(g=>`<li class="mb-2"><a class="${lk}" href="catalog.html?q=${g}">${g}</a></li>`).join('')}</ul></div></div><hr class="my-4"><div class="small">© 2026 SoundWave. Все права защищены.</div></div></footer>`;
document.getElementById('player').innerHTML=`<div class="container d-flex align-items-center gap-2 gap-md-3"><div class="rounded-2 border flex-shrink-0" id="pcv" style="width:48px;height:48px"></div><div class="overflow-hidden ptitle"><div class="fw-semibold text-truncate" id="pt">Выберите трек</div><div class="small text-body-secondary text-truncate" id="pa">SoundWave</div></div><button id="plike" class="btn btn-link like-txt fs-5 lh-1 flex-shrink-0" type="button" aria-label="В избранное" disabled><i class="bi bi-heart"></i></button><div class="d-flex align-items-center gap-1 gap-md-2 flex-shrink-0"><button id="pshuf" class="btn btn-link like-txt fs-5 lh-1 d-none d-sm-inline-flex" type="button" aria-label="Перемешать"><i class="bi bi-shuffle"></i></button><button id="pprev" class="btn btn-link link-body-emphasis p-0 border-0 fs-3 lh-1 d-none d-sm-inline-flex" type="button" aria-label="Предыдущий"><i class="bi bi-skip-start-fill"></i></button><button id="pbtn" class="btn btn-primary btn-circle rounded-circle fs-4" aria-label="Играть/пауза"><i class="bi bi-play-fill"></i></button><button id="pnext" class="btn btn-link link-body-emphasis p-0 border-0 fs-3 lh-1" type="button" aria-label="Следующий"><i class="bi bi-skip-end-fill"></i></button></div><div class="progress flex-grow-1" role="progressbar" style="height:6px;cursor:pointer"><div class="progress-bar" id="pb"></div></div><span class="small text-body-secondary d-none d-md-inline" id="ptm">0:00</span></div>`;
const au=new Audio();au.preload='metadata';
let cur=-1,on=false;
const tm=x=>isFinite(x)?Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0'):'0:00';
function sync(){document.querySelectorAll('.track,.trow,.prow').forEach(e=>{const a=+e.dataset.i===cur&&on;e.classList.toggle('on',+e.dataset.i===cur);e.querySelector('.play i,.rov i').className='bi '+(a?'bi-pause-fill':'bi-play-fill')});document.querySelector('#pbtn i').className='bi '+(on?'bi-pause-fill':'bi-play-fill');syncLikes()}
function syncLikes(){
  document.querySelectorAll('[data-i]').forEach(e=>{const i=+e.dataset.i,L=isL(i);e.querySelectorAll('.like').forEach(b=>{b.classList.toggle('liked',L);b.setAttribute('aria-pressed',L);b.querySelector('i').className='bi '+(L?'bi-heart-fill':'bi-heart');b.setAttribute('aria-label',L?'Убрать из избранного':'В избранное');const c=b.querySelector('.lc');if(c)c.textContent=fmtN(TR[i].l+(L?1:0))})});
  document.querySelectorAll('.fcnt').forEach(b=>{b.textContent=likes.length;b.classList.toggle('d-none',!likes.length)});
  const pl_=document.getElementById('plike'),L=cur>=0&&isL(cur);
  pl_.disabled=cur<0;pl_.classList.toggle('liked',L);pl_.querySelector('i').className='bi '+(L?'bi-heart-fill':'bi-heart');pl_.setAttribute('aria-label',L?'Убрать из избранного':'В избранное')}
function toggleLike(i){const id=tid(TR[i]),k=likes.indexOf(id);k>=0?likes.splice(k,1):likes.push(id);saveL();drawFav?drawFav():sync()}
function pick(i){
  if(i===cur){ if(!TR[i].src)return; on?au.pause():au.play().catch(()=>{}); return }
  const t=TR[i];cur=i;on=false;au.pause();
  pt.textContent=t.t;pa.textContent=t.a;pcv.style.background=cov(t);pb.style.width='0%';ptm.textContent='0:00';
  if(t.src){au.src=t.src;au.play().catch(()=>{pa.textContent='Файл не найден: '+t.src})}
  else pa.textContent=t.a+' · аудио пока недоступно';
  sync()}
au.onplay=()=>{on=true;sync()};au.onpause=()=>{on=false;sync()};au.onended=()=>{on=false;pb.style.width='0%';sync();if(queue().length>1)step(1)};
au.onerror=()=>{on=false;if(cur>=0)pa.textContent='Не удалось загрузить аудио';sync()};
au.ontimeupdate=()=>{if(au.duration)pb.style.width=(au.currentTime/au.duration*100)+'%';ptm.textContent=tm(au.currentTime)+' / '+tm(au.duration)};
document.querySelector('#player .progress').onclick=e=>{if(!au.duration)return;const r=e.currentTarget.getBoundingClientRect();au.currentTime=(e.clientX-r.left)/r.width*au.duration};
// очередь = треки, показанные на текущей странице (в «Избранном» — лайкнутые); если текущего среди них нет — все треки с аудио
function queue(){let q=view.filter(playable);if(!q.includes(cur))q=TR.map((_,i)=>i).filter(playable);return q}
function step(d){
  const q=queue();if(!q.length)return;let n;
  if(shuf&&q.length>1){do{n=q[Math.random()*q.length|0]}while(n===cur)}
  else{const k=q.indexOf(cur);n=q[k<0?0:(k+d+q.length)%q.length]}
  if(n===cur){au.currentTime=0;au.play().catch(()=>{});return}
  pick(n)}
function setShuf(v){shuf=v;try{localStorage.setItem('sw_shuf',v?'1':'0')}catch(e){}document.getElementById('pshuf').classList.toggle('active',shuf)}
setShuf(shuf);
document.getElementById('pnext').onclick=()=>step(1);
document.getElementById('pprev').onclick=()=>{if(au.currentTime>3){au.currentTime=0}else step(-1)};
document.getElementById('pshuf').onclick=()=>setShuf(!shuf);
document.addEventListener('click',e=>{
  if(e.target.closest('#plike')){if(cur>=0)toggleLike(cur);return}
  const lb=e.target.closest('.like');
  if(lb){const c=lb.closest('[data-i]');if(c)toggleLike(+c.dataset.i);return}
  const t=e.target.closest('.track,.trow,.prow');
  if(t&&(t.classList.contains('trow')||e.target.closest('.play')))pick(+t.dataset.i);
  if(e.target.closest('#pbtn')){cur>=0?pick(cur):step(1)}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('trow')){e.preventDefault();pick(+e.target.dataset.i)}});
addEventListener('storage',e=>{if(e.key==='sw_likes'){try{likes=JSON.parse(e.newValue)||[]}catch(_){likes=[]}drawFav?drawFav():sync()}});
document.querySelectorAll('[data-tracks]').forEach(el=>{const n=Math.min(+el.dataset.tracks,TR.length);view=TR.slice(0,n).map((_,i)=>i);el.innerHTML=TR.slice(0,n).map(card).join('')});sync();
const grid=document.getElementById('grid');
if(grid){let g='Все',q=new URLSearchParams(location.search).get('q')||'';const inp=document.getElementById('q');inp.value=q;
const gs=['Все',...new Set(TR.map(t=>t.g))];const chips=document.getElementById('chips');const drawChips=()=>chips.innerHTML=gs.map(x=>`<button type="button" class="btn btn-sm px-3 ${x==g?'btn-primary':'btn-outline-secondary'}">${x}</button>`).join('');drawChips();
const draw=()=>{const s=inp.value.toLowerCase();const r=TR.map((t,i)=>[t,i]).filter(([t])=>(g=='Все'||t.g==g)&&(t.t+t.a+t.g).toLowerCase().includes(s));view=r.map(x=>x[1]);grid.innerHTML=r.length?r.map(([t,i])=>card(t,i)).join(''):'<p class="text-body-secondary">Ничего не найдено. Попробуйте другой запрос или жанр.</p>';sync()};
inp.oninput=draw;chips.onclick=e=>{const b=e.target.closest('button');if(!b)return;g=b.textContent;drawChips();draw()};draw()}
// ===== Страница «Избранное» =====
const fl=document.getElementById('favlist');
if(fl){
  const plr=(n,w)=>{const m=n%100,d=n%10;return n+' '+(m>10&&m<15?w[2]:d==1?w[0]:d>1&&d<5?w[1]:w[2])};
  const row=(t,i,n)=>`<div class="trow d-flex align-items-center gap-3 p-2 rounded-3" data-i="${i}" role="button" tabindex="0"><span class="text-body-secondary text-center d-none d-sm-block flex-shrink-0" style="width:1.5rem">${n}</span><div class="flex-shrink-0 rounded-2 border" style="width:48px;height:48px;background:${cov(t)}"><span class="rov d-flex align-items-center justify-content-center w-100 h-100 rounded-2 text-white"><i class="bi bi-play-fill fs-4"></i></span></div><div class="flex-grow-1 overflow-hidden"><div class="trt fw-semibold text-truncate">${t.t}</div><div class="small text-body-secondary text-truncate">${t.a}</div></div><span class="badge text-bg-secondary fw-normal d-none d-md-inline">${t.g}</span><button type="button" class="btn btn-link like like-txt fs-5 lh-1 flex-shrink-0" aria-label="Убрать из избранного"><i class="bi bi-heart-fill"></i></button></div>`;
  drawFav=()=>{
    // новые лайки сверху, как в обычных плеерах
    const ix=likes.slice().reverse().map(id=>TR.findIndex(t=>tid(t)===id)).filter(i=>i>=0);
    view=ix;
    fl.innerHTML=ix.map((i,n)=>row(TR[i],i,n+1)).join('');
    document.getElementById('fcount').textContent=ix.length?plr(ix.length,['трек','трека','треков']):'Пока здесь пусто';
    document.getElementById('fbtns').classList.toggle('d-none',!ix.length);
    document.getElementById('fempty').classList.toggle('d-none',!!ix.length);
    document.getElementById('fstack').innerHTML=ix.length
      ?ix.slice(0,3).map((i,k)=>`<div style="left:calc(var(--s)*${.2*k});transform:scale(${1-k*.07});z-index:${3-k};opacity:${1-k*.22};background:${cov(TR[i])}"></div>`).join('')
      :'<div class="d-flex align-items-center justify-content-center fs-1 text-body-secondary bg-body-secondary"><i class="bi bi-heart"></i></div>';
    sync()};
  document.getElementById('fplay').onclick=()=>{setShuf(false);const q=view.filter(playable);if(view.length)pick(q.length?q[0]:view[0])};
  document.getElementById('fshuf').onclick=()=>{setShuf(true);const q=view.filter(playable);if(q.length)pick(q[Math.random()*q.length|0]);else if(view.length)pick(view[0])};
  drawFav()}
// ===== Страница исполнителя (artist.html?id=...) и ваш профиль (profile.html) =====
const ap=document.getElementById('artist');
const isMe=!!ap&&ap.hasAttribute('data-me');   // profile.html: показываем PROFILE вместо исполнителя
if(ap){
  const id=new URLSearchParams(location.search).get('id')||'';
  const A=isMe?PROFILE:ARTISTS[id];
  if(!A){
    document.title='Исполнитель не найден — SoundWave';
    ap.innerHTML=`<div class="container py-5 text-center"><i class="bi bi-person-x display-3 text-body-secondary"></i><h1 class="h3 mt-3">Исполнитель не найден</h1><p class="text-body-secondary mb-4">Возможно, ссылка устарела.</p><a href="catalog.html" class="btn btn-primary px-4">Перейти в каталог</a></div>`;
  }else{
    document.title=A.name+' — SoundWave';
    const ts=isMe?TR.map((t,i)=>({...t,index:i})).filter(t=>t.a===A.name).sort((a,b)=>b.p-a.p):getArtistTracks(id);view=ts.map(t=>t.index);
    const hue=[...A.name].reduce((h,c)=>(h*31+c.charCodeAt(0))%360,7);
    const grad=`linear-gradient(135deg,hsl(${hue} 32% 30%),hsl(${(hue+30)%360} 28% 12%))`;
    // картинка кладётся поверх цветной заглушки; если файла нет — картинка удаляется, остаётся заглушка
    const pic=(src,cls)=>src?`<img src="${src}" alt="" class="${cls} position-absolute top-0 start-0 w-100 h-100 object-fit-cover" onerror="this.remove()">`:'';
    const stat=(label,val,idv)=>`<div><div class="small fw-semibold text-body-secondary">${label}</div><div class="fs-3 fw-bold text-nowrap"${idv?` id="${idv}"`:''}>${val}</div></div>`;
    const prow=(t,i)=>`<div class="prow card bg-body-tertiary mb-3 overflow-hidden" data-i="${i}"><div class="d-flex"><div class="ratio ratio-1x1 flex-shrink-0" style="width:132px"><div style="background:${cov(t)}"><button type="button" class="btn btn-primary btn-circle rounded-circle fs-4 play position-absolute top-50 start-50 translate-middle" aria-label="Играть"><i class="bi bi-play-fill"></i></button></div></div><div class="flex-grow-1 overflow-hidden p-3 d-flex flex-column"><div class="d-flex justify-content-between align-items-start gap-2"><div class="overflow-hidden"><div class="small text-body-secondary text-truncate">${t.a}</div><div class="fw-semibold text-truncate">${t.t}</div></div><span class="badge text-bg-secondary fw-normal text-nowrap"># ${t.g}</span></div><div class="wave d-flex align-items-center gap-1 my-auto">${wv()}</div><div class="d-flex justify-content-between align-items-center small text-body-secondary"><button type="button" class="btn btn-link like like-txt small" aria-label="В избранное"><i class="bi bi-heart"></i> <span class="lc">${fmtN(t.l)}</span></button><span><i class="bi bi-play-fill"></i> ${fmtN(t.p)}</span></div></div></div></div>`;
    ap.innerHTML=`<section class="position-relative overflow-hidden border-bottom" style="background:${grad}">${pic(A.banner,'')}<div class="container position-relative py-5"><div class="row align-items-end g-4 pt-md-5"><div class="col-12 col-md-auto"><div class="position-relative rounded-circle overflow-hidden border border-4 border-black border-opacity-50 d-flex align-items-center justify-content-center text-white fw-bold p-av" style="background:${grad}"><span class="display-1">${A.name.trim().charAt(0).toUpperCase()}</span>${pic(A.avatar,'')}</div></div><div class="col-12 col-md"><h1 class="display-6 fw-bold mb-2"><span class="d-inline-block bg-black bg-opacity-75 text-white px-2 py-1">${A.name}</span></h1>${A.location?`<div class="mb-2"><span class="d-inline-block bg-black bg-opacity-75 text-white-50 fw-semibold px-2 py-1">${A.location}</span></div>`:''}${A.badge?`<span class="badge text-bg-dark text-uppercase"><i class="bi bi-star-fill text-warning"></i> ${A.badge}</span>`:''}</div></div></div></section>
<div class="container"><div class="d-flex flex-wrap justify-content-between align-items-center gap-3 border-bottom py-2"><ul class="nav nav-underline" role="tablist"><li class="nav-item" role="presentation"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#tab-pop" type="button" role="tab">Популярные треки</button></li><li class="nav-item" role="presentation"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#tab-alb" type="button" role="tab">Альбомы</button></li></ul>${isMe?'':'<button id="afollow" type="button" class="btn px-4"></button>'}</div>
<div class="row g-4 py-4"><div class="col-lg-8"><div class="tab-content"><div class="tab-pane fade show active" id="tab-pop" role="tabpanel">${ts.length?ts.map(t=>prow(t,t.index)).join(''):`<p class="text-body-secondary py-4">${isMe?'Здесь появятся ваши треки.':'У этого исполнителя пока нет треков.'}</p>`}</div><div class="tab-pane fade" id="tab-alb" role="tabpanel"><div class="text-center text-body-secondary py-5"><i class="bi bi-collection display-4"></i><p class="mt-3 mb-0">Альбомы появятся здесь</p></div></div></div></div><div class="col-lg-4"><div class="d-flex flex-wrap gap-4 mb-4">${stat('Подписчики',isMe?fmtN(A.followers):'','afol')}${stat('Подписки',fmtN(isMe&&A.following==null?subscriptions.length:(A.following||0)))}${stat('Треки',A.tracks!=null?A.tracks:ts.length)}</div>${A.bio?`<p class="mb-0">${A.bio}</p>`:''}</div></div></div>`;
    const fb=document.getElementById('afollow'),fc=document.getElementById('afol');
    if(!isMe){
    const drawFollow=()=>{const sub=isSubscribed(id);fb.className='btn px-4 '+(sub?'btn-outline-secondary':'btn-primary');fb.setAttribute('aria-pressed',sub);fb.innerHTML=sub?'<i class="bi bi-check-lg"></i> Вы подписаны':'<i class="bi bi-person-plus-fill"></i> Подписаться';fc.textContent=fmtN(A.followers+(sub?1:0))};
    fb.onclick=()=>{toggleSubscription(id);drawFollow()};drawFollow();
    }
    sync();
  }
}
// ===== Страница «Подписки» =====
let drawSubs=null;
const sg=document.getElementById('subgrid');
if(sg){
  const word=n=>{if(n>=1000)return'подписчиков';const m=n%100,d=n%10;return m>10&&m<15?'подписчиков':d==1?'подписчик':d>1&&d<5?'подписчика':'подписчиков'};
  const cnt=n=>{const m=n%100,d=n%10;return n+' '+(m>10&&m<15?'исполнителей':d==1?'исполнитель':d>1&&d<5?'исполнителя':'исполнителей')};
  const hue=n=>[...n].reduce((h,c)=>(h*31+c.charCodeAt(0))%360,7);
  const scard=A=>{const h=hue(A.name);return `<div class="col-6 col-md-4 col-lg-3 col-xl-2" data-sid="${A.id}"><div class="card sub bg-body-tertiary text-center h-100 overflow-hidden"><a href="artist.html?id=${encodeURIComponent(A.id)}" class="card-body pt-4 pb-5 text-decoration-none text-body"><div class="position-relative rounded-circle overflow-hidden mx-auto mb-3 d-flex align-items-center justify-content-center text-white fw-bold fs-1" style="width:112px;height:112px;background:linear-gradient(135deg,hsl(${h} 32% 30%),hsl(${(h+30)%360} 28% 12%))">${A.name.trim().charAt(0).toUpperCase()}${A.avatar?`<img src="${A.avatar}" alt="" class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover" onerror="this.remove()">`:''}</div><div class="fw-semibold text-truncate">${A.name}</div><div class="small text-body-secondary">${fmtN(A.followers+1)} ${word(A.followers+1)}</div></a><div class="sub-act position-absolute bottom-0 start-0 w-100 p-2 bg-body-tertiary"><button type="button" class="btn btn-outline-secondary btn-sm w-100 unsub"><i class="bi bi-check-lg"></i> Вы подписаны</button></div></div></div>`};
  drawSubs=()=>{
    const list=subscriptions.slice().reverse().map(id=>ARTISTS[id]).filter(Boolean); // новые подписки сверху
    sg.innerHTML=list.map(scard).join('');
    document.getElementById('scount').textContent=list.length?cnt(list.length):'Пока пусто';
    document.getElementById('sempty').classList.toggle('d-none',!!list.length);
  };
  sg.onclick=e=>{
    if(!e.target.closest('.unsub'))return;
    const col=e.target.closest('[data-sid]'),card=col.firstElementChild;
    if(card.classList.contains('sub-out'))return;
    card.classList.add('sub-out');                       // карточка плавно исчезает
    setTimeout(()=>{toggleSubscription(col.dataset.sid);drawSubs()},250);
  };
  addEventListener('storage',e=>{if(e.key==='sw_subscriptions'){try{subscriptions=JSON.parse(e.newValue)||[]}catch(_){subscriptions=[]}syncSubs();drawSubs()}});
  drawSubs();
}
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


// ===== Окно «Загрузить трек» =====
(function(){
  document.body.insertAdjacentHTML('beforeend',`<div class="modal fade" id="uploadModal" tabindex="-1" aria-labelledby="uploadTitle" aria-hidden="true" style="--bs-modal-bg:var(--bs-tertiary-bg)"><div class="modal-dialog modal-dialog-centered"><div class="modal-content"><div class="modal-header"><h2 class="modal-title fs-5" id="uploadTitle">Загрузить трек</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Закрыть"></button></div><div class="modal-body"><form id="uploadForm" novalidate><div class="mb-3"><label for="upAudio" class="form-label">Загрузите аудио</label><input id="upAudio" type="file" class="form-control" accept="audio/*,.mp3,.wav,.flac,.m4a,.ogg"></div><div class="mb-3"><label for="upCover" class="form-label">Загрузите обложку</label><input id="upCover" type="file" class="form-control" accept="image/*"><img id="upPrev" alt="" width="96" height="96" class="d-none rounded-2 border object-fit-cover mt-2"></div><div class="mb-3"><label for="upTitle" class="form-label">Название трека</label><input id="upTitle" type="text" class="form-control" autocomplete="off"></div><div class="mb-3"><label for="upAuthor" class="form-label">Автор</label><input id="upAuthor" type="text" class="form-control" autocomplete="off"></div><div><label for="upGenre" class="form-label">Жанр</label><input id="upGenre" type="text" class="form-control" autocomplete="off"></div></form><div id="upDone" class="text-center py-4 d-none"><i class="bi bi-check-circle-fill display-3 text-primary"></i><p class="fs-5 fw-semibold mt-3 mb-0">Запрос отправлен, ожидайте ответа от модерации</p></div></div><div class="modal-footer"><button type="button" id="upSubmit" class="btn btn-primary px-4" disabled>Загрузить</button><button type="button" id="upClose" class="btn btn-outline-secondary px-4 d-none" data-bs-dismiss="modal">Закрыть</button></div></div></div></div>`);

  const $=id=>document.getElementById(id);
  const form=$('uploadForm'),submit=$('upSubmit'),prev=$('upPrev');
  // кнопка активна, только когда выбраны оба файла и заполнены все три поля
  const ready=()=>$('upAudio').files.length>0&&$('upCover').files.length>0&&['upTitle','upAuthor','upGenre'].every(id=>$(id).value.trim()!=='');
  const check=()=>{submit.disabled=!ready()};
  form.addEventListener('input',check);
  form.addEventListener('change',check);
  $('upCover').addEventListener('change',e=>{
    const file=e.target.files[0];
    if(prev.src.startsWith('blob:'))URL.revokeObjectURL(prev.src);
    if(file){prev.src=URL.createObjectURL(file);prev.classList.remove('d-none')}else{prev.removeAttribute('src');prev.classList.add('d-none')}
  });
  form.addEventListener('submit',e=>{e.preventDefault();submit.click()});   // Enter в поле = нажатие «Загрузить»
  submit.addEventListener('click',()=>{
    if(!ready())return;
    form.classList.add('d-none');$('upDone').classList.remove('d-none');   // надпись вместо формы
    submit.classList.add('d-none');$('upClose').classList.remove('d-none');
  });
  // при закрытии окно возвращается в исходное состояние
  $('uploadModal').addEventListener('hidden.bs.modal',()=>{
    form.reset();form.classList.remove('d-none');$('upDone').classList.add('d-none');
    submit.classList.remove('d-none');$('upClose').classList.add('d-none');
    if(prev.src.startsWith('blob:'))URL.revokeObjectURL(prev.src);
    prev.removeAttribute('src');prev.classList.add('d-none');check();
  });
  // все кнопки «Загрузить трек» на сайте (шапка, главная) открывают это окно
  document.querySelectorAll('a.btn-primary').forEach(a=>{
    if(a.textContent.includes('Загрузить трек')){a.setAttribute('href','#');a.setAttribute('data-bs-toggle','modal');a.setAttribute('data-bs-target','#uploadModal')}
  });
})();


// ===== Чистка лайков и подписок, которых больше нет на сайте =====
// Если переименовать трек или исполнителя, старые записи остаются в браузере: счётчики в меню
// показывали «2», а списки были пустыми. Здесь такие записи удаляются при каждой загрузке страницы.
(function(){
  subscriptions=[...new Set(subscriptions)].filter(id=>ARTISTS[id]);saveSubscriptions();
  likes=[...new Set(likes)].filter(id=>TR.some(t=>tid(t)===id));saveL();
  syncSubs();sync();
  // на странице профиля «Подписки» считаются при отрисовке — обновляем цифру
  if(isMe&&PROFILE.following==null){
    const lab=[...document.querySelectorAll('#artist .small.fw-semibold')].find(e=>e.textContent==='Подписки');
    if(lab)lab.nextElementSibling.textContent=fmtN(subscriptions.length);
  }
})();


// ===== Окно «Сейчас играет» (открывается по клику на обложку или название в плеере) =====
(function(){
  document.body.insertAdjacentHTML('beforeend',`<div class="modal fade" id="npModal" tabindex="-1" aria-label="Сейчас играет" aria-hidden="true" style="--bs-modal-bg:var(--bs-tertiary-bg)"><div class="modal-dialog modal-dialog-centered"><div class="modal-content"><div class="modal-header border-0 pb-0"><h2 class="modal-title fs-6 text-uppercase text-body-secondary">Сейчас играет</h2><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Закрыть"></button></div><div class="modal-body pt-3"><div class="ratio ratio-1x1 mx-auto rounded-3 overflow-hidden mb-4" style="max-width:320px"><div id="npCover"></div></div><div class="d-flex align-items-start gap-3 mb-2"><div class="flex-grow-1 overflow-hidden"><h3 class="h4 mb-1 text-truncate" id="npTitle"></h3><div class="text-truncate" id="npArtist"></div></div><button id="npLike" type="button" class="btn btn-link p-0 fs-3 lh-1 text-decoration-none text-body-secondary" aria-label="В избранное"><i class="bi bi-heart"></i></button></div><div class="d-flex align-items-center gap-3 small text-body-secondary mb-3"><span class="badge text-bg-secondary fw-normal" id="npGenre"></span><span id="npPlays"></span><span id="npLikes"></span></div><div id="npNote" class="small text-body-secondary mb-2 d-none">Аудио для этого трека пока недоступно</div><input id="npSeek" type="range" class="form-range np-range" min="0" max="1000" value="0" aria-label="Перемотка"><div class="d-flex justify-content-between small text-body-secondary mb-3"><span id="npCur">0:00</span><span id="npDur">0:00</span></div><div class="d-flex justify-content-center align-items-center gap-4 mb-4"><button id="npShuf" type="button" class="btn btn-link p-0 fs-5 lh-1 text-decoration-none text-body-secondary" aria-label="Перемешать"><i class="bi bi-shuffle"></i></button><button id="npPrev" type="button" class="btn btn-link link-body-emphasis p-0 fs-2 lh-1 text-decoration-none" aria-label="Предыдущий"><i class="bi bi-skip-start-fill"></i></button><button id="npPlay" type="button" class="btn btn-primary btn-circle rounded-circle fs-3" style="width:3.5rem;height:3.5rem" aria-label="Играть/пауза"><i class="bi bi-play-fill"></i></button><button id="npNext" type="button" class="btn btn-link link-body-emphasis p-0 fs-2 lh-1 text-decoration-none" aria-label="Следующий"><i class="bi bi-skip-end-fill"></i></button><span style="width:1.25rem"></span></div><div class="d-flex align-items-center gap-2"><button id="npMute" type="button" class="btn btn-link link-body-emphasis p-0 fs-4 lh-1 text-decoration-none" aria-label="Выключить звук"><i class="bi bi-volume-up-fill"></i></button><input id="npVol" type="range" class="form-range np-range" min="0" max="100" value="100" aria-label="Громкость"></div></div></div></div></div>`);

  const $=id=>document.getElementById(id);
  const m=$('npModal'),seek=$('npSeek'),vol=$('npVol');
  let drag=false;
  const fill=(el,p)=>el.style.setProperty('--v',p+'%');

  // громкость запоминается между визитами
  try{const v=parseFloat(localStorage.getItem('sw_vol'));if(v>=0&&v<=1)au.volume=v}catch(e){}

  function renderTime(){
    const d=au.duration;
    $('npCur').textContent=tm(au.currentTime);$('npDur').textContent=tm(d);
    if(!drag){const p=d&&isFinite(d)?au.currentTime/d*100:0;seek.value=p*10;fill(seek,p)}
  }
  function renderVol(){
    const v=au.muted?0:au.volume;
    vol.value=Math.round(v*100);fill(vol,v*100);
    $('npMute').innerHTML='<i class="bi '+(v===0?'bi-volume-mute-fill':v<.5?'bi-volume-down-fill':'bi-volume-up-fill')+'"></i>';
    $('npMute').setAttribute('aria-label',v===0?'Включить звук':'Выключить звук');
  }
  function renderNP(){
    if(cur<0)return;
    const t=TR[cur],L=isL(cur);
    $('npCover').style.background=cov(t);
    $('npTitle').textContent=t.t;$('npArtist').innerHTML=aLink(t.a);
    $('npGenre').textContent=t.g;
    $('npPlays').innerHTML='<i class="bi bi-play-fill"></i> '+fmtN(t.p||0);
    $('npLikes').innerHTML='<i class="bi bi-heart-fill"></i> '+fmtN((t.l||0)+(L?1:0));
    const lb=$('npLike');
    lb.innerHTML='<i class="bi '+(L?'bi-heart-fill':'bi-heart')+'"></i>';
    lb.classList.toggle('text-primary',L);lb.classList.toggle('text-body-secondary',!L);
    lb.setAttribute('aria-pressed',L);lb.setAttribute('aria-label',L?'Убрать из избранного':'В избранное');
    $('npPlay').innerHTML='<i class="bi '+(on?'bi-pause-fill':'bi-play-fill')+'"></i>';
    $('npShuf').classList.toggle('text-primary',shuf);$('npShuf').classList.toggle('text-body-secondary',!shuf);
    $('npNote').classList.toggle('d-none',!!t.src);seek.disabled=!t.src;
    renderTime();renderVol();
  }

  // перерисовываем окно при любом изменении состояния плеера (смена трека, пауза, лайк)
  const baseSync=sync;
  sync=function(){baseSync();renderNP();$('pcv').style.cursor=cur>=0?'pointer':''};

  ['timeupdate','loadedmetadata','durationchange','seeked'].forEach(ev=>au.addEventListener(ev,renderTime));
  au.addEventListener('volumechange',()=>{renderVol();try{localStorage.setItem('sw_vol',au.volume)}catch(e){}});

  // перемотка и громкость
  seek.addEventListener('pointerdown',()=>{drag=true});
  addEventListener('pointerup',()=>{drag=false});
  seek.addEventListener('input',()=>{const d=au.duration;fill(seek,seek.value/10);if(d&&isFinite(d))au.currentTime=seek.value/1000*d});
  vol.addEventListener('input',()=>{au.muted=false;au.volume=vol.value/100});
  $('npMute').onclick=()=>{if(au.volume===0){au.volume=.5;au.muted=false}else au.muted=!au.muted};

  // кнопки управления
  $('npLike').onclick=()=>{if(cur>=0)toggleLike(cur)};
  $('npPlay').onclick=()=>{if(cur>=0)pick(cur)};
  $('npNext').onclick=()=>step(1);
  $('npPrev').onclick=()=>{if(au.currentTime>3)au.currentTime=0;else step(-1)};
  $('npShuf').onclick=()=>{setShuf(!shuf);renderNP()};

  // открытие по клику на обложку или название в нижнем плеере
  const open=()=>{if(cur<0)return;renderNP();bootstrap.Modal.getOrCreateInstance(m).show()};
  ['pcv','pt'].forEach(id=>{const el=$(id);el.setAttribute('role','button');el.setAttribute('tabindex','0');el.title='Открыть карточку трека';el.style.cursor='pointer'});
  document.addEventListener('click',e=>{if(e.target.closest('#pcv,#pt'))open()});
  document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('#pcv,#pt')){e.preventDefault();open()}});
  renderVol();sync();
})();


// ===== АЛЬБОМЫ =====
// Альбом — набор треков одного исполнителя. Страница альбома открывается по ссылке album.html?id=<id>.
// Чтобы добавить альбом, скопируйте блок {...}, вставьте через запятую и поменяйте поля:
//   id          — латиницей, без пробелов (то же, что ключ перед двоеточием)
//   title       — название альбома
//   artist      — исполнитель; ДОЛЖЕН СОВПАДАТЬ с именем в ARTISTS и с полем a у его треков
//   year        — год выхода
//   type        — «Альбом», «EP» или «Сингл» (подпись над названием)
//   cover       — обложка, файл в папке covers/ (нет файла — цветной фон)
//   description — короткое описание (необязательно)
//   tracks      — названия треков по порядку (поле t у трека); необязательно, если у треков указан album
//
// ДВА способа отнести трек к альбому (можно любой или оба сразу):
//   1) в самом треке (в блоке REAL) допишите поле  album:"id-альбома"
//   2) в альбоме перечислите названия треков в tracks:["Трек 1","Трек 2"] — порядок списка = порядок на странице
const ALBUMS = {
  "HELL'S PARADISE 2": {
    id: "HELL'S PARADISE 2",
    title: "HELL'S PARADISE 2",
    artist: "ARLEKIN 40000",
    year: 2023,
    type: "Альбом",
    cover: "covers/track3.png",
    description: "русский треп",
    tracks: ["HOLY GRAIL CAVALLI", "PHANTOM"]
  },

   "Playastation": {
    id: "Playastation",
    title: "Playastation",
    artist: "CODE10",
    year: 2019,
    type: "Альбом",
    cover: "covers/track2.png",
    description: "Игроки на свободе",
    tracks: ["Cubecombo"]
  },

  "GLATT": {
    id: "GLATT",
    title: "GLATT",
    artist: "CODE10",
    year: 2024,
    type: "Альбом",
    cover: "covers/glattstyle1.jpeg",
    description: "Лирика",
    tracks: ["Glattstyle 1"]
  },
  
  "neon-nights": {
    id: "neon-nights",
    title: "Neon Nights",
    artist: "Kira Volt",
    year: 2025,
    type: "Альбом",
    cover: "covers/neon-nights.jpg",
    description: "Ночной город, неон и синтезаторы.",
    tracks: ["Neon Rain", "Sunset Drive"]
  },

  "sunday-tapes": {
    id: "sunday-tapes",
    title: "Sunday Tapes",
    artist: "Cozy Beats",
    year: 2024,
    type: "EP",
    cover: "covers/sunday-tapes.jpg",
    description: "Спокойные lo-fi биты на воскресное утро.",
    tracks: ["Lo-Fi Sunday", "Paper Moon"]
    }
  };
  



// ----- автоматическая сборка альбомов -----
// 1) Имя исполнителя в альбоме приводится к имени из ARTISTS (регистр и пробелы не важны).
Object.values(ALBUMS).forEach(a=>{
  const A=Object.values(ARTISTS).find(x=>x.name.trim().toLowerCase()===String(a.artist).trim().toLowerCase());
  if(A)a.artist=A.name;
});
// 2) В треке можно написать album:"id-альбома" ИЛИ просто album:"Название альбома".
//    Если такого альбома нет в ALBUMS — он создаётся сам и сразу появляется у исполнителя этого трека.
//    Чтобы добавить год, обложку, тип и описание, пропишите альбом в ALBUMS (название должно совпасть).
const albumSlug=s=>String(s).toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/gi,'-').replace(/^-|-$/g,'')||'album';
TR.forEach(t=>{
  if(!t.album)return;
  const key=String(t.album).trim();
  if(Object.hasOwn(ALBUMS,key)){t.album=key;return}                                   // это id
  const byTitle=Object.values(ALBUMS).find(a=>a.artist===t.a&&String(a.title).trim().toLowerCase()===key.toLowerCase());
  if(byTitle){t.album=byTitle.id;return}                                               // это название описанного альбома
  let id=albumSlug(key);
  if(Object.hasOwn(ALBUMS,id)&&ALBUMS[id].artist!==t.a)id+='-'+albumSlug(t.a);         // id занят чужим альбомом
  if(!Object.hasOwn(ALBUMS,id))ALBUMS[id]={id,title:key,artist:t.a,year:null,type:'Альбом',cover:'',description:'',tracks:[]};
  t.album=id;
});

// ----- помощники -----
const albumsOf=name=>Object.values(ALBUMS).filter(a=>a.artist===name).sort((a,b)=>(b.year||0)-(a.year||0));
// индексы треков альбома: сначала по списку tracks, затем те, у кого указан album
const albumTracks=al=>{
  const byList=(al.tracks||[]).map(x=>TR.findIndex(t=>t.a===al.artist&&(t.t===x||t.id===x))).filter(i=>i>=0);
  const byField=TR.map((_,i)=>i).filter(i=>TR[i].album===al.id&&!byList.includes(i));
  return [...byList,...byField];
};
// альбом, к которому относится трек (или null)
const albumOf=t=>{
  if(t.album&&ALBUMS[t.album])return ALBUMS[t.album];
  return Object.values(ALBUMS).find(al=>al.artist===t.a&&(al.tracks||[]).some(x=>x===t.t||x===t.id))||null;
};
const aHue=s=>[...String(s)].reduce((h,c)=>(h*31+c.charCodeAt(0))%360,7);
// обложка альбома: картинка поверх цветной заглушки (нет файла — остаётся заглушка)
const albumArt=al=>{const h=aHue(al.title);return `<div style="background:linear-gradient(135deg,hsl(${h} 32% 30%),hsl(${(h+30)%360} 28% 12%))"><span class="position-absolute top-50 start-50 translate-middle fs-1 text-white-50"><i class="bi bi-vinyl-fill"></i></span>${al.cover?`<img src="${al.cover}" alt="" class="position-absolute top-0 start-0 w-100 h-100 object-fit-cover" onerror="this.remove()">`:''}</div>`};
const albumCard=al=>`<div class="col-6 col-md-4"><a href="album.html?id=${encodeURIComponent(al.id)}" class="card album-card bg-body-tertiary h-100 overflow-hidden text-decoration-none text-body"><div class="ratio ratio-1x1">${albumArt(al)}</div><div class="card-body"><div class="fw-semibold text-truncate">${al.title}</div><div class="small text-body-secondary">${[al.year,al.type||'Альбом'].filter(Boolean).join(' · ')}</div></div></a></div>`;

// ----- вкладка «Альбомы» на странице исполнителя и в профиле -----
(function(){
  if(!document.getElementById('artist'))return;
  const A=isMe?PROFILE:ARTISTS[new URLSearchParams(location.search).get('id')||''];
  const pane=document.getElementById('tab-alb');
  if(!A||!pane)return;
  const list=albumsOf(A.name);
  pane.innerHTML=list.length
    ?`<div class="row g-3">${list.map(albumCard).join('')}</div>`
    :`<div class="text-center text-body-secondary py-5"><i class="bi bi-collection display-4"></i><p class="mt-3 mb-0">${isMe?'У вас':'У этого исполнителя'} пока нет альбомов</p></div>`;
  const tab=document.querySelector('[data-bs-target="#tab-alb"]');
  if(tab&&list.length)tab.innerHTML='Альбомы <span class="badge text-bg-secondary rounded-pill fw-normal">'+list.length+'</span>';
})();

// ----- ссылка на альбом в окне «Сейчас играет» -----
(function(){
  const npA=document.getElementById('npArtist');
  if(!npA)return;   // окно «Сейчас играет» не добавлено
  npA.insertAdjacentHTML('afterend','<div class="text-truncate small mt-1" id="npAlbum"></div>');
  const renderAlbum=()=>{
    const t=cur>=0?TR[cur]:null,al=t?albumOf(t):null,el=document.getElementById('npAlbum');
    el.innerHTML=al?`<i class="bi bi-collection me-1 text-body-secondary"></i><a href="album.html?id=${encodeURIComponent(al.id)}" class="album-link text-primary text-decoration-none">${al.title}</a>`:'';
    // у трека нет своей обложки — показываем обложку его альбома
    if(al&&al.cover&&!t.img){const bg=cov({...t,img:al.cover});document.getElementById('npCover').style.background=bg;document.getElementById('pcv').style.background=bg}
  };
  const baseSync=sync;
  sync=function(){baseSync();renderAlbum()};
  document.getElementById('npModal').addEventListener('show.bs.modal',renderAlbum);   // окно перерисовывается при открытии
  renderAlbum();
})();

// ----- страница альбома (album.html?id=...) -----
(function(){
  const am=document.getElementById('album');
  if(!am)return;
  const al=ALBUMS[new URLSearchParams(location.search).get('id')||''];
  if(!al){
    document.title='Альбом не найден — SoundWave';
    am.innerHTML=`<div class="container py-5 text-center"><i class="bi bi-collection display-3 text-body-secondary"></i><h1 class="h3 mt-3">Альбом не найден</h1><p class="text-body-secondary mb-4">Возможно, ссылка устарела.</p><a href="catalog.html" class="btn btn-primary px-4">Перейти в каталог</a></div>`;
    return;
  }
  document.title=al.title+' — SoundWave';
  const ix=albumTracks(al);view=ix;
  const aid=getArtistId(al.artist);
  const plr=(n,w)=>{const m=n%100,d=n%10;return n+' '+(m>10&&m<15?w[2]:d==1?w[0]:d>1&&d<5?w[1]:w[2])};
  const arow=(i,n)=>{const t=TR[i];return `<div class="trow d-flex align-items-center gap-3 p-2 rounded-3" data-i="${i}" role="button" tabindex="0"><span class="text-body-secondary text-center flex-shrink-0" style="width:1.5rem">${n}</span><div class="flex-shrink-0 rounded-2 border" style="width:48px;height:48px;background:${cov({...t,img:t.img||al.cover})}"><span class="rov d-flex align-items-center justify-content-center w-100 h-100 rounded-2 text-white"><i class="bi bi-play-fill fs-4"></i></span></div><div class="flex-grow-1 overflow-hidden"><div class="trt fw-semibold text-truncate">${t.t}</div><div class="small text-body-secondary text-truncate">${t.a}</div></div><span class="small text-body-secondary d-none d-sm-inline"><i class="bi bi-play-fill"></i> ${fmtN(t.p||0)}</span><button type="button" class="btn btn-link like like-txt fs-5 lh-1 flex-shrink-0" aria-label="В избранное"><i class="bi bi-heart"></i></button></div>`};
  am.innerHTML=`<section class="bg-body-tertiary border-bottom py-5"><div class="container"><div class="row align-items-center g-4 g-md-5"><div class="col-12 col-md-auto"><div class="ratio ratio-1x1 rounded-3 overflow-hidden shadow" style="width:220px;max-width:100%">${albumArt(al)}</div></div><div class="col-12 col-md"><div class="small text-uppercase text-body-secondary fw-semibold mb-1">${al.type||'Альбом'}</div><h1 class="display-5 fw-bold mb-2">${al.title}</h1><p class="fs-5 text-body-secondary mb-3">${aid?`<a href="artist.html?id=${encodeURIComponent(aid)}" class="link-body-emphasis link-underline-opacity-0 link-underline-opacity-100-hover">${al.artist}</a>`:al.artist}${al.year?' · '+al.year:''} · ${plr(ix.length,['трек','трека','треков'])}</p>${al.description?`<p class="mb-3">${al.description}</p>`:''}${ix.length?`<div class="d-flex flex-wrap gap-2"><button id="alPlay" type="button" class="btn btn-primary btn-lg px-4"><i class="bi bi-play-fill"></i> Слушать</button><button id="alShuf" type="button" class="btn btn-outline-secondary btn-lg px-4"><i class="bi bi-shuffle"></i> Перемешать</button></div>`:''}</div></div></div></section>
<section class="py-4"><div class="container">${ix.length?ix.map((i,n)=>arow(i,n+1)).join(''):'<p class="text-body-secondary py-4 mb-0">Треки этого альбома появятся здесь.</p>'}</div></section>`;
  if(ix.length){
    document.getElementById('alPlay').onclick=()=>{setShuf(false);const q=ix.filter(playable);if(ix.length)pick(q.length?q[0]:ix[0])};
    document.getElementById('alShuf').onclick=()=>{setShuf(true);const q=ix.filter(playable);if(q.length)pick(q[Math.random()*q.length|0]);else pick(ix[0])};
  }
  sync();
})();
