(function () {
  'use strict';

  var shell = document.querySelector('.s1');
  if (!shell) return;

  var lastScrollY = window.scrollY || window.pageYOffset || 0;
  var isHidden = false;
  var ticking = false;

  function setOffset() {
    document.documentElement.style.setProperty('--site-header-offset', shell.getBoundingClientRect().height + 'px');
  }

  function showShell() {
    if (isHidden) {
      shell.classList.remove('is-hidden');
      isHidden = false;
    }
  }

  function hideShell() {
    if (!isHidden) {
      shell.classList.add('is-hidden');
      isHidden = true;
    }
  }

  function update() {
    var currentY = window.scrollY || window.pageYOffset || 0;

    // Blizu vrha izbornik je uvijek vidljiv (i nakon refresha / vraćanja scrolla)
    if (currentY <= shell.offsetHeight) {
      showShell();
    } else if (currentY > lastScrollY + 4) {
      hideShell();
    } else if (currentY < lastScrollY - 4) {
      showShell();
    }

    lastScrollY = currentY;
    ticking = false;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  setOffset();
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', setOffset);
  // Visina izbornika se mijenja nakon učitavanja fonta / prelamanja navigacije – prati je
  if ('ResizeObserver' in window) new ResizeObserver(setOffset).observe(shell);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setOffset);
  window.addEventListener('load', function () { setOffset(); update(); });
  // iOS nakon refresha/vraćanja scrolla ne mora poslati zadnji scroll event
  window.addEventListener('pageshow', update);
  window.addEventListener('scrollend', update);
})();
