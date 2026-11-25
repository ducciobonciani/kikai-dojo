(() => {
  const imgs = [...document.querySelectorAll('.gallery img')];
  const box = document.querySelector('.lightbox');
  if (!box || !imgs.length) return;
  const big = box.querySelector('img');
  let i = 0;
  const show = n => { i = (n + imgs.length) % imgs.length; big.src = imgs[i].src; big.alt = imgs[i].alt; };
  imgs.forEach((im, n) => im.parentElement.addEventListener('click', () => { show(n); box.classList.add('open'); }));
  const close = () => box.classList.remove('open');
  box.querySelector('.close').onclick = close;
  box.querySelector('.prev').onclick = e => { e.stopPropagation(); show(i - 1); };
  box.querySelector('.next').onclick = e => { e.stopPropagation(); show(i + 1); };
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();
