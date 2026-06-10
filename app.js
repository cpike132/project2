/* Core app behavior: navigation, slider, cards, auth, mini-game, forms, animations */
const pages = Array.from(document.querySelectorAll('.page'));
const navBtns = document.querySelectorAll('.nav-btn');
navBtns.forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.target)));
function navigate(id){
  pages.forEach(p=>p.classList.toggle('active', p.id===id));
  history.replaceState({page:id},'',`#${id}`);
}

/* Slider */
const slidesWrap = document.querySelector('.slides');
const slides = Array.from(document.querySelectorAll('.slide'));
const dots = document.getElementById('dots');
let curSlide = 0;
function renderDots(){
  dots.innerHTML='';
  slides.forEach((s,i)=>{
    const btn = document.createElement('button');
    btn.classList.toggle('active', i===0);
    btn.addEventListener('click', ()=>goSlide(i));
    dots.appendChild(btn);
  });
}
function goSlide(i){
  curSlide = (i+slides.length)%slides.length;
  slidesWrap.style.transform = `translateX(-${curSlide*100}%)`;
  Array.from(dots.children).forEach((d,idx)=>d.classList.toggle('active', idx===curSlide));
}
document.getElementById('prevSlide').addEventListener('click', ()=>goSlide(curSlide-1));
document.getElementById('nextSlide').addEventListener('click', ()=>goSlide(curSlide+1));
renderDots();
let auto = setInterval(()=>goSlide(curSlide+1), 6000);
document.getElementById('slider').addEventListener('mouseenter', ()=>clearInterval(auto));
document.getElementById('slider').addEventListener('mouseleave', ()=>auto = setInterval(()=>goSlide(curSlide+1),6000));

