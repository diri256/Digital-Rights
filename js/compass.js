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
  el('change').onclick = () => {
    request?.abort();
    history.replaceState(null,'',location.pathname);
    el('experience').hidden = el('library').hidden = true;
    el('intro').hidden = false;
    picker.value = '';
    picker.focus();
  };
  let cards = [], position = 0, request;
  function render() {
    const [tag,title,tip] = cards[position];
    deck.dataset.tone = position % 4;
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
    el('library').hidden = false;
    el('policies').replaceChildren(...cards.map(([tag,title,tip,detail,url]) => {
      const section = node('section','');
      section.append(node('b',tag),node('h3',title),node('p',tip),node('p',detail));
      if (url) {
        const link = node('a',guides[picker.value] ? 'Official guidance ↗' : 'Check source ↗');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        section.append(link);
      }
      return section;
    }));
    if (guides[picker.value]) {
      const kenya = picker.value === 'KE';
      const title = kenya ? 'Kenya · Data Protection Act 2019' : 'Uganda · Data Protection and Privacy Regulations 2021';
      const url = kenya ? 'https://www.odpc.go.ke/wp-content/uploads/2024/02/TheDataProtectionAct__No24of2019.pdf' : guides.UG[0][4];
      const documentView = node('details','');
      const source = node('a','Open official PDF separately ↗');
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
      el('policies').prepend(documentView);
    }
    render();
  }
  async function choose(code) {
    request?.abort();
    request = new AbortController();
    const signal = request.signal;
    if (!codes.includes(code)) return location.replace('compass.html');
    picker.value = code;
    el('intro').hidden = true;
    el('experience').hidden = false;
    el('deck').focus({preventScroll:true});
    window.scrollTo(0,0);
    history.replaceState(null,'','?country=' + code);
    el('place').replaceChildren(flag(code),regions.of(code));
    el('library').open = false;
    el('library').hidden = true;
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
  let start;
  deck.addEventListener('touchstart', e => { start = e.touches[0]; },{passive:true});
  deck.addEventListener('touchend', e => {
    const end = e.changedTouches[0], dx = end.clientX-start.clientX;
    if (cards.length && Math.abs(dx)>Math.max(55,Math.abs(end.clientY-start.clientY))) el(dx<0?'next':'back').click();
  });
  picker.onchange = () => choose(picker.value);
  const code = new URLSearchParams(location.search).get('country');
  if (codes.includes(code)) choose(code);
})();
