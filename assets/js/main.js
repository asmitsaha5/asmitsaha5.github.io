(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme-toggle');
  var navBtn = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');

  function renderIcon() {
    themeBtn.textContent = root.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
  }

  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    renderIcon();
  });

  navBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    navBtn.setAttribute('aria-expanded', open);
  });

  renderIcon();
})();