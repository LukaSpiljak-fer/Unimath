(function () {
  'use strict';

  var shell = document.querySelector('.s1');
  if (!shell) return;

  var lastScrollY = window.scrollY || window.pageYOffset || 0;
  var isHidden = false;
  var ticking = false;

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

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', update);
  // iOS nakon refresha/vraćanja scrolla ne mora poslati zadnji scroll event
  window.addEventListener('pageshow', update);
  window.addEventListener('scrollend', update);
})();
