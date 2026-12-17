const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const root=document.body.dataset.root,page=document.body.dataset.page,app=$('#app');
const esc=t=>String(t).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
const SEC=[['brand','Бренд'],['logo','Логотип'],['typography','Типографика'],['colors','Цветовая палитра'],['graphics','Графика и иконки'],['applications','Применение'],['constructor','Конструктор'],['final-brandbook','Итоговый брендбук']];
const href=i=>root+'pages/'+SEC[i][0]+'.html';
const LOGO_COLOR=()=>S.logoColor||'white';
const lg=(t='h',color=LOGO_COLOR())=>{
 const c=['white','navy','turquoise','lavender'].includes(color)?color:'white';
 if(t==='v') return `<img class="brand-logo logo-v" src="${root}assets/logo/logo-vertical-${c}.svg" alt="SONORA — вертикальный логотип" role="img">`;
 const file=t==='m'?`logo-${c}.svg`:`logo_name-${c}.svg`;
 return `<img class="brand-logo logo-${t}" src="${root}assets/logo/${file}" alt="SONORA" role="img">`;
};
const brandName=()=>{
 const variant=S.logoVariant||'h';
 const width=(variant==='v'?38:variant==='m'?22:55)*(S.logoSize||100)/100;

 if(variant==='m'){
  return `<div class="mock-logo align-${S.logoAlign||'center'}"><img class="brand-logo logo-m" src="${root}assets/logo/logo-${LOGO_COLOR()}.svg" alt="${esc(S.name)}" style="width:${width}%"></div>`;
 }

 return `<div class="mock-logo logo-combination align-${S.logoAlign||'center'} ${variant==='v'?'logo-vertical':''}" style="--logo-width:${width}%">
  <img class="brand-symbol" src="${root}assets/logo/logo-${LOGO_COLOR()}.svg" alt="">
  <span class="brand-name" style="font-size:${Math.max(12,Math.min(42,(S.brandNameSize||100)*0.24))}px">${esc(S.name)}</span>
 </div>`;
};
const theme=()=>{const p=PAL[S.palette];return `--c0:${p[1]};--c1:${p[2]};--c2:${p[3]};--c3:${p[4]};--f:${S.font};--k:${S.size/100};--w:${S.weight}`};
const mock=(kind,v,label='')=>`<div class="mock ${kind} v-${v}" style="${theme()}"><i class="rings"></i>${brandName()}<h3>${esc(S.slogan)}</h3><p>${label||'Инструменты и оборудование'}</p></div>`;
const poster=()=>mock('poster',S.poster,'Гитары, клавиши, барабаны и всё для домашней студии');
const card=()=>mock('social',S.card,'Приходи и попробуй звук вживую');
const seg=(k,opts)=>`<div class="seg">${opts.map(([v,n])=>`<button data-set="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${n}</button>`).join('')}</div>`;
const AB=[['a','Композиция A'],['b','Композиция B']];
const keys=()=>`<div class="keys">${Object.entries(PAL).map(([id,p],i)=>`<div class="key-wrap"><button data-set="palette" data-v="${id}" aria-pressed="${S.palette===id}" style="--a:${p[2]};--b:${p[3]}"><span>${p[0]}</span></button>${[0,1,3].includes(i)?'<span class="black-key" aria-hidden="true"></span>':''}</div>`).join('')}</div>`;
const sw=id=>`<div class="sw">${PAL[id].slice(1).map((h,i)=>`<button data-copy="${h}" style="background:${h};color:${i==3?'#111':'#fff'}"><small>${['Основной','Дополнительный','Акцент','Светлый'][i]}</small>${h}</button>`).join('')}</div>`;
const block=(t,h)=>`<section class="rv"><h2>${t}</h2>${h}</section>`;
const list=a=>`<div class="grid audience-grid">${a.map(([t,d])=>`<article class="tile"><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>`;

function initScrollReveal(){
 const items=$$('.hero, #toc h2, .rv');
 const io=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.add('in');
    io.unobserve(entry.target);
   }
  });
 },{
  threshold:0.08,
  rootMargin:'0px 0px -55px 0px'
 });

 items.forEach((el,index)=>{
  el.classList.add('scroll-reveal');
  el.style.setProperty('--reveal-delay',`${(index%6)*110}ms`);
  io.observe(el);
 });
}

const ICONS = {
  'Гитары': 'guitar-electric',
  'Барабаны': 'drum',
  'Клавиши': 'piano',
  'Наушники': 'headphones',
  'Микрофоны': 'mic',
  'Колонки': 'speaker',
  'Медиаторы': 'triangle',
  'Педали эффектов': 'audio-waveform',
  'Микшер': 'sliders-horizontal',
  'Эквалайзер': 'audio-lines',
  'Звук': 'activity',
  'Струны': 'cable'
};

const svg=c=>`<svg viewBox="0 0 200 100" class="art" aria-hidden="true">${c}</svg>`;
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');

const tools=()=>`<b>Вариант логотипа</b>
<div class="seg logo-variants" aria-label="Вариант логотипа">
${[['h','Горизонтальный'],['v','Вертикальный'],['m','Знак']].map(([v,n])=>`<button type="button" data-logo="${v}" aria-pressed="${(S.logoVariant||'h')===v}">${n}</button>`).join('')}
</div>
<b>Расположение логотипа</b>
<div class="seg logo-align">
${[['left','Слева'],['center','Центр'],['right','Справа']].map(([v,n])=>`<button type="button" data-logo-align="${v}" aria-pressed="${(S.logoAlign||'center')===v}">${n}</button>`).join('')}
</div>
<label>Размер логотипа
<input type="range" min="50" max="150" step="5" data-in="logoSize" value="${S.logoSize||100}">
<output class="logo-size-value">${S.logoSize||100}%</output>
</label>
<label>Размер названия
<input type="range" min="50" max="180" step="5" data-in="brandNameSize" value="${S.brandNameSize||100}">
<output class="brand-name-size-value">${S.brandNameSize||100}%</output>
</label>
<label>
  Название бренда
  <input
    data-in="name"
    id="brand-name-input"
    maxlength="40"
    value="${esc(S.name)}"
    required
    aria-describedby="name-error"
  >
  <small class="field-error" id="name-error" role="alert"></small>
