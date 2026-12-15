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
  codes.sort((a,b) => regions.of(a).localeCompare(regions.of(b))).forEach(code => picker.add(new Option(regions.of(code),code)));
  const viewer = el('experience');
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
    const [tag,title,tip] = cards[position];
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
      ring.setAttribute('transform','rotate('+ i*(12+position*2) +')');
      orbit.append(ring);
    }
    deck.scrollTop = 0;
    const story = node('div','');
    story.id = 'story';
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

    el('policies').replaceChildren(...cards.map(([tag,title,tip,detail,url]) => {
      const section = node('section','');
      section.append(node('b',tag),node('h3',title),node('p',tip),node('p',detail));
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
  async function choose(code) {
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
    if (guides[code]) return show(guides[code], 'Privacy guide • Sources checked 16 December 2026');
    el('story').textContent = 'Looking for local guidance…';
    el('status').textContent = 'Searching for sources…';
    try {
      const res = await fetch('/api/compass?country=' + code,{signal});
      if (!res.ok) throw Error();
      const data = await res.json();
      if (!signal.aborted) show(data.cards,'AI summary • Check each source before relying on it.');
    } catch {
      if (signal.aborted) return;
      show([['General safety','Ask before sharing.', 'Check with people before posting their photos or location.', 'Remove personal details from pictures and check the audience settings.'],
        ['General safety','Keep a record.', 'If someone misuses your information, save the date, messages and links privately.', 'Use the reporting tools on the service. Seek local advice on your rights.']], 'Local rules unavailable. These are general tips only.');
    }
  }
  el('next').onclick = () => { position = (position+1)%cards.length; render(); };
  el('back').onclick = () => { if (position) { position--; render(); } };
  function step(forward) {
    if (cards.length) el(forward ? 'next' : 'back').click();
  }
  viewer.addEventListener('keydown', event => {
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
  picker.onchange = () => choose(picker.value);
  const code = new URLSearchParams(location.search).get('country');
  if (codes.includes(code)) choose(code);
})();
