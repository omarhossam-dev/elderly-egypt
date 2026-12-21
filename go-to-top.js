const btn = document.querySelector('[data-gtt]');

if (btn) {
  const SHOW_AFTER = 320;
  let ticking = false;

  const toggleVisibility = () => {
    const y = window.scrollY;
    btn.classList.toggle('is-visible', y > SHOW_AFTER);
  };

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        toggleVisibility();
        ticking = false;
      });
      ticking = true;
    }
  };

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const firstFocusable = document.querySelector('a, button, input, select, textarea, [tabindex]');
    if (firstFocusable) {
      firstFocusable.focus({ preventScroll: true });
    } else {
      document.body.focus({ preventScroll: true });
    }
  };

  btn.addEventListener('click', scrollToTop);
  window.addEventListener('scroll', onScroll, { passive: true });

  toggleVisibility();
}