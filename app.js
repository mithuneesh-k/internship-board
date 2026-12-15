(() => {
  const $ = (id) => document.getElementById(id);
  const els = {
    form: $('filters'), q: $('q'), domain: $('domain'), mode: $('mode'), sort: $('sort'),
    list: $('list'), count: $('count'), empty: $('empty'), error: $('error'), loading: $('loading'),
    dialog: $('details'), dTitle: $('d-title'), dMeta: $('d-meta'), dSummary: $('d-summary'), dSkills: $('d-skills')
  };
  let internships = [];
  let lastTrigger = null;

  const fmtDate = (iso) =>
    new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  async function load() {
    els.error.hidden = true; els.empty.hidden = true; els.loading.hidden = false; els.list.replaceChildren();
    els.count.textContent = '';
    try {
      const res = await fetch('data.json');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error('Bad data');
      internships = data;
      fillDomains();
      render();
    } catch (err) {
      console.error(err);
      els.error.hidden = false;
      els.count.textContent = 'Internships failed to load.';
    } finally {
      els.loading.hidden = true;
    }
  }

  function fillDomains() {
    const current = els.domain.value;
    els.domain.length = 1;
    [...new Set(internships.map((i) => i.domain))].sort().forEach((d) => els.domain.add(new Option(d, d)));
    els.domain.value = current;
  }

  function filtered() {
    const q = els.q.value.trim().toLowerCase();
    const out = internships.filter((i) =>
      (!els.domain.value || i.domain === els.domain.value) &&
      (!els.mode.value || i.mode === els.mode.value) &&
      (!q || [i.title, i.company, i.domain, ...i.skills].join(' ').toLowerCase().includes(q))
    );
    out.sort(els.sort.value === 'title'
      ? (a, b) => a.title.localeCompare(b.title)
      : (a, b) => a.deadline.localeCompare(b.deadline));
    return out;
  }

  function card(i) {
    const li = document.createElement('li');
    const art = document.createElement('article');
    art.className = 'card';
    art.setAttribute('aria-labelledby', 't' + i.id);

    const h = document.createElement('h2'); h.id = 't' + i.id; h.textContent = i.title;
    const c = document.createElement('p'); c.className = 'company'; c.textContent = i.company;

    const meta = document.createElement('ul'); meta.className = 'meta'; meta.setAttribute('aria-label', 'Details');
    [i.domain, i.mode + ' · ' + i.location, i.duration, i.stipend].forEach((t) => {
      const m = document.createElement('li'); m.textContent = t; meta.append(m);
    });

    const d = document.createElement('p'); d.className = 'deadline';
    d.append('Apply by ');
    const time = document.createElement('time'); time.dateTime = i.deadline; time.textContent = fmtDate(i.deadline);
    d.append(time);

    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn secondary'; btn.textContent = 'View details';
    btn.setAttribute('aria-label', 'View details for ' + i.title + ' at ' + i.company);
    btn.addEventListener('click', () => openDetails(i, btn));

    art.append(h, c, meta, d, btn);
    li.append(art);
    return li;
  }

  function render() {
    const items = filtered();
    els.list.replaceChildren(...items.map(card));
    els.empty.hidden = items.length > 0;
    els.count.textContent = items.length === 1 ? '1 internship found' : items.length + ' internships found';
  }

  function openDetails(i, trigger) {
    lastTrigger = trigger;
    els.dTitle.textContent = i.title + ' · ' + i.company;
    els.dMeta.textContent = [i.domain, i.mode, i.location, i.duration, i.stipend].join(' · ') + ' · Apply by ' + fmtDate(i.deadline);
    els.dSummary.textContent = i.summary;
    els.dSkills.textContent = 'Skills: ' + i.skills.join(', ');
    els.dialog.showModal();
  }
  els.dialog.addEventListener('close', () => lastTrigger && lastTrigger.focus());

  els.form.addEventListener('input', render);
  els.form.addEventListener('submit', (e) => e.preventDefault());
  els.form.addEventListener('reset', () => setTimeout(render));
  $('empty-reset').addEventListener('click', () => { els.form.reset(); els.q.focus(); });
  $('retry').addEventListener('click', load);
  // Esc clears the search box when it has text
  els.q.addEventListener('keydown', (e) => { if (e.key === 'Escape' && els.q.value) { els.q.value = ''; render(); } });

  load();
})();