</label>

<label>
  Слоган
  <input
    data-in="slogan"
    id="brand-slogan-input"
    maxlength="70"
    value="${esc(S.slogan)}"
    required
    aria-describedby="slogan-error"
  >
  <small class="field-error" id="slogan-error" role="alert"></small>
</label>

<p class="storage-notice">
  <span class="storage-info">
    Настройки сохраняются только в этом браузере и не передаются по ссылке другим пользователям.
  </span>
  <span class="storage-error" role="status" aria-live="polite">${STORAGE_AVAILABLE ? '' : 'Не удалось получить доступ к хранилищу. Сайт продолжит работу без сохранения настроек.'}</span>
</p>
<label>Шрифт заголовков
<select data-in="font">${['Unbounded','Manrope'].map(f=>`<option ${S.font===f?'selected':''}>${f}</option>`).join('')}</select>
</label>
<label>Размер текста
<input type="range" min="70" max="130" data-in="size" value="${S.size}">
</label>
<label>Насыщенность
<input type="range" min="300" max="800" step="100" data-in="weight" value="${S.weight}">
</label>`;

const rules='<ul><li>Вокруг логотипа оставляйте поле не меньше половины высоты знака.</li><li>Минимальная ширина: горизонтальный логотип 120 px (30 мм), знак 24 px (8 мм).</li><li>Не растягивайте, не поворачивайте и не перекрашивайте логотип в несколько цветов.</li><li>Unbounded — для заголовков, Manrope — для текста.</li></ul>';

const R={
brand:()=>`<p class="lead">${esc(S.name)} объединяет тех, кто создаёт музыку, учится играть, выступает и записывается.</p>`+
block('Основа бренда',`<div class="grid base-grid">
  <article class="tile">
    <h3>Миссия</h3>
    <p>Сделать первый и каждый следующий шаг в музыке доступным.</p>
  </article>
  <article class="tile">
    <h3>Позиционирование</h3>
    <p>Не склад инструментов, а место, где находят своё звучание: пробуют, спрашивают, играют.</p>
  </article>
  <article class="tile">
    <h3>Ценности</h3>
    <p>Творчество, честный совет, доступность, профессионализм, сообщество.</p>
  </article>
  <article class="tile">
    <h3>Характер</h3>
    <p>${esc(S.character)}</p>
  </article>
  <article class="tile">
    <h3>Цель</h3>
    <p>${esc(S.goal)}</p>
  </article>
  <article class="tile">
    <h3>Тон общения</h3>
    <p>На «ты», по делу и без снобизма. «Попробуй, мы настроим», а не «приобретите товар».</p>
  </article>
  <article class="tile slogan-tile">
   <h3>Слоган</h3>
   <p>${esc(S.slogan)}</p>
 </article>
