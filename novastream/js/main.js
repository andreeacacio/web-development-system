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

  // Revelar elementos ao rolar (JS ativo: o CSS só esconde o conteúdo quando html.js estiver presente)
  document.documentElement.classList.add('js');
  const items = document.querySelectorAll('.reveal');
  items.forEach((el, i) => {
    const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains('reveal')) : [];
    const idx = siblings.indexOf(el);
    if (idx > 0 && idx < 4) el.classList.add(`reveal-delay-${idx}`);
  });
  if (typeof IntersectionObserver !== 'undefined') {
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
  // Limite de segurança: o que já estiver na tela aparece mesmo que o observador não dispare
  setTimeout(() => {
    items.forEach((el) => {
      if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('is-visible');
      }
    });
  }, 2500);

  // Carrossel
  const carousel = document.querySelector('.carousel');
  const step = () => carousel.clientWidth * 0.8;
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); carousel.scrollBy({ left: step(), behavior: 'smooth' }); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); carousel.scrollBy({ left: -step(), behavior: 'smooth' }); }
  });
  document.querySelectorAll('.carousel-controls [data-dir]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const dir = Number(btn.dataset.dir);
      carousel.scrollBy({ left: dir * (carousel.clientWidth * 0.8), behavior: 'smooth' });
    })
  );

  // Quem tem "reduzir movimento" ligado no sistema vê a página parada; este botão liga as animações
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduceMotion.matches) {
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'motion-toggle';
    toggle.setAttribute('aria-pressed', 'false');
    toggle.textContent = '▶ Ativar animações';
    toggle.addEventListener('click', () => {
      const on = document.documentElement.classList.toggle('force-motion');
      toggle.setAttribute('aria-pressed', String(on));
      toggle.textContent = on ? '❚❚ Pausar animações' : '▶ Ativar animações';
    });
    document.body.appendChild(toggle);
  }

  // Abre o letterbox e libera as animações de entrada
  // Usa só setTimeout: requestAnimationFrame para em abas ocultas e deixaria as barras do letterbox fixas
  setTimeout(() => document.body.classList.add('loaded'), 150);

  // Luz que segue o cursor
  document.addEventListener('pointermove', (e) => {
    const root = document.documentElement.style;
    root.setProperty('--mx', e.clientX + 'px');
    root.setProperty('--my', e.clientY + 'px');
  }, { passive: true });

  // Progresso do scroll
  const bar = document.querySelector('.progress-bar');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Pôsteres com inclinação 3D que acompanha o mouse
  document.querySelectorAll('.poster').forEach((p) => {
    p.addEventListener('pointermove', (e) => {
      const r = p.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      p.style.setProperty('--ry', `${x * 16}deg`);
      p.style.setProperty('--rx', `${-y * 16}deg`);
    });
    p.addEventListener('pointerleave', () => {
      p.style.setProperty('--rx', '0deg');
      p.style.setProperty('--ry', '0deg');
    });
  });

  // Rastreamento de cliques (envia para dataLayer do Google Tag Manager, se estiver instalado)
  document.querySelectorAll('[data-track]').forEach((el) =>
    el.addEventListener('click', () => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'cta_click', cta: el.dataset.track });
    })
  );

  // Grupos de suporte: cada card leva ao link do grupo preenchido em data-group-link
  document.querySelectorAll('[data-group-link]').forEach((a) => {
    const url = a.dataset.groupLink;
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  });

  // Mensagens do WhatsApp por plano: preencha WA_NUMBER com o número da empresa (DDI + DDD + número, só dígitos).
  // Enquanto estiver vazio, os botões usam o link original.
  const WA_NUMBER = '5587991126759';
  if (WA_NUMBER) {
    document.querySelectorAll('[data-wa-text]').forEach((a) => {
      a.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(a.dataset.waText)}`;
    });
  }

  // Fecha outros FAQs ao abrir um
  const faqs = document.querySelectorAll('.faq details');
  faqs.forEach((d) =>
    d.addEventListener('toggle', () => {
      if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
    })
  );
})();
