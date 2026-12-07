(function () {
  'use strict';

  // Desktop: izbornik je sticky, skriva se pri scrollu prema dolje i vraća pri scrollu prema gore.
  // Mobitel (<= 860px): izbornik je običan dio stranice (vidi style.css) pa ova skripta ne radi ništa.

  var shell = document.querySelector('.s1');
  if (!shell) return;

  var desktop = window.matchMedia('(min-width: 861px)');
  var lastScrollY = 0;
  var ticking = false;

  function setHidden(hidden) {
    shell.classList.toggle('is-hidden', hidden);
  }

  function update() {
    ticking = false;
    if (!desktop.matches) {
      setHidden(false);
      return;
    }

    var y = window.scrollY || 0;
    if (y <= shell.offsetHeight) {
      setHidden(false);
    } else if (y > lastScrollY + 4) {
      setHidden(true);
    } else if (y < lastScrollY - 4) {
      setHidden(false);
    }
    lastScrollY = y;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  lastScrollY = window.scrollY || 0;
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pageshow', update);
  if (desktop.addEventListener) desktop.addEventListener('change', update);
})();
