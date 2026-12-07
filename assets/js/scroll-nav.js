(function () {
  'use strict';

  // Izbornik je sticky (style.css): skriva se pri scrollu prema dolje, vraća pri scrollu prema gore,
  // a blizu vrha stranice uvijek je vidljiv.

  var shell = document.querySelector('.s1');
  if (!shell) return;

  var lastScrollY = window.scrollY || 0;
  var ticking = false;

  function setHidden(hidden) {
    shell.classList.toggle('is-hidden', hidden);
  }

  function update() {
    ticking = false;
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

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pageshow', update);
  window.addEventListener('scrollend', update);
})();
