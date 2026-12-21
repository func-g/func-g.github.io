(() => {
  'use strict';
  const taskButtons = Array.from(document.querySelectorAll('[data-task]'));
  const levelButtons = Array.from(document.querySelectorAll('[data-level]'));
  const gallery = document.querySelector('#video-gallery');
  const label = document.querySelector('#selection-label');
  const clips = window.EXPERIMENT_VIDEOS;
  if (!gallery || !clips) return;
  let task = 'pour';
  let level = '1';

  function render() {
    const taskName = taskButtons.find(button => button.dataset.task === task).textContent;
    taskButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.task === task)));
    levelButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.level === level)));
    label.textContent = `${taskName} · Level ${level}`;
    gallery.setAttribute('aria-label', `${taskName}, Level ${level} experiment videos`);
    // Stop the previous clips before changing the selected task or difficulty.
    gallery.querySelectorAll('video').forEach(video => video.pause());
    gallery.replaceChildren();
    const items = clips[task]?.[level] || [];
    gallery.classList.toggle('multiple-videos', items.length > 1);
    if (!items.length) {
      const empty = document.createElement('p');
      empty.className = 'video-message';
      empty.textContent = 'Videos will be added soon.';
      gallery.append(empty);
    }
    items.forEach((clip, index) => {
      const figure = document.createElement('figure');
      figure.className = 'video-item';
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.loop = true;
      video.muted = true;
      video.preload = 'metadata';
      video.src = clip.src;
      if (clip.poster) video.poster = clip.poster;
      video.setAttribute('aria-label', `${taskName}, Level ${level}, video ${index + 1}`);
      let usedPlaceholderFallback = false;
      video.addEventListener('play', () => {
        gallery.querySelectorAll('video').forEach(other => { if (other !== video) other.pause(); });
      });
      video.addEventListener('error', () => {
        if (!usedPlaceholderFallback && clip.src !== 'assets/videos/button-act.mp4') {
          usedPlaceholderFallback = true;
          video.src = 'assets/videos/button-act.mp4';
          video.load();
          return;
        }
        if (figure.querySelector('.video-message')) return;
        const message = document.createElement('p');
        message.className = 'video-message';
        message.textContent = 'This video could not be loaded. Please try again later.';
        message.setAttribute('role', 'status');
        figure.append(message);
      });
      figure.append(video);
      if (clip.caption) {
        const caption = document.createElement('figcaption');
        caption.textContent = clip.caption;
        figure.append(caption);
      }
      gallery.append(figure);
    });
  }
  taskButtons.forEach(button => button.addEventListener('click', () => {
    if (task === button.dataset.task) return;
    task = button.dataset.task;
    render();
  }));
  levelButtons.forEach(button => button.addEventListener('click', () => {
    if (level === button.dataset.level) return;
    level = button.dataset.level;
    render();
  }));
  render();
})();
