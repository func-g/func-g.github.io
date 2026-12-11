(() => {
  'use strict';
  const p = window.PROJECT;
  if (!p) return;
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  // Text is inserted as textContent so paper titles and author names need no HTML escaping.
  document.querySelectorAll('[data-project]').forEach(node => {
    const value = p[node.dataset.project];
    if (typeof value === 'string') node.textContent = value;
  });
  if (!p.draft) document.querySelectorAll('[data-draft]').forEach(node => node.remove());
  document.title = p.title;
  document.querySelector('meta[name="description"]').content = p.description;

  p.authors.forEach(author => {
    const item = make(author.url ? 'a' : 'span', '', author.name);
    if (author.url) { item.href = author.url; item.target = '_blank'; item.rel = 'noopener noreferrer'; }
    if (author.marker) item.append(make('sup', '', author.marker));
    document.querySelector('#authors').append(item);
  });
  const icons = {
    paper: '<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8"/>',
    code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
    play: '<circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4z"/>',
    file: '<path d="M5 2h10l4 4v16H5zM8 11h8M8 15h8M8 19h5"/>'
  };
  p.resources.forEach((resource, index) => {
    const link = make(resource.url ? 'a' : 'span', `resource-link${resource.url && index === 0 ? ' primary' : ''}${resource.url ? '' : ' unavailable'}`);
    link.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[resource.icon] || icons.file}</svg>`;
    link.append(make('span', '', resource.label));
    if (resource.url) {
      link.href = resource.url;
      if (!resource.url.startsWith('#')) { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
    } else { link.append(make('small', '', 'Coming soon')); }
    document.querySelector('#resource-links').append(link);
  });

  // These illustrations are layout artwork, not experimental images or results.
  const toolPaths = {
    scoop: '<path class="solid" d="M78 100q-20-14-29 1t10 26q18 8 29-7l54-63-9-7z"/><path d="m147 65 11-11 9 8-51 60q-8 15-28 10t-12-22q8-8 21-4z"/>',
    sweep: '<path class="solid" d="m55 107 13-23 47 26-13 23z"/><path d="m89 96 34-61m-57 77 8-16m1 21 8-17m1 22 8-17m1 22 8-17m57-7 13-23 27 16-14 22zM173 91l26-51"/>',
    pour: '<path class="solid" d="m71 58 43 13-18 57-40-13z"/><path d="m109 83 14 3q16 10-1 23l-18-5m47-11 26-14 22 39-26 15zM174 85l-7-15 12-6 13 23"/><path class="dash" d="M92 134q13 16 31 12m57-9q-17 15-31 10"/>',
    scrape: '<path class="solid" d="m53 110 35-28 24 26-35 28z"/><path d="m99 92 38-53 9 7-37 56m44 14 37-29 8 14-35 28zM176 96l-8-51 11-2 9 46"/>',
    hook: '<path d="m71 44-16 69q-3 25 19 25t23-26m73-69-7 72 25 10 16-24"/><path class="solid" d="m113 124 20-8 13 25-23 8z"/><path class="dash" d="m103 111 36-8"/>',
    sequence: '<path class="solid" d="m54 105 16-23 33 17-15 26z"/><path d="m86 90 18-41m41 54 20-28 18 12-17 30zM174 80l20-28"/><path class="dash" d="M107 120h35m-7-6 7 6-7 6"/><circle cx="62" cy="145" r="3"/><circle cx="76" cy="151" r="3"/><circle cx="90" cy="142" r="3"/>'
  };
  const grid = document.querySelector('#experiment-grid');
  function mountMedia(slot, config) {
    if (!config.src) return;
    const video = make('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.hidden = true;
    video.setAttribute('aria-label', config.label || `${config.title} experiment video`);
    if (config.poster) video.poster = config.poster;
    let note;
    video.addEventListener('loadedmetadata', () => {
      video.hidden = false;
      slot.classList.add('media-ready');
      if (note) note.remove();
    });
    video.addEventListener('error', () => {
      video.hidden = true;
      slot.classList.remove('media-ready');
      // Missing files keep the designed placeholder. Decode errors explain recovery.
      if (video.error && video.error.code === 3 && !note) {
        note = make('p', 'media-loading-note', 'This video could not be decoded. Use an H.264 MP4.');
        slot.append(note);
      }
    });
    video.addEventListener('play', () => {
      document.querySelectorAll('video').forEach(other => { if (other !== video) other.pause(); });
    });
    video.src = config.src;
    slot.append(video);
  }
  const overview = document.querySelector('[data-media="overview"]');
  overview.id = 'overview-video';
  mountMedia(overview, p.overview);

  p.experiments.forEach((experiment, index) => {
    const card = make('article', `experiment-card ${experiment.accent || 'sage'}`);
    card.dataset.category = experiment.category;
    const media = make('div', 'media-slot experiment-media');
    const placeholder = make('div', 'media-placeholder experiment-placeholder');
    const meta = make('div', 'clip-meta');
    meta.append(make('span', '', `EXP. ${String(index + 1).padStart(2, '0')}`), make('span', '', 'VIDEO PLACEHOLDER'));
    placeholder.append(meta);
    const drawing = make('div', 'tool-art');
    drawing.innerHTML = `<svg viewBox="0 0 250 170" class="tool-art" aria-hidden="true"><ellipse class="faint" cx="125" cy="145" rx="90" ry="10"/><path class="faint" d="M25 145h200"/>${toolPaths[experiment.tool] || toolPaths.scoop}</svg>`;
    placeholder.append(drawing, make('div', 'placeholder-caption', 'Your experiment video here'));
    media.append(placeholder);
    const title = make('h3', '', experiment.title);
    title.append(make('span', '', '↗'));
    const tags = make('div', 'card-tags');
    (experiment.tags || []).forEach(tag => tags.append(make('span', '', tag)));
    card.append(media, title, make('p', '', experiment.description), tags);
    grid.append(card);
    mountMedia(media, experiment);
  });
  const categories = p.categories || ['All experiments', ...new Set(p.experiments.map(x => x.category))];
  categories.forEach((category, index) => {
    const button = make('button', 'filter', category);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(index === 0));
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      let count = 0;
      grid.querySelectorAll('.experiment-card').forEach(card => {
        card.hidden = index !== 0 && card.dataset.category !== category;
        if (!card.hidden) count++;
        else card.querySelectorAll('video').forEach(video => video.pause());
      });
      updateCount(count);
    });
    document.querySelector('#filters').append(button);
  });
  function updateCount(count) { document.querySelector('#experiment-count').textContent = `${String(count).padStart(2, '0')} EXPERIMENT${count === 1 ? '' : 'S'}`; }
  updateCount(p.experiments.length);
  p.methodSteps.forEach((step, index) => {
    const item = make('div', 'method-step');
    item.append(make('span', 'step-number', `${String(index + 1).padStart(2, '0')}.`), make('h3', '', step.title), make('p', '', step.text));
    document.querySelector('#method-steps').append(item);
  });
  if (p.methodImage) {
    const image = make('img');
    image.src = p.methodImage;
    image.alt = p.methodImageAlt;
    image.addEventListener('load', () => document.querySelector('#method-image-slot').replaceChildren(image));
  }
  const heading = make('tr');
  p.results.columns.forEach(label => { const th = make('th', '', label); th.scope = 'col'; heading.append(th); });
  document.querySelector('#results-head').append(heading);
  p.results.rows.forEach(row => {
    const tr = make('tr', row.highlight ? 'highlight-row' : '');
    const label = make('th', '', row.label); label.scope = 'row';
    tr.append(label);
    row.values.forEach(value => tr.append(make('td', '', String(value))));
    document.querySelector('#results-body').append(tr);
  });
  const hasResults = p.results.rows.some(row => row.values.some(value => !['', '—', '-', 'TBD'].includes(String(value))));
  if (hasResults) {
    document.querySelector('caption span')?.remove();
    document.querySelector('.data-note')?.remove();
  }
  document.querySelector('#bibtex').textContent = p.bibtex;
  const copy = document.querySelector('#copy-citation');
  copy.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(p.bibtex);
      status.textContent = 'Citation copied.';
      copy.textContent = '✓ Copied';
      setTimeout(() => { copy.textContent = '▢ Copy citation'; status.textContent = ''; }, 2500);
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('#bibtex'));
      selection.removeAllRanges(); selection.addRange(range);
      status.textContent = 'Citation selected. Press Ctrl+C (or ⌘C) to copy.';
    }
  });
})();
