/* Homepage and Projects: open a figure larger in a dialog. Without JavaScript the link opens the image itself. */
(function () {
  var d = document.getElementById('zoom'); if (!d || !d.showModal) return;
  var img = d.querySelector('img'), cap = document.getElementById('zoom-cap');
  document.querySelectorAll('[data-zoom]').forEach(function (a) {
    a.setAttribute('role', 'button'); a.setAttribute('aria-haspopup', 'dialog');
    var open = function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      var pic = a.querySelector(document.documentElement.dataset.theme === 'dark' ? '.on-dark' : '.on-light') || a.querySelector('img');
      img.src = pic.src; img.classList.toggle('is-photo', !/\.svg$/.test(pic.src));
      img.style.setProperty('--w', pic.naturalWidth * 1.5 + 'px');
      img.alt = a.getAttribute('aria-label').replace('Enlarge figure: ', '');
      cap.textContent = a.dataset.cap || a.parentNode.querySelector('figcaption').textContent; d.showModal();
    };
    a.addEventListener('click', open);
    a.addEventListener('keydown', function (e) { if (e.key === ' ') open(e); });
  });
  d.addEventListener('click', function (e) { if (e.target === d || e.target.className === 'zoom__x') d.close(); });
})();
