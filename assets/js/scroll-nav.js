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

  // iOS nakon pull-to-refresh zna vratiti stranicu malo ispod vrha pa se pillovi
  // sakriju ispod izbornika. Ako smo jako blizu vrha (i nema #sidra), vrati na 0.
  var userScrolled = false;
  ['touchstart', 'wheel', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function () { userScrolled = true; }, { passive: true, once: true });
  });

  function snapNearTop() {
    if (location.hash || userScrolled) return;
    var y = window.scrollY || window.pageYOffset || 0;
    if (y > 0 && y < shell.offsetHeight * 2) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    update();
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', function () {
    snapNearTop();
    // iOS ponekad vraća scroll tek nakon load eventa
    setTimeout(snapNearTop, 150);
  });
  // iOS nakon refresha/vraćanja scrolla ne mora poslati zadnji scroll event
  window.addEventListener('pageshow', update);
  window.addEventListener('scrollend', update);
})();