/* Demo data population */
const products = [
  {id:1,title:"Rust",score:8.0,price:"$39.99",img:"https://images.unsplash.com/photo-1603052875680-4d6d2b2c9d4a?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=8b1a9b1c2d3e4f5a6b7c8d9e0f1a2b3c",dev:"Facepunch Studios",desc:"Хардкорный выживаст в открытом мире — строй, сражайся и альянсируйся."},
  {id:2,title:"Counter-Strike 2 (CS2)",score:9.1,price:"$0.00",img:"https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d",dev:"Valve",desc:"Классический командный шутер с обновлённым движком и соревновательной сценой."},
  {id:3,title:"Elden Ring",score:9.5,price:"$59.99",img:"https://images.unsplash.com/photo-1612392061785-7b2b1a8b0a9c?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d",dev:"FromSoftware",desc:"Огромный фэнтези-мир с открытой структурой и глубоким боем."},
  {id:4,title:"The Witcher 3: Wild Hunt",score:9.4,price:"$29.99",img:"https://images.unsplash.com/photo-1505685296765-3a2736de412f?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e",dev:"CD Projekt RED",desc:"Эпическая RPG с глубоким сюжетом и запоминающимися персонажами."},
  {id:5,title:"Cyberpunk 2077",score:7.8,price:"$49.99",img:"https://images.unsplash.com/photo-1541534401786-208f3f11a12a?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f",dev:"CD Projekt RED",desc:"Неоновый открытый мир с историями и персонажами."},
  {id:6,title:"Apex Legends",score:8.3,price:"Free",img:"https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a",dev:"Respawn Entertainment",desc:"Боевый королевский шутер с уникальными персонажами и способностями."},
  {id:7,title:"Hades II",score:9.0,price:"$24.99",img:"https://images.unsplash.com/photo-1529245019870-59b2b6d7b5c1?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b",dev:"Supergiant Games",desc:"Продолжение высоко оценённого рогалика с новым мифологическим миром."},
  {id:8,title:"Stardew Valley",score:8.7,price:"$14.99",img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c",dev:"ConcernedApe",desc:"Уютный сим-ферма с глубокой системой взаимоотношений и ремесел."},
  // additional demo entries
  {id:9,title:"Hollow Knight: Silksong",score:9.0,price:"$24.99",img:"https://picsum.photos/seed/hollow/800/450",dev:"Team Cherry",desc:"Продолжение метроидвании с красивой пиксел-стилистикой и сложным платформером."},
  {id:10,title:"Sifu",score:8.4,price:"$29.99",img:"https://picsum.photos/seed/sifu/800/450",dev:"Sloclap",desc:"Боевая игра с уникальной механикой старения персонажа при гибели."},
  {id:11,title:"Baldur's Gate 3",score:9.6,price:"$59.99",img:"https://picsum.photos/seed/bg3/800/450",dev:"Larian Studios",desc:"Глубокая RPG с тактическими боями и огромным выбором решений в сюжете."},
  {id:12,title:"Sea of Thieves",score:7.9,price:"$39.99",img:"https://picsum.photos/seed/sea/800/450",dev:"Rare",desc:"Пиратский кооперативный мир с яркими морскими приключениями."},
  {id:13,title:"DOOM Eternal",score:9.1,price:"$49.99",img:"https://picsum.photos/seed/doom/800/450",dev:"id Software",desc:"Фрагментированный шутер с агрессивным геймплеем и скоростными боями."}
];

const cardsEl = document.getElementById('cards');
const releasesEl = document.getElementById('releasesGrid');
const reviewList = document.getElementById('reviewList');

function renderProducts(list=products){
  cardsEl.innerHTML='';
  list.forEach(p=>{
    const el = document.createElement('div');
    el.className='card';
    el.innerHTML = `
      <div style="background-image:url(${p.img});height:120px;border-radius:10px;background-size:cover"></div>
      <div><strong>${p.title}</strong></div>
      <div class="meta"><span>${p.dev}</span><span>Оценка: ${p.score}</span></div>
      <div style="display:flex;gap:8px;justify-content:space-between;align-items:center">
        <div style="font-weight:700">${p.price}</div>
        <div><button class="btn small buy" data-id="${p.id}">Купить</button>
        <button class="btn small more" data-id="${p.id}">Подробнее</button></div>
      </div>
    `;
    cardsEl.appendChild(el);
  });
}
renderProducts();

function renderReleases(){
  releasesEl.innerHTML='';
  products.forEach(p=>{
    const d = document.createElement('div');
    d.className='card';
    d.innerHTML = `<strong>${p.title}</strong><div class="meta">Релиз: <span>2026-0${p.id}-15</span></div>`;
    releasesEl.appendChild(d);
  });
}
renderReleases();

function renderReviews(){
  reviewList.innerHTML='';
  // larger sample of short previews and full texts
  const sample = [
    {who:'Артём',title:'Galactic Rift — 9.2',preview:'Атмосферный космический шутер, аккуратно сочетающий экшен и исследование...',full:'Galactic Rift — это долгожданный шутер с множеством механик: модульные корабли, динамические битвы и насыщенные побочные истории. В рецензии мы подробно рассмотрели баланс, прокачку и кооперативные режимы, а также возможные игровые ломки, которые нужно исправить.'},
    {who:'Мария',title:'Elden Ring — шедевр',preview:'Открытый мир, сложные бои и свободный подход к прохождению...',full:'Elden Ring остаётся образцом сочетания свободы и вызова. Каждая встреча с боссом — маленькое испытание, а мир наполнен скрытыми локациями. Мы подробно описали билдовые подходы, рекомендации по уровню и советы для новичков.'},
    {who:'Игорь',title:'CS2 — возвращение легенды',preview:'Обновлённый движок делает стрельбу ещё отзывчивее, а матчмейкинг...',full:'Counter-Strike 2 демонстрирует качественные улучшения: сетевой код стал лучше, а визуальные обновления — аккуратнее. В отдельном разделе мы обсуждаем карты, мету и что ожидать в соревновательной сцене.'},
    {who:'Ольга',title:'Stardew Valley — уют и глубина',preview:'Игра остаётся невероятно тёплой и содержательной, даже спустя годы...',full:'Stardew Valley предлагает миллионы способов провести сельскую жизнь: от фермерства до романов и ремесел. В полном обзоре мы разбираем оптимальные стратегии ранних этапов, как построить доход и какие перки важны.'},
    {who:'Дмитрий',title:'Hades II — динамика и стиль',preview:'Рогалик, который не даёт заскучать: новые архетипы и способности...',full:'Hades II сохраняет лучшую часть оригинала и добавляет более насыщенные биомы и более гибкие билд-системы. В обзоре — гайды по билдам и анализ новых механик.'},
    {who:'Екатерина',title:'Бета-обзор: новый инди-проект',preview:'Интересная идея, но ещё требуется доработка интерфейса...',full:'Инди-проект показывает многообещающие механики, особенно в механике построения баз. Мы отмечаем слабые места в UX и даём рекомендации разработчикам.'}
  ];
  sample.forEach((r, idx)=>{
    const el = document.createElement('div'); el.className='review';
    el.innerHTML = `<div><strong>${r.who} — ${r.title}</strong><div style="color:var(--muted)">${r.preview}</div></div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="btn read" data-idx="${idx}">Читать полностью</button>
        <button class="btn" disabled>Полезно</button>
      </div>`;
    reviewList.appendChild(el);
  });

  // attach click handlers for full read
  reviewList.querySelectorAll('.read').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const idx = +btn.dataset.idx;
      const r = sample[idx];
      openFullReview(r);
    });
  });
}
renderReviews();

