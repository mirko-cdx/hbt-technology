/* Ersetzt jQuery, global.js und navigation.js des Themes Twenty Seventeen. */
(function () {
  var root = document.documentElement, body = document.body;
  root.classList.replace('no-js', 'js');
  if (!/iPad|iPhone|iPod/.test(navigator.userAgent)) root.classList.add('background-fixed');
  var header = document.querySelector('.custom-header'), branding = document.querySelector('.site-branding'),
      nav = document.querySelector('.navigation-top'), toggle = document.querySelector('.menu-toggle'),
      menu = document.querySelector('.main-navigation'), down = document.querySelector('.menu-scroll-down'),
      front = body.classList.contains('twentyseventeen-front-page');
  function adjust() {
    var desktop = getComputedStyle(toggle).display === 'none', h = nav.offsetHeight;
    branding.style.marginBottom = desktop && front ? h + 'px' : '0';
    header.style.marginBottom = desktop && !front ? h + 'px' : '0';
    var item = nav.querySelector('.menu-item'), fits = h <= item.offsetHeight * 2 + 40;
    var offset = header.clientHeight - (front ? h : 0);
    nav.classList.toggle('site-navigation-fixed', desktop && fits && window.scrollY >= offset);
  }
  toggle.addEventListener('click', function () {
    toggle.setAttribute('aria-expanded', String(menu.classList.toggle('toggled-on')));
  });
  if (down) down.addEventListener('click', function (e) {
    e.preventDefault();
    var y = document.getElementById('primary').getBoundingClientRect().top + window.scrollY - nav.offsetHeight;
    window.scrollTo({ top: y, behavior: 'smooth' });
  });
  window.addEventListener('scroll', adjust, { passive: true });
  window.addEventListener('resize', adjust);
  adjust();
  if (document.fonts) document.fonts.ready.then(adjust);
})();
