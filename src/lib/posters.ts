/** Click-to-play for official YouTube posters + image fallback; click-to-load for Instagram embeds. */
export function initPosters() {
  document.querySelectorAll<HTMLElement>('[data-poster]').forEach((el) => {
    const btn = el.querySelector<HTMLButtonElement>('.poster__btn');
    const img = el.querySelector<HTMLImageElement>('.poster__img');
    if (!btn) return;
    // Failures are caught by the inline onerror; here we only catch YouTube's 120×90 "no thumbnail" placeholder.
    // (`complete` can be true for lazy images that have not started loading, so never treat width 0 as a failure here.)
    const check = () => { if (img && img.naturalWidth > 0 && img.naturalWidth <= 120) el.classList.add('is-fallback'); };
    if (img) { if (img.complete && img.naturalWidth > 0) check(); else img.addEventListener('load', check, { once: true }); }
    btn.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(el.dataset.poster!)}?autoplay=1&rel=0`;
      f.title = el.dataset.title || 'Vidéo YouTube';
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      el.classList.add('is-playing');
      btn.replaceWith(f);
      f.focus();
    });
  });
  document.querySelectorAll<HTMLElement>('[data-ig]').forEach((el) => {
    const btn = el.querySelector<HTMLButtonElement>('button');
    btn?.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.instagram.com/p/${encodeURIComponent(el.dataset.ig!)}/embed/`;
      f.title = `Publication Instagram officielle de othmane_svt : ${el.dataset.label}`;
      f.loading = 'lazy';
      f.setAttribute('scrolling', 'no');
      el.classList.add('is-loaded');
      btn.replaceWith(f);
      f.focus();
    });
  });
}
