{/* <script> */}
    // ─── Mobile nav ──────────────────────────────────────────────
    const toggle   = document.getElementById('mobileToggle');
    const menu     = document.getElementById('mobileMenu');
    const closeBtn = document.getElementById('mobileClose');

    toggle.addEventListener('click', () => menu.classList.add('open'));
    closeBtn.addEventListener('click', () => menu.classList.remove('open'));
    document.querySelectorAll('.mobile-link').forEach(l =>
      l.addEventListener('click', () => menu.classList.remove('open'))
    );

    // ─── FAQ accordion ───────────────────────────────────────────
    document.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    });

    // ─── Scroll reveal ───────────────────────────────────────────
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // ─── Contact form (simulation) ───────────────────────────────
    document.getElementById('contactForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const success = document.getElementById('contactSuccess');
      success.style.display = 'block';
      e.target.querySelectorAll('input, textarea, select, button').forEach(el => el.disabled = true);
      setTimeout(() => success.style.display = 'none', 6000);
    });
//   </script>