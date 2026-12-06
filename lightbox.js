// Powiększanie prac na tej samej stronie.
// Klik = duży obraz, strzałki = następny/poprzedni, Esc lub klik w tło = zamknij.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.work a[href$=".jpg"]'));
  if (!links.length) return;

  var box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.innerHTML =
    '<button class="lb-close" aria-label="Zamknij">✕</button>' +
    '<button class="lb-prev" aria-label="Poprzednie">←</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-next" aria-label="Następne">→</button>';
  document.body.appendChild(box);

  var img = box.querySelector('img');
  var cap = box.querySelector('figcaption');
  var current = 0;

  function show(i) {
    current = (i + links.length) % links.length;
    var link = links[current];
    var thumb = link.querySelector('img');
    var caption = link.parentNode.querySelector('figcaption');
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    cap.innerHTML = caption ? caption.innerHTML : '';
    cap.hidden = !caption;
    box.hidden = false;
    document.body.classList.add('lb-open');
  }
  function close() {
    box.hidden = true;
    img.removeAttribute('src');
    document.body.classList.remove('lb-open');
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      show(i);
    });
  });
  box.querySelector('.lb-close').addEventListener('click', close);
  box.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