</div>`)+
block('Целевая аудитория',`<p class="lead">${esc(S.audience)}</p>`+
  list([
    ['Начинают','Первый инструмент и понятный совет.'],
    ['Играют и поют','Гитаристы, басисты, вокалисты, барабанщики, клавишники.'],
    ['Записывают','Диджеи, битмейкеры, домашние студии.'],
    ['Выступают','Профессиональные исполнители.']
  ]))+
block('Чем мы отличаемся',`<table>
  <tr><th>Обычный магазин</th><th>${esc(S.name)}</th></tr>
  <tr><td>Товар за стеклом</td><td>Инструмент можно взять и сыграть</td></tr>
  <tr><td>Разговор о цене</td><td>Разговор о твоей музыке</td></tr>
  <tr><td>Покупка как финал</td><td>Покупка как начало: настройка, советы, встречи</td></tr>
</table>`),

logo:()=>block('Версии логотипа',`<p class="lead">Оригинальный знак SONORA и фирменное написание. Выбирай компоновку, цвет и фон — предпросмотр обновляется сразу.</p><div class="seg" aria-label="Компоновка логотипа">${[['h','Горизонтальная'],['v','Вертикальная'],['m','Только знак']].map(([v,n])=>`<button data-logo="${v}" aria-pressed="${(S.logoVariant||'h')===v}">${n}</button>`).join('')}</div><div class="seg" aria-label="Цвет логотипа">${[['white','Светлый'],['navy','Тёмный'],['turquoise','Бирюзовый'],['lavender','Лавандовый']].map(([v,n])=>`<button data-logo-color="${v}" aria-pressed="${LOGO_COLOR()===v}">${n}</button>`).join('')}</div><div class="seg" aria-label="Фон логотипа">${[['#0B1F2B','Тёмный фон'],['#E6E9F2','Светлый фон'],['#14A3A3','Бирюзовый фон'],['#8C7BF6','Лавандовый фон']].map(([b,n])=>`<button data-bg="${b}">${n}</button>`).join('')}</div><div class="stage logo-stage" id="stage" style="background:#0B1F2B;color:#E6E9F2">${lg(S.logoVariant||'h')}</div><p class="caption">Используются предоставленные SVG. Исходные пропорции знака и логотипа сохранены.</p>`)+
block('Охранное поле и построение',`<div class="stage grid-bg"><div class="safe">${lg('h')}</div></div><p>Пунктир — охранное поле: половина высоты знака с каждой стороны. Пропорции горизонтальной версии 591 : 92, знака 180 : 64.</p>`)+
block('Минимальный размер',`<div class="grid logo-size-grid"><figure class="tile"><div class="stage size-stage">${lg('v')}</div><figcaption><b>Вертикальный логотип</b><br>Минимальная ширина — 80 px</figcaption></figure><figure class="tile"><div class="stage size-stage">${lg('h')}</div><figcaption><b>Горизонтальный логотип</b><br>Минимальная ширина — 120 px</figcaption></figure><figure class="tile"><div class="stage size-stage">${lg('m')}</div><figcaption><b>Только знак</b><br>Минимальная ширина — 24 px</figcaption></figure></div>`)+
block('Так нельзя',`<div class="grid">${[['transform:scaleY(2)','Растягивать'],['transform:rotate(-18deg)','Поворачивать'],['background:linear-gradient(90deg,red,yellow,lime)','Раскрашивать градиентом'],['opacity:.15','Терять контраст']].map(([s,n])=>`<figure class="tile bad"><span class="lg lg-h" style="${s}"></span><figcaption>✕ ${n}</figcaption></figure>`).join('')}</div>`),

typography:()=>block('Два шрифта',['Unbounded','Manrope'].map(f=>`<div class="tile spec" style="font-family:${f}"><h3 style="font-family:${f}">${f}</h3><p>АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ<br>абвгдеёжзийклмнопрстуфхцчшщъыьэюя<br>ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>0123456789</p></div>`).join(''))+
block('Иерархия',`<p style="font:700 clamp(32px,7vw,64px)/1.15 Unbounded">Заголовок H1</p><p style="font:600 36px Unbounded">Заголовок H2</p><p style="font:600 24px Manrope">Заголовок H3</p><p>Основной текст — Manrope 16 / 26.</p><p><small>Подпись — Manrope 13 / 18.</small></p>`)+
block('Тестер',`<div class="panel"><label>Текст<input id="tt" value="${esc(S.slogan)}"></label><label>Шрифт<select id="tf"><option>Unbounded</option><option>Manrope</option></select></label><label>Размер<input id="ts" type="range" min="14" max="90" value="40"></label><label>Насыщенность<input id="tw" type="range" min="300" max="800" step="100" value="600"></label></div><output class="tile" id="to"></output>`),

colors:()=>block('Клавиши палитр',keys()+`<p>Нажми на клавишу, чтобы сменить тему макетов. Нажми на образец, чтобы скопировать HEX.</p>`+sw(S.palette))+
block('Фон, текст и кнопки',`<div class="pair">${poster()}<div class="demo" style="${theme()}"><h3>${esc(S.slogan)}</h3><p>Светлый текст на основном фоне.</p><span>Акцентная кнопка</span><em>Дополнительная</em></div></div>`)+
block('Все палитры',Object.keys(PAL).map(id=>`<h3>${PAL[id][0]}</h3>`+sw(id)).join('')),

graphics:()=>block('Графика',`<div class="grid">${[['Звуковые волны',rep(6,i=>`<path d="M0 ${30+i*8}q25 -30 50 0t50 0 50 0 50 0"/>`)],['Эквалайзер',rep(24,i=>`<path class="eq" style="animation-delay:-${i*.17}s" d="M${8+i*8} 15v70"/>`)],['Ноты',rep(5,i=>`<text x="${15+i*38}" y="${40+(i%2)*35}">${'♪♫♩♬♪'[i]}</text>`)],['Гитарные струны',rep(6,i=>`<path style="stroke-width:${1+i*.4}" d="M0 ${15+i*14}H200"/>`)],['Ритмические линии',rep(30,i=>`<path d="M${5+i*6.5} ${i%4?38:20}V${i%4?62:80}"/>`)],['Геометрический паттерн',rep(18,i=>`<circle cx="${20+i%6*32}" cy="${18+(i/6|0)*32}" r="${5+i%3*4}"/>`)],['Форма звука',rep(8,i=>`<circle cx="100" cy="100" r="${12+i*12}"/>`)]].map(([n,c])=>`<figure class="tile">${svg(c)}<figcaption>${n}</figcaption></figure>`).join('')}</div>`)+
block('Иконки: линия 1,5 px, скруглённые концы',`<div class="grid icons icon-grid">${Object.entries(ICONS).map(([n,icon])=>`<figure class="tile"><i data-lucide="${icon}" aria-hidden="true"></i><figcaption>${n}</figcaption></figure>`).join('')}</div>`),

applications:()=>block('Рекламный постер',seg('poster',AB)+poster())+block('Карточка для соцсетей',seg('card',AB)+card())+
block('Носители',`<div class="grid">${[['sign','Вывеска'],['box','Упаковка'],['bag','Фирменный пакет'],['badge','Бейдж сотрудника'],['biz','Визитка'],['sticker','Наклейки'],['pickm','Медиаторы'],['banner','Баннер'],['web','Сайт магазина']].map(([k,n])=>`<figure>${mock('item '+k,'a',k==='badge'?'Алекс, консультант':k==='biz'?'hello@sonora.example':'')}<figcaption>${n}</figcaption></figure>`).join('')}</div>`),

constructor:()=>`<div class="build"><div class="panel">${tools()}${keys()}<b>Постер</b>${seg('poster',AB)}<b>Карточка</b>${seg('card',AB)}<button class="btn" data-reset>Сбросить настройки</button></div><div id="live">${poster()}${card()}</div></div>`,

'final-brandbook':()=>`<button class="btn noprint" onclick="print()">Сохранить брендбук в PDF</button>`+block(esc(S.name),`<p class="lead">${esc(S.slogan)}</p><p>Магазин музыкальных инструментов и оборудования для тех, кто учится, играет, выступает и записывается. Аудитория 16–35 лет.</p>`)+block('Логотип',`<div class="stage brandbook-logo-row"><div class="logo-sample logo-sample-horizontal">${lg('h')}<small>Горизонтальный</small></div><div class="logo-sample logo-sample-vertical">${lg('v')}<small>Вертикальный</small></div><div class="logo-sample logo-sample-symbol">${lg('m')}<small>Знак</small></div></div>`)+block('Палитра '+PAL[S.palette][0],sw(S.palette))+block('Шрифты',`<p>Заголовки макетов: ${esc(S.font)}, насыщенность ${S.weight}, масштаб ${S.size}%. Основной текст: Manrope.</p>`)+block('Правила',rules)+block('Постер, композиция '+S.poster.toUpperCase(),poster())+block('Карточка, композиция '+S.card.toUpperCase(),card())
};

const PICK_COLORS=['#8C7BF6','#14A3A3','#E6E9F2','#A99BEF','#65BDB7','#C8D2E8','#14A3A3','#8C7BF6'];

const PICK_ICONS = [
  'audio-waveform',
  'pen-tool',
  'type',
  'palette',
  'image',
  'layers',
  'sliders-horizontal',
  'book-open'
];

const shuffledPickColors=[...PICK_COLORS];

for(let i=shuffledPickColors.length-1;i>0;i--){
 const j=Math.floor(Math.random()*(i+1));
 [shuffledPickColors[i],shuffledPickColors[j]]=[shuffledPickColors[j],shuffledPickColors[i]];
}

const picks=`<nav class="picks" aria-label="Содержание">${SEC.map(([,n],i)=>{
 const color=shuffledPickColors[i];
 const hover=color==='#14A3A3'?'#8C7BF6':'#14A3A3';
 return `<a class="pick" href="${href(i)}" style="--pick-color:${color};--pick-hover:${hover}" aria-label="${esc(n)}, раздел ${i+1}">
 <svg class="pick-shape" viewBox="0 0 216 260" aria-hidden="true">
 <path d="M108 0C140 0 165 12 185 24c20 14 31 32 31 52 0 10-2 18-6 27-24 58-52 98-99 155q-3 3-6 0C58 201 30 161 6 103 2 94 0 86 0 76c0-20 11-38 31-52C51 12 76 0 108 0z"/>
 </svg>
 <span class="pick-content">
<i data-lucide="${PICK_ICONS[i]}" class="pick-icon"></i>
<strong>${esc(n)}</strong>
 </span>
 <small class="pick-number">${String(i+1).padStart(2,'0')}</small>
 </a>`;
}).join('')}</nav>`;

let stringAudio=null,soundEnabled=false;

function initStrings(){
 const svg=$('.strings'),toggle=$('.sound-toggle');
 if(!svg||!toggle)return;
 const paths=$$('path[data-string]',svg);
 let lastPluck=0;
 const audioReady=()=>{
  if(!stringAudio){
   const AC=window.AudioContext||window.webkitAudioContext;
   if(AC)stringAudio=new AC();
  }
  if(stringAudio?.state==='suspended')stringAudio.resume();
 };
 const playTone=index=>{
  if(!soundEnabled||!stringAudio)return;
  const now=stringAudio.currentTime,osc=stringAudio.createOscillator(),gain=stringAudio.createGain();
  const notes=[196,220,246.94,293.66,329.63,392];
  osc.type='triangle';
  osc.frequency.setValueAtTime(notes[index]||246.94,now);
  gain.gain.setValueAtTime(.0001,now);
  gain.gain.exponentialRampToValueAtTime(.12,now+.008);
  gain.gain.exponentialRampToValueAtTime(.0001,now+.75);
  osc.connect(gain);
  gain.connect(stringAudio.destination);
  osc.start(now);
  osc.stop(now+.78);
 };
 const pluck=(path,index)=>{
  path.classList.remove('plucked');
  void path.getBoundingClientRect().width;
  path.classList.add('plucked');
  window.setTimeout(()=>path.classList.remove('plucked'),520);
  playTone(index);
 };
 toggle.addEventListener('click',()=>{
  soundEnabled=!soundEnabled;
  toggle.setAttribute('aria-pressed',String(soundEnabled));
  toggle.textContent=soundEnabled?'♫ Звук: вкл.':'♫ Звук: выкл.';
  if(soundEnabled)audioReady();
 });
 svg.addEventListener('pointermove',e=>{
  const rect=svg.getBoundingClientRect(),y=(e.clientY-rect.top)/rect.height;
  if(y<0||y>1)return;
  const index=Math.max(0,Math.min(5,Math.round(y*5)));
  const target=paths[index],now=performance.now();
  if(now-lastPluck<110)return;
  const localY=(index+.5)/6;
  if(Math.abs(y-localY)<.075){
   lastPluck=now;
   pluck(target,index);
  }
 });
 paths.forEach((path,index)=>path.addEventListener('click',()=>{
  if(soundEnabled)audioReady();
  pluck(path,index);
 }));
}

function render(){
 if(page==='home'){
  app.innerHTML=`<header class="hero">
  <div class="strings-wrap">
  <svg class="strings" viewBox="0 0 1200 170" preserveAspectRatio="none" aria-label="Интерактивные струны">
  <path data-string="0" d="M0 25 Q600 25 1200 25"/>
  <path data-string="1" d="M0 49 Q600 49 1200 49"/>
  <path data-string="2" d="M0 73 Q600 73 1200 73"/>
  <path data-string="3" d="M0 97 Q600 97 1200 97"/>
  <path data-string="4" d="M0 121 Q600 121 1200 121"/>
  <path data-string="5" d="M0 145 Q600 145 1200 145"/>
  </svg>
  <button class="sound-toggle" type="button" aria-pressed="false">♫ Звук: выкл.</button>
  </div>
  ${lg('h')}
  <h1 class="sr">SONORA</h1>
  <p>Магазин музыкальных инструментов и оборудования</p>
  <p class="slogan">Музыка начинается с тебя</p>
  <a class="btn hero-cta" href="#toc">К содержанию</a>
  </header>
  <section id="toc">
  <h2>Содержание</h2>
  ${picks}
  </section>`;
  if (window.lucide) {
  lucide.createIcons();
}
  initStrings();
  initScrollReveal();
  return;
 }
 const i=SEC.findIndex(s=>s[0]===page);
 app.innerHTML=`<nav class="top">
 <a href="${root}index.html#toc">
   <span class="arrow-icon" aria-hidden="true"></span>
   Содержание
 </a>
 <a class="top-mark" href="${root}index.html">${lg('m')}</a>
 </nav>
 <h1>${SEC[i][1]}</h1>
 ${R[page]()}
 <nav class="pager">
  <a href="${href((i+7)%8)}">
   <span class="arrow-icon" aria-hidden="true"></span>
   ${SEC[(i+7)%8][1]}
  </a>
  <a href="${root}index.html#toc">Содержание</a>
  <a href="${href((i+1)%8)}">
   ${SEC[(i+1)%8][1]}
   <span class="arrow-icon arrow-right" aria-hidden="true"></span>
  </a>
  </nav>`;
  if (window.lucide) lucide.createIcons();
  initScrollReveal();
 if($('#to'))test();
}

function test(){
 const o=$('#to');
 o.textContent=$('#tt').value;
 o.style.cssText=`font-family:${$('#tf').value};font-size:${$('#ts').value}px;font-weight:${$('#tw').value}`;
}

function validateBrandFields(){
  const fields = [
    { id: '#brand-name-input', error: '#name-error', label: 'Название бренда' },
    { id: '#brand-slogan-input', error: '#slogan-error', label: 'Слоган' }
  ];

  let valid = true;

  fields.forEach(field => {
    const input = $(field.id);
    const error = $(field.error);

    if (!input || !error) return;

    const empty = !input.value.trim();

    input.setAttribute('aria-invalid', String(empty));
    error.textContent = empty
      ? `Заполните поле «${field.label}».`
      : '';

    if (empty) valid = false;
  });

  return valid;
}

function redraw(){
 const y=scrollY;
 render();
 $$('.rv').forEach(e=>e.classList.add('in'));
 scrollTo({top:y,behavior:'instant'});
}

addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 const d=b.dataset;
 if(d.set){
  S[d.set]=d.v;
  save();
  redraw();
  $(`[data-set="${d.set}"][data-v="${d.v}"]`).focus({preventScroll:true});
 }
 if('reset' in d){
  S={...DEF};
  save();
  redraw();
 }
 if(d.copy){
  const done=t=>{
   const n=document.createElement('div');
   n.className='toast';
   n.role='status';
   n.textContent=t;
   document.body.append(n);
   setTimeout(()=>n.remove(),1600);
  };
  navigator.clipboard
   ?navigator.clipboard.writeText(d.copy).then(()=>done('Скопировано '+d.copy),()=>done('Не удалось скопировать '+d.copy))
   :done('Скопируйте вручную: '+d.copy);
 }
 if(d.logo){
   S.logoVariant=d.logo;
   save();
 
   const stage=$('#stage');
   if(stage)stage.innerHTML=lg(d.logo);
 
   $$('[data-logo]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.logo===d.logo)));
 
   const live=$('#live');
   if(live)live.innerHTML=poster()+card();
 }
   if(d.logoAlign){
    S.logoAlign=d.logoAlign;
    save();

    $$('[data-logo-align]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.logoAlign===d.logoAlign)));

    const live=$('#live');
    if(live)live.innerHTML=poster()+card();
  }
 if(d.logoColor){
  S.logoColor=d.logoColor;
  save();
  const stage=$('#stage');
  if(stage)stage.innerHTML=lg(S.logoVariant||'h');
  $$('[data-logo-color]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.logoColor===d.logoColor)));
 }
 if(d.bg){
  const stage=$('#stage');
  if(stage){
   stage.style.background=d.bg;
   stage.style.color=['#E6E9F2','#8C7BF6'].includes(d.bg)?'#0B1F2B':'#E6E9F2';
  }
  $$('[data-bg]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.bg===d.bg)));
 }
});

addEventListener('input',e=>{
  const k=e.target.dataset.in;

  if(k){
    if(['name','slogan'].includes(k)){
      validateBrandFields();

      if(!e.target.value.trim()) return;

      S[k]=e.target.value.trim();
    }else{
   S[k]=['size','weight','logoSize','brandNameSize'].includes(k)?+e.target.value:e.target.value;
    }

    save();

    const live=$('#live');
    if(live) live.innerHTML=poster()+card();

    const sizeOutput=$('.logo-size-value');
    if(sizeOutput && k==='logoSize'){
      sizeOutput.textContent=S.logoSize+'%';
    }
    
    const nameSizeOutput=$('.brand-name-size-value');
    if(nameSizeOutput && k==='brandNameSize'){
      nameSizeOutput.textContent=S.brandNameSize+'%';
    }
    

    const storageError=$('.storage-error');
    if(storageError){
      storageError.textContent=STORAGE_AVAILABLE
        ? ''
        : 'Не удалось сохранить настройки. Сайт продолжает работать, но изменения не сохранятся после закрытия страницы.';
    }
  }else if($('#to')){
    test();
  }
});

let last=0;
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 addEventListener('pointermove',e=>{
  if(Date.now()-last<110)return;
  last=Date.now();
  const n=document.createElement('span');
  n.className='note';
  n.textContent='♪♫♩♬'[last%4];
  n.style.left=e.clientX+'px';
  n.style.top=e.clientY+'px';
  document.body.append(n);
  setTimeout(()=>n.remove(),900);
 });
}

render();
if(location.hash)$(location.hash)?.scrollIntoView();
