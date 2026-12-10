(() => {
  // Menu mobile
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      })
    );
  }

  // Revelar elementos ao rolar
  const items = document.querySelectorAll('.reveal');
  items.forEach((el, i) => {
    const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains('reveal')) : [];
    const idx = siblings.indexOf(el);
    if (idx > 0 && idx < 4) el.classList.add(`reveal-delay-${idx}`);
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-visible'));
  }

  // Carrossel
  const carousel = document.querySelector('.carousel');
  document.querySelectorAll('.carousel-controls [data-dir]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const dir = Number(btn.dataset.dir);
      carousel.scrollBy({ left: dir * (carousel.clientWidth * 0.8), behavior: 'smooth' });
    })
  );

  // Fecha outros FAQs ao abrir um
  const faqs = document.querySelectorAll('.faq details');
  faqs.forEach((d) =>
    d.addEventListener('toggle', () => {
      if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
    })
  );
})();
