/* Reader comfort: one compact top bar with a menu, "continue where you left off",
   and an optional write-back link at the end. Loads after testimony-epub.js and
   only moves existing controls; it does not change the narration code itself. */
(() => {
'use strict';
/* Public address for the "share how this touched you" link. Empty = hidden. */
const WRITE_BACK_EMAIL = 'damagednotes@hotmail.com';

const LANGS = ["en", "ar", "yue", "zh", "nl", "fr", "de", "hi", "id", "ja", "kk", "ko", "ml", "fa", "pt", "ru", "es", "th", "ur", "vi"];
const page = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
if (!LANGS.includes(page)) return;

const T = {
"pt":{"menu":"Menu","close":"Fechar menu","search":"Buscar","listen":"Ouvir","downloads":"Downloads","reading":"Leitura","ask":"Quer continuar de onde parou?","go":"Continuar","later":"Agora não","playing":"Leitura em voz alta","wbTitle":"","wbText":"","wbBtn":"","wbSubject":""},
"fa":{"menu":"منو","close":"بستن منو","search":"جست‌وجو","listen":"گوش‌دادن","downloads":"دانلودها","reading":"مطالعه","ask":"می‌خواهی از همان‌جایی که مانده بودی ادامه بدهی؟","go":"ادامه بده","later":"فعلاً نه","playing":"در حال خواندن","wbTitle":"","wbText":"","wbBtn":"","wbSubject":""},
ja:{menu:'メニュー',close:'メニューを閉じる',search:'検索',listen:'朗読を聴く',downloads:'ダウンロード',reading:'読書',ask:'前回の続きから読みますか？',go:'続きから読む',later:'今はしない',playing:'読み上げ中',wbTitle:'',wbText:'',wbBtn:'',wbSubject:''},
hi:{menu:'मेन्यू',close:'मेन्यू बंद करें',search:'खोजें',listen:'सुनें',downloads:'डाउनलोड',reading:'पढ़ रहे हैं',ask:'जहाँ छोड़ा था, वहीं से पढ़ना चाहेंगे?',go:'आगे पढ़ें',later:'अभी नहीं',playing:'पढ़कर सुना रहे हैं',wbTitle:'',wbText:'',wbBtn:'',wbSubject:''},
de:{menu:'Menü',close:'Menü schließen',search:'Suchen',listen:'Anhören',downloads:'Downloads',reading:'Lesen',ask:'Möchtest du dort weiterlesen, wo du aufgehört hast?',go:'Weiterlesen',later:'Nicht jetzt',playing:'Wird vorgelesen',wbTitle:'',wbText:'',wbBtn:'',wbSubject:''},
en:{menu:'Menu',close:'Close menu',search:'Search',listen:'Listen',downloads:'Downloads',reading:'Reading',ask:'Continue where you left off?',go:'Continue',later:'Not now',playing:'Reading aloud',wbTitle:'Did this story touch you?',wbText:'I would love to hear how it spoke to you.',wbBtn:'Share how this touched you',wbSubject:'How your testimony touched me'},
id:{menu:'Menu',close:'Tutup menu',search:'Cari',listen:'Dengarkan',downloads:'Unduhan',reading:'Membaca',ask:'Lanjutkan dari bagian terakhir yang kamu baca?',go:'Lanjutkan',later:'Nanti saja',playing:'Sedang dibacakan',wbTitle:'Apakah kisah ini menyentuh hatimu?',wbText:'Aku ingin sekali mendengar bagaimana kisah ini berbicara kepadamu.',wbBtn:'Ceritakan bagaimana kisah ini menyentuhmu',wbSubject:'Kesaksianmu menyentuh hatiku'},
fr:{menu:'Menu',close:'Fermer le menu',search:'Rechercher',listen:'Écouter',downloads:'Téléchargements',reading:'Lecture',ask:'Reprendre là où vous vous étiez arrêté ?',go:'Reprendre',later:'Plus tard',playing:'Lecture à voix haute',wbTitle:'Ce récit vous a-t-il touché ?',wbText:'J’aimerais beaucoup savoir ce qu’il vous a apporté.',wbBtn:'Dites-moi ce qui vous a touché',wbSubject:'Votre témoignage m’a touché'},
es:{menu:'Menú',close:'Cerrar menú',search:'Buscar',listen:'Escuchar',downloads:'Descargas',reading:'Lectura',ask:'¿Continuar donde lo dejaste?',go:'Continuar',later:'Ahora no',playing:'Leyendo en voz alta',wbTitle:'¿Te ha tocado esta historia?',wbText:'Me encantaría saber cómo te ha hablado.',wbBtn:'Cuéntame cómo te ha tocado',wbSubject:'Tu testimonio me ha tocado'},
nl:{menu:'Menu',close:'Menu sluiten',search:'Zoeken',listen:'Luisteren',downloads:'Downloads',reading:'Lezen',ask:'Verder lezen waar je gebleven was?',go:'Verder lezen',later:'Niet nu',playing:'Wordt voorgelezen',wbTitle:'Heeft dit verhaal je geraakt?',wbText:'Ik hoor graag wat het voor je betekende.',wbBtn:'Vertel hoe dit je raakte',wbSubject:'Je getuigenis heeft me geraakt'},
ru:{menu:'Меню',close:'Закрыть меню',search:'Поиск',listen:'Слушать',downloads:'Скачать',reading:'Чтение',ask:'Продолжить с того места, где вы остановились?',go:'Продолжить',later:'Не сейчас',playing:'Идёт чтение вслух',wbTitle:'Тронула ли вас эта история?',wbText:'Мне очень хотелось бы узнать, что она для вас значила.',wbBtn:'Расскажите, чем она вас тронула',wbSubject:'Ваше свидетельство тронуло меня'},
kk:{menu:'Мәзір',close:'Мәзірді жабу',search:'Іздеу',listen:'Тыңдау',downloads:'Жүктеп алу',reading:'Оқу',ask:'Тоқтаған жерден жалғастырасыз ба?',go:'Жалғастыру',later:'Кейінірек',playing:'Дауыстап оқылуда',wbTitle:'Бұл оқиға жүрегіңізге әсер етті ме?',wbText:'Оның сізге не айтқанын білгім келеді.',wbBtn:'Әсеріңізбен бөлісіңіз',wbSubject:'Сіздің куәлігіңіз маған әсер етті'},
yue:{menu:'選單',close:'關閉選單',search:'搜尋',listen:'收聽',downloads:'下載',reading:'閱讀',ask:'由上次睇到嘅地方繼續？',go:'繼續',later:'遲啲先',playing:'朗讀緊',wbTitle:'呢個故事有冇感動到你？',wbText:'我好想知道呢個故事點樣觸動你。',wbBtn:'話我知點樣感動到你',wbSubject:'你嘅見證感動咗我'},
zh:{menu:'菜单',close:'关闭菜单',search:'搜索',listen:'收听',downloads:'下载',reading:'阅读',ask:'从上次读到的地方继续？',go:'继续',later:'以后再说',playing:'正在朗读',wbTitle:'这个故事触动你了吗？',wbText:'我很想知道它是怎样触动你的。',wbBtn:'告诉我它如何触动了你',wbSubject:'你的见证触动了我'},
ml:{menu:'മെനു',close:'മെനു അടയ്ക്കുക',search:'തിരയുക',listen:'കേൾക്കുക',downloads:'ഡൗൺലോഡുകൾ',reading:'വായന',ask:'നിർത്തിയിടത്തുനിന്ന് വായന തുടരണോ?',go:'തുടരുക',later:'പിന്നീട്',playing:'ഉറക്കെ വായിക്കുന്നു',wbTitle:'ഈ കഥ നിങ്ങളുടെ ഹൃദയത്തെ സ്പർശിച്ചോ?',wbText:'അത് നിങ്ങളോട് എങ്ങനെ സംസാരിച്ചുവെന്ന് അറിയാൻ എനിക്ക് ആഗ്രഹമുണ്ട്.',wbBtn:'നിങ്ങളെ സ്പർശിച്ചത് പങ്കുവയ്ക്കുക',wbSubject:'നിങ്ങളുടെ സാക്ഷ്യം എന്നെ സ്പർശിച്ചു'},
th:{menu:'เมนู',close:'ปิดเมนู',search:'ค้นหา',listen:'ฟัง',downloads:'ดาวน์โหลด',reading:'การอ่าน',ask:'อ่านต่อจากที่ค้างไว้ไหม',go:'อ่านต่อ',later:'ไว้ทีหลัง',playing:'กำลังอ่านออกเสียง',wbTitle:'เรื่องนี้สัมผัสใจคุณไหม',wbText:'ผมอยากรู้ว่าเรื่องนี้พูดกับใจคุณอย่างไร',wbBtn:'เล่าให้ผมฟังว่าเรื่องนี้สัมผัสใจคุณอย่างไร',wbSubject:'คำพยานของคุณสัมผัสใจผม'},
ko:{menu:'메뉴',close:'메뉴 닫기',search:'검색',listen:'듣기',downloads:'다운로드',reading:'읽기',ask:'읽던 곳부터 계속 읽으시겠어요?',go:'계속 읽기',later:'나중에',playing:'낭독 중',wbTitle:'이 이야기가 마음에 와닿으셨나요?',wbText:'어떤 의미였는지 듣고 싶습니다.',wbBtn:'받은 감동 나누기',wbSubject:'간증을 읽고 감동받았습니다'},
vi:{menu:'Menu',close:'Đóng menu',search:'Tìm kiếm',listen:'Nghe',downloads:'Tải xuống',reading:'Đọc',ask:'Đọc tiếp từ chỗ bạn dừng lại?',go:'Đọc tiếp',later:'Để sau',playing:'Đang đọc to',wbTitle:'Câu chuyện này có chạm đến bạn không?',wbText:'Tôi rất muốn biết câu chuyện đã nói gì với bạn.',wbBtn:'Chia sẻ điều đã chạm đến bạn',wbSubject:'Lời chứng của anh đã chạm đến tôi'},
ar:{menu:'القائمة',close:'إغلاق القائمة',search:'بحث',listen:'استمع',downloads:'التنزيلات',reading:'القراءة',ask:'هل تريد المتابعة من حيث توقفت؟',go:'متابعة',later:'ليس الآن',playing:'قراءة بصوت عالٍ',wbTitle:'هل لمستك هذه القصة؟',wbText:'يسعدني أن أعرف كيف تحدثت إليك.',wbBtn:'شاركني كيف لمستك',wbSubject:'شهادتك لمستني'},
ur:{menu:'مینو',close:'مینو بند کریں',search:'تلاش',listen:'سنیں',downloads:'ڈاؤن لوڈ',reading:'مطالعہ',ask:'جہاں چھوڑا تھا وہیں سے پڑھنا جاری رکھیں؟',go:'جاری رکھیں',later:'ابھی نہیں',playing:'بلند آواز میں پڑھا جا رہا ہے',wbTitle:'کیا اس کہانی نے آپ کے دل کو چھوا؟',wbText:'مجھے یہ جان کر خوشی ہوگی کہ اس نے آپ سے کیسے بات کی۔',wbBtn:'بتائیں اس نے آپ کو کیسے چھوا',wbSubject:'آپ کی گواہی نے مجھے چھو لیا'}
};
const t = T[page] || T.en;
const phone = () => matchMedia('(max-width: 700px)').matches;
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

function css() {
  const s = el('style'); s.id = 'journey-reader-style';
  s.textContent = `@media screen{
.journey-tools{gap:8px!important;justify-content:space-between!important;flex-wrap:nowrap!important;padding:8px 12px!important}
.journey-tools .journey-bar-start{display:flex;align-items:center;gap:8px;min-width:0;flex:1 1 auto}
.journey-tools .journey-bar-start select{flex:0 1 180px;min-width:0}
.journey-tools .journey-bar-end{display:flex;align-items:center;gap:6px;flex:0 0 auto}
.journey-tools .journey-menu-button{display:inline-flex;align-items:center;gap:6px;font-weight:600;padding:6px 12px!important}
.journey-tools .journey-menu-button[aria-expanded="true"]{background:#a9874e!important;color:#1d2622!important}
.journey-tools .journey-now-playing{padding:6px 10px!important}
.journey-menu{position:absolute;top:100%;left:0;right:0;box-sizing:border-box;max-height:calc(100dvh - 70px);overflow:auto;overscroll-behavior:contain;background:var(--paper,#f7f0e3);color:var(--ink,#292b27);font:16px/1.5 Georgia,"Noto Serif",serif;padding:14px 16px 20px;border-bottom:3px solid #a9874e;box-shadow:0 18px 40px #0006;text-align:start}
.journey-menu[hidden]{display:none!important}
.journey-menu h3{font:600 .8rem/1.2 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#7a6237;margin:18px 0 8px}
.journey-dark .journey-menu h3{color:#e4c48c}
.journey-menu .journey-menu-quick{display:flex;flex-wrap:wrap;gap:8px}
.journey-menu .journey-menu-quick>*{display:inline-flex;align-items:center;justify-content:center;min-width:48px;min-height:44px;box-sizing:border-box;border:1px solid #a9874e;border-radius:6px;background:#26362f;color:#fff4de!important;padding:6px 12px;font:15px system-ui,sans-serif;text-decoration:none;cursor:pointer}
.journey-menu .journey-menu-quick>[aria-pressed="true"]{background:#a9874e;color:#1d2622!important}
.journey-menu .journey-search,.journey-menu .journey-audio,.journey-menu .journey-bible,.journey-menu .journey-art{margin:0!important}
.journey-menu .journey-menu-downloads{display:flex;flex-wrap:wrap;gap:8px}
.journey-top-actions{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;margin:14px 0 6px}
.journey-top-actions .pdf-download,.journey-top-actions .journey-listen-button{margin:0!important;min-height:44px;box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;padding:8px 16px!important;border-radius:8px!important;font:15px/1.2 system-ui,sans-serif!important;text-decoration:none!important;cursor:pointer;color:#fff!important;background:#79562b!important;border:1px solid #79562b!important}
.journey-top-actions .journey-listen-button{background:#26362f!important;border-color:#a9874e!important;color:#fff4de!important}
.journey-top-listen .journey-audio{margin:8px 0 14px}
.journey-menu .journey-menu-downloads .pdf-download{margin:0;text-decoration:none;color:#fff!important;background:#79562b!important;border:1px solid #79562b!important;font:15px system-ui,sans-serif}
.journey-resume-toast{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:30;width:min(560px,calc(100vw - 24px));box-sizing:border-box;background:#26362f;color:#fff4de;border:1px solid #a9874e;border-radius:10px;box-shadow:0 10px 30px #0007;padding:12px 14px;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;font:15px/1.4 system-ui,sans-serif}
.journey-resume-toast p{margin:0;flex:1 1 220px;line-height:1.4!important;font-size:15px!important}
.journey-resume-toast p span{display:block;color:#e4c48c;font-size:.92em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.journey-resume-toast button{min-height:40px;border-radius:6px;padding:6px 14px;font:inherit;cursor:pointer;border:1px solid #a9874e}
.journey-resume-toast .go{background:#d5af69;color:#1d2622;font-weight:600}
.journey-resume-toast .later{background:transparent;color:#fff4de}
.journey-writeback{margin:56px 0 8px;padding:26px 22px;text-align:center;border:1px solid #a9874e;border-radius:10px;background:#b69a651a}
.journey-writeback h2{margin:0 0 8px!important;padding:0!important;border:0!important;font-size:1.5rem!important}
.journey-writeback p{margin:0 0 18px}
.journey-writeback a{display:inline-block;background:#26362f;color:#fff4de!important;border:1px solid #a9874e;border-radius:8px;padding:10px 18px;text-decoration:none;font:16px system-ui,sans-serif}
.journey-contents-fold>summary{cursor:pointer;font-weight:bold}
@media(max-width:700px){
html{scroll-padding-top:76px!important}h2[id]{scroll-margin-block-start:76px!important}
.journey-tools{max-width:none!important;font-size:14px!important}
.journey-tools .journey-bar-start select{flex:1 1 auto;max-width:170px}
.journey-menu{max-height:calc(100dvh - 62px)}
.journey-phone-cards ol{display:none}
.journey-phone-cards .journey-gallery{margin:14px 0 4px!important}
h1{padding:34px 12px 20px!important}
}}
@media print{.journey-menu,.journey-resume-toast,.journey-writeback,.journey-now-playing{display:none!important}}`;
  document.head.append(s);
}

/* ---------- 1. One compact bar and a menu ---------- */
function buildMenu() {
  const bar = document.querySelector('.journey-tools');
  if (!bar || bar.querySelector('.journey-menu-button')) return null;
  const home = bar.querySelector('a[href="index.html"]');
  const contentsLink = bar.querySelector('a[href^="#"]');
  const buttons = [...bar.querySelectorAll(':scope > button')];
  const langSelect = bar.querySelector(':scope > select');

  const start = el('div', 'journey-bar-start');
  if (home) start.append(home);
  if (langSelect) start.append(langSelect);
  const end = el('div', 'journey-bar-end');
  const toggle = el('button', 'journey-menu-button');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'journey-menu');
  toggle.title = t.menu;
  toggle.innerHTML = '<span aria-hidden="true">☰</span>';
  toggle.append(el('span', null, t.menu));
  end.append(toggle);

  const menu = el('div', 'journey-menu');
  menu.id = 'journey-menu';
  menu.hidden = true;
  menu.setAttribute('role', 'region');
  menu.setAttribute('aria-label', t.menu);

  const quick = el('div', 'journey-menu-quick');
  if (contentsLink) quick.append(contentsLink);
  buttons.forEach(b => quick.append(b));
  menu.append(quick);

  const section = (title, node) => {
    if (!node) return;
    const h = el('h3', null, title);
    menu.append(h, node);
  };
  const search = document.querySelector('.journey-search');
  section(t.search, search);
  const audio = document.querySelector('.journey-audio');
  const menuListen = el('div', 'journey-menu-listen');
  if (audio) { audio.id = audio.id || 'journey-listen'; section(t.listen, menuListen); }
  const bible = document.querySelector('.journey-bible');
  if (bible) menu.append(el('div', 'journey-menu-gap'), bible);
  const art = document.querySelector('.journey-art');
  if (art) { art.style.marginTop = '10px'; menu.append(art); }
  const dls = [...document.querySelectorAll('.pdf-download')];
  if (dls.length) {
    const box = el('div', 'journey-menu-downloads');
    dls.forEach(d => box.append(d.cloneNode(true)));
    section(t.downloads, box);
  }
  // Keep Listen, PDF and EPUB plainly visible just under the title, as before.
  const h1el = document.querySelector('h1');
  const quickRow = el('div', 'journey-top-actions journey-ui');
  const topListen = el('div', 'journey-top-listen');
  topListen.hidden = true;
  if (audio) {
    const lb = el('button', 'journey-listen-button');
    lb.type = 'button'; lb.setAttribute('aria-expanded', 'false'); lb.setAttribute('aria-controls', audio.id);
    lb.innerHTML = '<span aria-hidden="true">▶</span> ';
    lb.append(document.createTextNode(t.listen));
    lb.addEventListener('click', () => {
      const showing = !topListen.hidden;
      if (showing && !(window.speechSynthesis && speechSynthesis.speaking)) { topListen.hidden = true; lb.setAttribute('aria-expanded', 'false'); return; }
      topListen.append(audio); topListen.hidden = false; lb.setAttribute('aria-expanded', 'true');
      if (!(window.speechSynthesis && speechSynthesis.speaking)) {
        const sel = audio.querySelector('select'); const playBtn = audio.querySelector('button');
        const here = currentPlace();
        if (sel && here && [...sel.options].some(o => o.value === here.ch)) sel.value = here.ch;
        if (playBtn) playBtn.click();
      }
    });
    quickRow.append(lb);
  }
  dls.forEach(d => quickRow.append(d));
  if (h1el && quickRow.childNodes.length) { h1el.after(quickRow); quickRow.after(topListen); }
  if (audio) topListen.append(audio);
  // Remove stray whitespace text left between the old download buttons.
  const h1 = document.querySelector('h1');
  if (h1 && h1.nextSibling && h1.nextSibling.nodeType === 3 && !h1.nextSibling.textContent.trim()) h1.nextSibling.remove();

  bar.replaceChildren(start, end, menu);
    // On phones, stretch the bar to both screen edges whatever padding the page uses.
    const fit = () => {
      const cs = getComputedStyle(bar.parentElement);
      const l = phone() ? -parseFloat(cs.paddingLeft) : '', r = phone() ? -parseFloat(cs.paddingRight) : '';
      bar.style.setProperty('margin-left', l === '' ? '' : l + 'px', 'important');
      bar.style.setProperty('margin-right', r === '' ? '' : r + 'px', 'important');
    };
    fit(); addEventListener('resize', fit);

  const open = (focusTarget) => {
    if (audio) menuListen.append(audio);
    menu.hidden = false; toggle.setAttribute('aria-expanded', 'true');
    toggle.querySelector('span[aria-hidden]').textContent = '✕';
    toggle.lastChild.textContent = t.close; toggle.title = t.close;
    if (focusTarget) focusTarget.scrollIntoView({ block: 'nearest' });
  };
  const close = () => {
    if (menu.hidden) return;
    menu.hidden = true; toggle.setAttribute('aria-expanded', 'false');
    if (audio) topListen.append(audio);
    toggle.querySelector('span[aria-hidden]').textContent = '☰';
    toggle.lastChild.textContent = t.menu; toggle.title = t.menu;
  };
  toggle.addEventListener('click', () => (menu.hidden ? open() : close()));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { close(); toggle.focus(); } });
  document.addEventListener('click', e => { if (!menu.hidden && !bar.contains(e.target)) close(); });
  // In-page links inside the menu (contents, search results, scripture index) close it.
  menu.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (a) setTimeout(close, 0);
    if (e.target.closest('.journey-art-grid button')) setTimeout(close, 0);
  });

  // Small "now playing" control so narration can be found or stopped with the menu closed.
  if (audio && 'speechSynthesis' in window) {
    const playing = el('button', 'journey-now-playing');
    playing.type = 'button'; playing.hidden = true;
    playing.textContent = '♪'; playing.title = t.playing; playing.setAttribute('aria-label', t.playing);
    playing.addEventListener('click', () => open(audio));
    end.prepend(playing);
    setInterval(() => { playing.hidden = !speechSynthesis.speaking; }, 1000);
  }
  return { bar, menu, open, close };
}