// create and show full review modal
function openFullReview(review){
  // if already present remove
  const existing = document.querySelector('.full-review-modal');
  if(existing) existing.remove();
  const wrap = document.createElement('div');
  wrap.className = 'full-review-modal';
  const panel = document.createElement('div');
  panel.className = 'full-review-panel';
  panel.innerHTML = `<button class="close" aria-label="close">×</button>
    <h3>${review.title}</h3>
    <div style="color:var(--muted);margin-bottom:8px">Автор: ${review.who}</div>
    <div style="line-height:1.5">${review.full}</div>
    <div style="margin-top:12px;display:flex;gap:8px;justify-content:flex-end">
      <button class="btn" id="closeFull">Закрыть</button>
    </div>`;
  wrap.appendChild(panel);
  document.body.appendChild(wrap);
  panel.querySelector('.close').addEventListener('click', ()=>wrap.remove());
  panel.querySelector('#closeFull').addEventListener('click', ()=>wrap.remove());
}

/* Card actions */
cardsEl.addEventListener('click', e=>{
  if(e.target.matches('.more')){
    const id = +e.target.dataset.id;
    const p = products.find(x=>x.id===id);
    document.getElementById('detailTitle').textContent = p.title;
    document.getElementById('detailDesc').textContent = p.desc;
    document.getElementById('detailDev').textContent = p.dev;
    document.getElementById('detailDate').textContent = `2026-0${p.id}-15`;
    navigate('contacts');
  }
  if(e.target.matches('.buy')){
    const id = +e.target.dataset.id;
    animateButton(e.target);
    alert('Покупка в демо отключена — это макет.');
  }
});

/* Search + sort */
document.getElementById('search').addEventListener('input', (e)=>{
  const q = e.target.value.toLowerCase();
  renderProducts(products.filter(p=>p.title.toLowerCase().includes(q) || p.dev.toLowerCase().includes(q)));
});
document.getElementById('sort').addEventListener('change',(e)=>{
  const v = e.target.value;
  const clone = [...products];
  if(v==='top') clone.sort((a,b)=>b.score-a.score);
  else clone.sort((a,b)=>b.id-b.id);
  renderProducts(clone);
});

/* Auth modal */
const authModal = document.getElementById('authModal');
const loginBtn = document.getElementById('loginBtn');
const closeAuth = document.getElementById('closeAuth');
loginBtn.addEventListener('click', ()=>openAuth());
closeAuth.addEventListener('click', ()=>closeAuthModal());
function openAuth(){ authModal.classList.remove('hidden'); authModal.setAttribute('aria-hidden','false'); }
function closeAuthModal(){ authModal.classList.add('hidden'); authModal.setAttribute('aria-hidden','true'); }

/* Tabs inside modal */
document.querySelectorAll('.auth-tabs .tab').forEach(t=>{
  t.addEventListener('click', ()=>{
    document.querySelectorAll('.auth-tabs .tab').forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
    document.getElementById('extraReg').classList.toggle('hidden', t.dataset.mode!=='register');
  });
});
document.getElementById('authForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const form = e.currentTarget;
  const username = (form.username && form.username.value && form.username.value.trim()) || 'user';
  // persist logged user
  loggedUser = username;
  localStorage.setItem('loggedUser', loggedUser);
  animateModalSuccess();
  closeAuthModal();
  // automatically give welcome bonus if not given yet
  if(!isBonusClaimed(loggedUser)){
    const current = +bonusBalanceEl.textContent;
    const welcome = 10;
    bonusBalanceEl.textContent = current + welcome;
    setBonusClaimed(loggedUser);
    flash(bonusBalanceEl, `+${welcome}`);
  }
  updateBonusUI();
});

/* Contact form */
document.getElementById('contactForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  animateButton(e.submitter);
  alert('Спасибо! Ваше сообщение отправлено (демо).');
});

/* Simple animation helpers */
function animateButton(btn){
  if(!btn) return;
  btn.animate([{transform:'scale(1)'},{transform:'scale(.95)'},{transform:'scale(1)'}],{duration:250,easing:'ease-out'});
}
function animateModalSuccess(){
  const panel = document.querySelector('.modal-panel');
  panel.animate([{transform:'scale(.98)',opacity:.6},{transform:'scale(1.02)',opacity:1},{transform:'scale(1)',opacity:1}],{duration:450,easing:'cubic-bezier(.2,.9,.2,1)'});
}

