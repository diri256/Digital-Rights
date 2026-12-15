(() => {
  const el = id => document.getElementById(id);
  const picker = el('country'), deck = el('deck');
  const regions = new Intl.DisplayNames('en', {type:'region',fallback:'none'});
  function node(tag,text) {
    const n = document.createElement(tag);
    n.textContent = text;
    return n;
  }
  function flag(code) {
    const img = new Image(36);
    img.alt = code;
    img.referrerPolicy = 'no-referrer';
    img.src = 'https://flagcdn.com/w80/' + code.toLowerCase() + '.png';
    return img;
  }
  const codes = [];
  for (let i=0;i<676;i++) {
    const code = String.fromCharCode(65+Math.floor(i/26),65+i%26);
    if (regions.of(code) && new Intl.Locale('en-'+code).region===code && !'EU EZ UN XA XB ZZ AC CP DG EA IC QO TA'.split(' ').includes(code)) codes.push(code);
  }
  codes.sort((a,b) => regions.of(a).localeCompare(regions.of(b)));
  const results = el('results');
  let active = -1;
  const fold = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim();
  function dismiss() {
    results.hidden = el('empty').hidden = true;
    picker.setAttribute('aria-expanded','false');
    picker.removeAttribute('aria-activedescendant');
  }
  function highlight(index) {
    results.children[active]?.setAttribute('aria-selected','false');
    active = index;
    const option = results.children[index];
    if (!option) return;
    option.setAttribute('aria-selected','true');
    picker.setAttribute('aria-activedescendant',option.id);
    option.scrollIntoView({block:'nearest'});
  }
  function search() {
    const q = fold(picker.value);
    const rank = c => c.toLowerCase()===q ? 0 : fold(regions.of(c)).startsWith(q) ? 1 : 2;
    const matches = codes.filter(c=>rank(c)<2 || fold(regions.of(c)).includes(q)).sort((a,b)=>rank(a)-rank(b));
    dismiss();
    active = -1;
    results.replaceChildren(...matches.map(c=>{
      const item = node('div',regions.of(c));
      item.id = 'country-'+c;
      item.dataset.code = c;
      item.setAttribute('role','option');
      item.onmousedown = e=>e.preventDefault();
      item.onclick = ()=>choose(c);
      return item;
    }));
    results.hidden = !matches.length;
    el('empty').hidden = !!matches.length;
    picker.setAttribute('aria-expanded',String(!!matches.length));
    results.scrollTop = 0;
    if (q) highlight(0);
  }
  picker.oninput = picker.onfocus = search;
  picker.onclick = () => { if (results.hidden) search(); };
  document.addEventListener('pointerdown', e=>{ if (e.target!==picker && !results.contains(e.target)) dismiss(); });
  picker.onkeydown = event => {
    if (event.key==='Tab') return dismiss();
    if (!['ArrowDown','ArrowUp','Enter','Escape'].includes(event.key)) return;
    event.preventDefault();
    if (event.key==='Escape') return dismiss();
    if (results.hidden) search();
    if (event.key==='Enter') return results.children[active]?.click();
    highlight(Math.max(0,Math.min(results.children.length-1,active+(event.key==='ArrowDown'?1:-1))));
  };
  const viewer = el('experience');
  const language = el('story-language');
  language.value = localStorage.getItem('diri-language') || 'en';
  if (!language.value) language.value = 'en';
  language.onchange = () => {
    localStorage.setItem('diri-language',language.value);
    localStorage.setItem('diri-choice',language.value);
    sessionStorage.setItem('diri-card',String(position+1));
    location.reload();
  };
  let start = null, manualPause = false;
  function syncPlayback() {
    const paused = manualPause || !!start || document.hidden || el('library').open;
    viewer.classList.toggle('paused',paused);
    el('pause').textContent = paused ? '▶' : 'Ⅱ';
    el('pause').setAttribute('aria-label',paused ? 'Resume story' : 'Pause story');
  }
  el('pause').onclick = () => {
    manualPause = !manualPause;
    syncPlayback();
  };
  el('sources').onclick = () => {
    el('library').showModal();
    syncPlayback();
  };
  el('library').onclose = syncPlayback;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) start = null;
    syncPlayback();
  });
  el('progress').addEventListener('animationend', event => {
    if (event.animationName !== 'story-fill' || !viewer.open || !event.target.matches('.current')) return;
    if (position < cards.length-1) step(true);
    else el('pause').hidden = true;
  });
  el('change').onclick = () => viewer.close();
  viewer.onclose = () => {
    start = null;
    request?.abort();
    history.replaceState(null,'',location.pathname);
    document.body.classList.remove('watching');
    el('intro').hidden = false;
    picker.value = '';
    picker.focus();
  };
  let cards = [], position = 0, request;
  function render() {
    const localized = cardCopy.get(cards[position])?.[language.value];
    const [tag,title,tip] = localized || cards[position];
    const seconds = Math.max(10, Math.ceil((title+' '+tip).split(/\s+/).length / 3));
    viewer.style.setProperty('--duration',seconds+'s');
    el('pause').hidden = false;
    syncPlayback();
    viewer.dataset.tone = position % 4;
    el('progress').replaceChildren(...cards.map((_,i) => {
      const segment = node('span','');
      segment.className = i < position ? 'done' : i === position ? 'current' : '';
      return segment;
    }));
    const orbit = el('orbit');
    orbit.replaceChildren();
    for (let i=0;i<12;i++) {
      const ring = document.createElementNS(orbit.namespaceURI,'ellipse');
      ring.setAttribute('rx', 42 + (position % 3)*23);
      ring.setAttribute('ry', 148);
      ring.setAttribute('transform','rotate('+ i*(12+(position%4)*2) +')');
      orbit.append(ring);
    }
    deck.scrollTop = 0;
    const story = node('div','');
    story.id = 'story';
    if (localized || guides[picker.value]) story.translate = false;
    story.append(node('b',tag),node('h2',title),node('p',tip));
    el('story').replaceWith(story);
    el('back').disabled = position === 0;
    el('count').textContent = (position+1) + ' / ' + cards.length;
    el('next').textContent = position === cards.length-1 ? 'Replay ↻' : 'Next →';
    el('controls').hidden = false;
  }
  function show(data,note) {
    cards = data;
    const previous = parseInt(sessionStorage.getItem('diri-card'),10);
    sessionStorage.removeItem('diri-card');
    position = previous>0 && previous<=cards.length ? previous-1 : 0;
    el('status').textContent = note;

    el('policies').replaceChildren(...cards.map(card => {
      const [tag,title,tip] = cardCopy.get(card)?.[language.value] || card;
      const [,,,detail,url] = card;
      const section = node('section','');
      const preview = node('div','');
      if (cardCopy.has(card)) preview.translate = false;
      preview.append(node('b',tag),node('h3',title),node('p',tip));
      section.append(preview,node('p',detail));
      if (url) {
        const link = node('a',guides[picker.value] ? 'Read source ↗' : 'Check source ↗');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        section.append(link);
      }
      return section;
    }));
    const documents = {
      KE: [['Kenya · Data Protection Act 2019','https://www.odpc.go.ke/wp-content/uploads/2024/02/TheDataProtectionAct__No24of2019.pdf']],
      UG: [
        ['Data Protection and Privacy Act 2019','assets/uganda/privacy-act-2019.pdf'],
        ['Data Protection and Privacy Regulations 2021',rules],
        ['Children (Amendment) Act 2016','assets/uganda/children-amendment-2016.pdf'],
        ['Children (Amendment) Act 2024','assets/uganda/children-amendment-2024.pdf'],
        ['E-Safety Education Toolkit for Young People in Uganda','assets/uganda/youth-e-safety.pdf']
      ]
    };
    const readers = document.createDocumentFragment();
    for (const [title,url] of documents[picker.value] || []) {
      const documentView = node('details','');
      const source = node('a','Open PDF separately ↗');
      source.href = url;
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      documentView.append(node('summary',title),source);
      documentView.ontoggle = () => {
        if (!documentView.open || documentView.querySelector('iframe')) return;
        const frame = document.createElement('iframe');
        frame.title = title;
        frame.referrerPolicy = 'no-referrer';
        frame.src = url;
        documentView.append(frame);
      };
      readers.append(documentView);
    }
    el('policies').prepend(readers);
    render();
  }
  // Resolve the story text before starting the timer on live country guides.
  async function showLive(data,note,signal) {
    const lang = language.value;
    if (lang !== 'en') {
      el('status').textContent = 'Translating cards…';
      try {
        const strings = data.flatMap(card => card.slice(0,3));
        const response = await fetch('/api/translate',{
          method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({lang,strings}),signal:AbortSignal.any([signal,AbortSignal.timeout(25000)])
        });
        if (!response.ok) throw Error();
        const translated = (await response.json()).strings;
        if (translated.length !== strings.length) throw Error();
        data.forEach((card,i)=>cardCopy.set(card,{[lang]:translated.slice(i*3,i*3+3)}));
      } catch {
        note += ' Translation unavailable. Showing English.';
      }
    }
    if (!signal.aborted) show(data,note);
  }
  async function choose(code) {
    dismiss();
    request?.abort();
    request = new AbortController();
    const signal = request.signal;
    if (!codes.includes(code)) return location.replace('compass.html');
    picker.value = code;
    el('intro').hidden = true;
    document.body.classList.add('watching');
    manualPause = false;
    el('pause').hidden = true;
    viewer.showModal();
    el('progress').replaceChildren();
    el('count').textContent = '';
    viewer.dataset.tone = 0;
    window.scrollTo(0,0);
    history.replaceState(null,'','?country=' + code);
    el('place').replaceChildren(flag(code),regions.of(code));

    el('controls').hidden = true;
    cards = [];
    if (guides[code]) return show(guides[code], 'DIRI Compass • 16 December 2026');
    el('story').textContent = 'Looking for local guidance…';
    el('status').textContent = 'Searching for sources…';
    try {
      const res = await fetch('/api/compass?country=' + code,{signal});
      if (!res.ok) throw Error();
      const data = await res.json();
      if (!signal.aborted) return showLive(data.cards,'AI summary • Check each source before relying on it.',signal);
    } catch {
      if (signal.aborted) return;
      return showLive([['General safety','Ask before sharing.', 'Check with people before posting their photos or location.', 'Remove personal details from pictures and check the audience settings.'],
        ['General safety','Keep a record.', 'If someone misuses your information, save the date, messages and links privately.', 'Use the reporting tools on the service. Seek local advice on your rights.']], 'Local rules unavailable. These are general tips only.',signal);
    }
  }
  el('next').onclick = () => { position = (position+1)%cards.length; render(); };
  el('back').onclick = () => { if (position) { position--; render(); } };
  function step(forward) {
    if (cards.length) el(forward ? 'next' : 'back').click();
  }
  viewer.addEventListener('keydown', event => {
    if (event.target === language) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(event.key === 'ArrowRight');
    }
  });
  deck.oncontextmenu = event => event.preventDefault();
  deck.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0 || !cards.length) return;
    start = event;
    deck.setPointerCapture(event.pointerId);
    syncPlayback();
  };
  deck.onpointerup = event => {
    if (!start || event.pointerId !== start.pointerId) return;
    const dx = event.clientX-start.clientX, dy = event.clientY-start.clientY;
    const held = event.timeStamp-start.timeStamp >= 250;
    start = null;
    syncPlayback();
    if (Math.abs(dx) > Math.max(50,Math.abs(dy))) step(dx<0);
    else if (!held && Math.hypot(dx,dy)<16) step(event.clientX >= innerWidth/2);
  };
  deck.onlostpointercapture = deck.onpointercancel = event => {
    if (start?.pointerId !== event.pointerId) return;
    start = null;
    syncPlayback();
  };
  const code = new URLSearchParams(location.search).get('country');
  if (codes.includes(code)) choose(code);
})();
