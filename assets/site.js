/* Opens and closes the navigation on narrow screens. */
(function () {
  var button = document.querySelector('.menu');
  var nav = document.getElementById('sitenav');
  if (!button || !nav) return;
  function set(open) {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  button.addEventListener('click', function () { set(!nav.classList.contains('open')); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); button.focus(); }
  });
})();
