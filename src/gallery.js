(() => {
  const boxes = [...document.querySelectorAll('.fade-box .slides')];
  if (!boxes.length) return;

  // Random order without immediate repeats; reshuffled at the end of each round
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const DELAY = 4500;

  const shows = boxes.map((box, b) => {
    const imgs = [...box.querySelectorAll('img')];
    let order = shuffle(imgs.map((_, i) => i)), pos = 0;
    imgs.forEach(im => im.removeAttribute('loading'));
    imgs[order[0]].classList.add('on');
    const s = { imgs, current: () => order[pos], order: () => order.map(i => imgs[i]), paused: false };
    const next = () => {
      if (s.paused || imgs.length < 2) return;
      const prev = order[pos];
      if (++pos >= order.length) {
        order = shuffle(order);
        if (order[0] === prev) order.push(order.shift());
        pos = 0;
      }
      imgs[prev].classList.remove('on');
      imgs[order[pos]].classList.add('on');
    };
    // The second box starts half a cycle later so they don't change together
    setTimeout(() => setInterval(next, DELAY), b * DELAY / 2);
    return s;
  });

  // Lightbox: browse the photos of the clicked box, starting from the visible one
  const lb = document.querySelector('.lightbox');
  if (!lb) return;
  const big = lb.querySelector('img');
  let list = [], i = 0, owner = null;
  const show = n => { i = (n + list.length) % list.length; big.src = list[i].src; big.alt = list[i].alt; };
  boxes.forEach((box, b) => box.addEventListener('click', () => {
    owner = shows[b]; owner.paused = true;
    list = owner.order(); show(list.indexOf(owner.imgs[owner.current()]));
    lb.classList.add('open');
  }));
  const close = () => { lb.classList.remove('open'); if (owner) owner.paused = false; };
  lb.querySelector('.close').onclick = close;
  lb.querySelector('.prev').onclick = e => { e.stopPropagation(); show(i - 1); };
  lb.querySelector('.next').onclick = e => { e.stopPropagation(); show(i + 1); };
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();
