document.documentElement.classList.add('js');

// Top bar: transparent over the hero, solid below it; highlight the current section
(() => {
  const top = document.querySelector('.top');
  const hero = document.querySelector('.hero');
  new IntersectionObserver(([e]) => top.classList.toggle('solid', !e.isIntersecting), { rootMargin: '-64px 0px 0px' }).observe(hero);
  const links = [...top.querySelectorAll('nav a')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => { const s = document.querySelector(a.hash); if (s) io.observe(s); });
})();

// Fade sections in as they scroll into view
(() => {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();

// Photo boxes: crossfade in random order; click opens the lightbox
(() => {
  const boxes = [...document.querySelectorAll('.slides')];
  if (!boxes.length) return;
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const DELAY = 4500;

  const shows = boxes.map((box, b) => {
    const imgs = [...box.querySelectorAll('img')];
    let order = shuffle(imgs.map((_, i) => i)), pos = 0;
    imgs[order[0]].classList.add('on');
    const s = { imgs, paused: false, current: () => imgs[order[pos]], list: () => order.map(i => imgs[i]) };
    const next = () => {
      if (s.paused || imgs.length < 2) return;
      const prev = order[pos];
      if (++pos >= order.length) { order = shuffle(order); if (order[0] === prev) order.push(order.shift()); pos = 0; }
      imgs[prev].classList.remove('on');
      imgs[order[pos]].classList.add('on');
    };
    setTimeout(() => setInterval(next, DELAY), b * DELAY / 2);
    return s;
  });

  const lb = document.querySelector('.lightbox');
  const big = lb.querySelector('img');
  let list = [], i = 0, owner = null;
  const show = n => { i = (n + list.length) % list.length; big.src = list[i].src; big.alt = list[i].alt; };
  boxes.forEach((box, b) => box.addEventListener('click', () => {
    owner = shows[b]; owner.paused = true;
    list = owner.list(); show(list.indexOf(owner.current()));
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