/* Mini-game: simple clicker gives bonuses with per-user one-time login bonus */
let score = 0;
const scoreEl = document.getElementById('score');
const bonusBalanceEl = document.getElementById('bonusBalance');
const clickerBtn = document.getElementById('clickerBtn');
const playMini = document.getElementById('playMini');
const claimBtn = document.getElementById('claimBtn');
const resetGame = document.getElementById('resetGame');
const miniGame = document.getElementById('miniGame');
const guestBtn = document.getElementById('guestBtn');

// simple user state persisted in localStorage
let loggedUser = localStorage.getItem('loggedUser') || null;
function userKey(name){ return `gp_user_${name}_bonusClaimed`; }
function isBonusClaimed(name){ return !!localStorage.getItem(userKey(name)); }
function setBonusClaimed(name){ localStorage.setItem(userKey(name),'1'); }

// update UI based on current logged user
function updateBonusUI(){
  if(loggedUser){
    claimBtn.disabled = isBonusClaimed(loggedUser);
    claimBtn.title = claimBtn.disabled ? 'Бонус уже получен' : 'Получить бонус за вход';
  } else {
    claimBtn.disabled = false;
    claimBtn.title = 'Требуется вход';
  }
}
updateBonusUI();

playMini.addEventListener('click', ()=>{ miniGame.scrollIntoView({behavior:'smooth'}); animateButton(playMini); });
clickerBtn.addEventListener('click', ()=>{
  score++;
  scoreEl.textContent = score;
  if(score%5===0){
    // reward small bonus
    const b = 5;
    const current = +bonusBalanceEl.textContent;
    bonusBalanceEl.textContent = (current + b);
    flash(bonusBalanceEl, `+${b}`);
  }
});
resetGame.addEventListener('click', ()=>{ score=0; scoreEl.textContent=0; animateButton(resetGame); });

// claimBtn now requires login and grants the "welcome" bonus only once per user
claimBtn.addEventListener('click', ()=>{
  if(!loggedUser){
    animateButton(claimBtn);
    openAuth();
    // focus username in modal for quick login
    const u = document.querySelector('#authForm [name="username"]');
    if(u) u.focus();
    return;
  }
  if(isBonusClaimed(loggedUser)){
    animateButton(claimBtn);
    alert('Бонус за вход уже был получен ранее.');
    updateBonusUI();
    return;
  }
  const current = +bonusBalanceEl.textContent;
  const bonus = 10;
  bonusBalanceEl.textContent = current + bonus;
  setBonusClaimed(loggedUser);
  flash(bonusBalanceEl, `+${bonus}`);
  updateBonusUI();
});

// guest sign-in intentionally does not count for welcome bonus
guestBtn && guestBtn.addEventListener('click', ()=>{
  loggedUser = 'guest';
  localStorage.setItem('loggedUser', loggedUser);
  closeAuthModal();
  alert('Вы вошли как гость — приветственный бонус недоступен.');
  updateBonusUI();
});

/* Simple flash animation */
function flash(el, text){
  const t = document.createElement('div');
  t.textContent = text;
  t.style.position='absolute';
  t.style.padding='6px 10px';
  t.style.background='linear-gradient(90deg,var(--accent),#ff9a3d)';
  t.style.color='#111';
  t.style.borderRadius='8px';
  t.style.top = (el.getBoundingClientRect().top - 30) + 'px';
  t.style.left = (el.getBoundingClientRect().left) + 'px';
  t.style.zIndex=200;
  document.body.appendChild(t);
  t.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-12px)'}],{duration:900}).onfinish=()=>t.remove();
}

/* Hidden transitions: intercept internal links (no full reload) */
window.addEventListener('popstate', (ev)=>{
  const page = (ev.state && ev.state.page) || 'home';
  navigate(page);
});

/* Small interactive touches */
document.querySelectorAll('.btn').forEach(b=>{
  b.addEventListener('mouseenter', ()=>b.animate([{transform:'translateY(0)'},{transform:'translateY(-4px)'}],{duration:200,fill:'forwards'}));
  b.addEventListener('mouseleave', ()=>b.animate([{transform:'translateY(-4px)'},{transform:'translateY(0)'}],{duration:200,fill:'forwards'}));
});

/* Fill initial hash */
if(location.hash) navigate(location.hash.replace('#',''));
else navigate('home');

/* Accessibility: close modals on ESC */
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeAuthModal(); });

/* Small demo: auto-populate a testimonial form area as "наполнение" */
(function seedContent(){
  // add a few demo cards already present in products
})(); 