/* Contents box: compact on phones, with the illustrated chapter cards inside it. */
function foldContents() {
  let toc = document.querySelector('.journey-contents');
  if (!toc) return;
  if (toc.tagName !== 'DETAILS') {
    const h = toc.querySelector('h2');
    const ol = toc.querySelector('ol');
    if (!ol) return;
    const det = el('details', 'journey-contents-fold');
    const sum = el('summary', null, h ? h.textContent : '');
    det.append(sum, ol);
    if (h) h.remove();
    toc.append(det);
    det.open = !phone();
    toc = det;
  } else if (phone()) {
    toc.open = false;
  }
  const gallery = document.querySelector('.journey-gallery');
  if (phone() && gallery) { toc.append(gallery); toc.classList.add('journey-phone-cards'); }
  const openToc = () => { if (toc.tagName === 'DETAILS') toc.open = true; };
  document.addEventListener('click', e => { const a = e.target.closest('a[href="#contents"]'); if (a) openToc(); });
  if (location.hash === '#contents') openToc();
  addEventListener('hashchange', () => { if (location.hash === '#contents') openToc(); });
}

/* ---------- 3. Remember where the reader stopped ---------- */
const KEY = 'journey-reading:' + page;
let restoring = false;
function contentNodes() {
  return [...document.querySelectorAll('h2[id],p,figure,blockquote')]
    .filter(n => !n.closest('nav,details,.journey-ui,.journey-menu,.journey-tools,.journey-writeback,.journey-resume-toast,footer'));
}
function chapters() { return [...document.querySelectorAll('h2[id]')].filter(h => /^ch\d+$/.test(h.id)); }
function barHeight() { const b = document.querySelector('.journey-tools'); return b ? b.getBoundingClientRect().height : 0; }
function currentPlace() {
  const top = barHeight() + 8;
  const nodes = contentNodes();
  const heads = chapters();
  if (!heads.length || heads[0].getBoundingClientRect().top > top + 40) return null; // still before Chapter 1
  let idx = nodes.findIndex(n => n.getBoundingClientRect().bottom > top);
  if (idx < 0) idx = nodes.length - 1;
  const node = nodes[idx];
  let ch = null;
  for (const h of heads) { if (h.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING || h === node) ch = h; }
  if (!ch) return null;
  const end = (innerHeight + scrollY) >= document.documentElement.scrollHeight - 40;
  return { ch: ch.id, i: idx, d: Math.round(top - node.getBoundingClientRect().top), end, at: Date.now() };
}
function save() {
  if (restoring) return;
  const p = currentPlace();
  if (!p) return;
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {}
}
function load() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } }
function restore(p) {
  const nodes = contentNodes();
  let node = nodes[p.i];
  const ch = document.getElementById(p.ch);
  if (!node || !ch) node = ch;
  if (!node) return;
  // Make sure the saved paragraph still belongs to the saved chapter.
  if (node !== ch && ch) {
    const heads = chapters(); const next = heads[heads.indexOf(ch) + 1];
    const inside = (ch.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) && (!next || (node.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING));
    if (!inside) node = ch;
  }
  const offset = node === ch ? 0 : Math.max(0, p.d || 0);
  restoring = true;
  const place = () => { const y = node.getBoundingClientRect().top + scrollY - barHeight() - 8 + offset; window.scrollTo({ top: y, behavior: 'auto' }); };
  place();
  // Pictures above the spot can finish loading and push it down; keep it in place for a moment.
  const stopAt = Date.now() + 4000; let stopped = false;
  const stop = () => { stopped = true; restoring = false; };
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(ev => addEventListener(ev, stop, { once: true, passive: true }));
  const tick = () => { if (stopped || Date.now() > stopAt) { restoring = false; return; } place(); setTimeout(tick, 250); };
  setTimeout(tick, 250);
}
function chapterTitle(id) { const h = document.getElementById(id); return h ? h.textContent.trim() : ''; }
function offerResume(menuApi) {
  const p = load();
  // Hook the existing "continue reading" button in the menu to the new, more precise place.
  const resumeBtn = document.querySelector('.journey-menu-quick button:last-of-type');
  if (resumeBtn && /↪/.test(resumeBtn.textContent)) {
    resumeBtn.onclick = () => { const q = load(); if (q) { menuApi && menuApi.close(); restore(q); } };
  }
  if (!p || p.end) return;
  if (location.hash && location.hash !== '#') return; // the reader followed a link to a specific place
  if (p.ch === 'ch1' && p.i < 3) return; // barely started
  const toast = el('div', 'journey-resume-toast journey-ui');
  toast.setAttribute('role', 'dialog'); toast.setAttribute('aria-label', t.ask);
  const msg = el('p', null, t.ask);
  msg.append(el('span', null, chapterTitle(p.ch)));
  const go = el('button', 'go', t.go); go.type = 'button';
  const later = el('button', 'later', t.later); later.type = 'button';
  toast.append(msg, go, later);
  document.body.append(toast);
  const dismiss = () => { toast.remove(); removeEventListener('scroll', onScroll); };
  go.onclick = () => { dismiss(); restore(p); };
  later.onclick = dismiss;
  addEventListener('hashchange', dismiss, { once: true });
  const startY = scrollY;
  const onScroll = () => { if (Math.abs(scrollY - startY) > innerHeight * 1.5) dismiss(); };
  addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- 4. Write back (shown only once an address is set) ---------- */
function writeBack() {
  if ((document.documentElement.lang==='de' || ['zh','hi','ja','fa','pt'].includes(page)) || !WRITE_BACK_EMAIL || document.querySelector('.journey-writeback')) return;
  const box = el('section', 'journey-writeback');
  box.append(el('h2', null, t.wbTitle), el('p', null, t.wbText));
  const a = el('a', null, '✉ ' + t.wbBtn);
  a.href = 'mailto:' + WRITE_BACK_EMAIL + '?subject=' + encodeURIComponent(t.wbSubject + ' · ' + (document.querySelector('h1')?.textContent.trim() || ''));
  box.append(a);
  const footer = document.querySelector('footer.feature-footer, nav.journey-footer, footer');
  const main = document.querySelector('main');
  if (footer && footer.parentNode) footer.before(box);
  else (main || document.body).append(box);
}

function init() {
  css();
  const menuApi = buildMenu();
  foldContents();
  writeBack();
  offerResume(menuApi);
  let last = 0, timer = null;
  addEventListener('scroll', () => {
    const now = Date.now();
    if (now - last > 800) { last = now; save(); }
    clearTimeout(timer); timer = setTimeout(save, 400);
  }, { passive: true });
  addEventListener('pagehide', save);
}
// testimony-epub.js builds the top bar on DOMContentLoaded, so wait for that too.
let started = false;
const once = () => { if (started) return; started = true; init(); };
if (document.readyState === 'complete') setTimeout(once, 0);
else { document.addEventListener('DOMContentLoaded', () => setTimeout(once, 0)); addEventListener('load', once); }
})();
