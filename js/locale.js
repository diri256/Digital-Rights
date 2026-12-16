(() => {
  const languages = {en:'English',lg:'Luganda',nyn:'Runyankole',ach:'Acholi'};
  // Common controls remain usable even when the translation service is offline.
  const controls = {
    'Home':['Awaka','Omu ka','Gang'],
    'Learn':['Yiga','Yega','Pwony'],
    'Leaderboard':['Abakulembedde','Abakukirayo','Jo ma gitelo'],
    'Choose your country':['Londa ensi yo','Toorana eihanga ryawe','Yer lobo ni'],
    'Where are you?':['Oli ludda wa?','Ori nkahi?','Itye kwene?'],
    'Start here':['Tandikira wano','Tandikira aha','Cak ki kany'],
    'Next →':['Ekiddako →','Ekikuratsireho →','En malubo →'],
    'Replay ↻':['Ddamu ↻','Garukamu ↻','Nwo odoco ↻'],
    'Your rights':['Eddembe lyo','Obugabe bwawe','Twero ni'],
    'Getting help':['Okufuna obuyambi','Okutunga obuhwezi','Nongo kony'],
    'Search':['Noonya','Sherura','Yeny'],
    'Log In':['Yingira','Taahamu','Don yi'],
    'Get Started':['Tandika','Tandika','Cak'],
    'Password':['Ekigambo ekyama','Ekigambo ky’enaama','Lok me mung'],
    'Full name':['Amannya gonna','Amaziina go goona','Nyingi lung'],
    'Submit':['Weereza','Tuma','Cwal'],
    'Back to lessons':['Ddayo ku misomo','Garuka aha mashomo','Dok i pwony'],
    'Watch video':['Laba vidiyo','Reeba vidiyo','Nen video'],
    'Language':['Olulimi','Orurimi','Leb']
  };
  const bar = document.createElement('div');
  bar.className = 'nav-tools';
  bar.translate = false;
  bar.innerHTML = '<a href="compass.html" aria-label="DIRI Compass"><svg viewBox="0 0 24 24" aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9.5"/><path d="M16 8l-2.5 5.5L8 16l2.5-5.5Z" stroke-linejoin="round"/></svg><span>DIRI </span>Compass</a><select aria-label="Language"></select><span role="status"></span>';
  const header = document.querySelector('.header-inner') || document.querySelector('body > header');
  if (header) {
    const actions = header.querySelector('.header-actions');
    header.insertBefore(bar,actions);
    header.classList.add('with-nav-tools');
  } else {
    const breadcrumb = document.querySelector('.breadcrumb');
    if (breadcrumb) breadcrumb.after(bar);
    else document.body.prepend(bar);
  }
  const select = bar.querySelector('select'), status = bar.lastElementChild;
  for (const [code,label] of Object.entries(languages)) select.add(new Option(label,code));
  select.onchange = () => {
    localStorage.setItem('diri-choice', select.value);
    localStorage.setItem('diri-language', select.value);
    if (location.pathname.endsWith('/compass.html')) sessionStorage.setItem('diri-card',document.getElementById('count').textContent);
    location.reload();
  };

  // Capture only the initial template and explicitly named educational content.
  // Never observe arbitrary account, chat, leaderboard or admin updates.
  const lessons = '[data-lesson-modal],#quiz-question-text,#quiz-options-container,#quiz-week-title,#quiz-week-desc,#quiz-hero-title,#quiz-hero-description,#btn-next,#btn-prev';
  const publicNodes = lessons + ',#story,#policies,#next,#status';
  const ignored = 'script,style,noscript,textarea,input,[contenteditable],[translate=no],[data-home-greeting],.option-letter,[data-certificate-fee],#place,svg';
  const pending = new Map(), cache = new Map(), written = new WeakSet();
  let lang, timer, working = false;
  function collect(root) {
    if (lang==='en' || !root) return;
    const walker = document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const n = walker.currentNode, key = n.data.trim();
      if (written.has(n) || !/[a-z]{2}/i.test(key) || key.length>4000 ||
          n.parentElement.closest(ignored) || /@|https?:/.test(key)) continue;
      if (Object.hasOwn(controls,key)) {
        written.add(n);
        n.data = n.data.replace(key,controls[key][['lg','nyn','ach'].indexOf(lang)]);
        continue;
      }
      if (!pending.has(key)) pending.set(key,new Set());
      pending.get(key).add(n);
    }
    clearTimeout(timer);
    timer = setTimeout(run,80);
  }
  async function run() {
    if (working) return;
    working = true;
    try {
      while (pending.size) {
        const keys = [];
        for (const key of pending.keys()) {
          if (keys.length===50 || (keys.length && JSON.stringify([...keys,key]).length>6000)) break;
          keys.push(key);
        }
        const missing = keys.filter(key=>!cache.has(key));
        if (missing.length) {
          try {
            const response = await fetch('/api/translate',{
              method:'POST',headers:{'Content-Type':'application/json'},
              body:JSON.stringify({lang,strings:missing}),signal:AbortSignal.timeout(25000)
            });
            if (!response.ok) throw Error();
            const {strings} = await response.json();
            missing.forEach((key,i)=>cache.set(key,strings[i]));
          } catch {
            status.textContent = 'Partial translation · English fallback';
            pending.clear();
            return;
          }
        }
        for (const key of keys) {
          for (const n of pending.get(key)) {
            if (!n.isConnected || n.data.trim()!==key) continue;
            written.add(n);
            n.data = n.data.replace(key,()=>cache.get(key));
          }
          pending.delete(key);
        }
      }
    } finally { working = false; }
  }
  function start(code) {
    if (!Object.hasOwn(languages,code)) code='en';
    if (lang===code) return;
    if (lang && lang!=='en') return location.reload();
    lang = select.value = document.documentElement.lang = code;
    if (lang==='en') return;
    status.textContent = 'Automatic translation';
    collect(document.body);
    const observer = new MutationObserver(records=>{
      for (const record of records) {
        const target = record.target.closest(publicNodes);
        if (target) collect(target);
        for (const child of record.addedNodes) if (child.nodeType===1 && child.matches(publicNodes)) collect(child);
      }
    });
    observer.observe(document.body,{childList:true,subtree:true});
  }
  window.addEventListener('diri-language-change',e=>start(e.detail.language));
  start(localStorage.getItem('diri-language') || 'en');
})();
