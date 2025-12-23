// Simple JavaScript for interactive features
document.addEventListener('DOMContentLoaded', () => {
  // Header, menu and dropdown
  const header = document.querySelector('header');
  const menuBtn = document.querySelector('.menu-btn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuBtn && mobileMenu) {
    const toggleMenu = () => {
      const isOpen = mobileMenu.classList.toggle('active');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    };
    menuBtn.addEventListener('click', toggleMenu);

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileMenu.classList.contains('active')) return;
      const withinMenu = mobileMenu.contains(e.target);
      const withinBtn = menuBtn.contains(e.target);
      if (!withinMenu && !withinBtn) {
        mobileMenu.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Smooth scrolling for nav links
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu after navigation
        if (mobileMenu?.classList.contains('active')) {
          mobileMenu.classList.remove('active');
          menuBtn?.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Header scroll effect
  const applyHeaderStyle = () => {
    if (!header) return;
    if (window.scrollY > 50) {
      header.style.background = 'rgba(255, 255, 255, 0.98)';
      header.style.backdropFilter = 'blur(20px)';
      header.style.boxShadow = '0 6px 18px rgba(0,0,0,.05)';
    } else {
      header.style.background = 'rgba(255, 255, 255, 0.95)';
      header.style.backdropFilter = 'blur(20px)';
      header.style.boxShadow = 'none';
    }
  };
  applyHeaderStyle();
  window.addEventListener('scroll', applyHeaderStyle, { passive: true });

  // IntersectionObserver animations
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  const animatedCards = document.querySelectorAll('.category-card, .step-card, .testimonial-card');
  animatedCards.forEach(card => {
    // Initial state set in CSS; ensure it's applied if CSS loads late
    card.style.opacity = card.style.opacity || '0';
    card.style.transform = card.style.transform || 'translateY(20px)';
    observer.observe(card);
  });

  // Button hover micro-interactions (non-conflicting with CSS hover)
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('mouseenter', () => { btn.style.transform = 'translateY(-2px)'; });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    btn.addEventListener('blur', () => { btn.style.transform = ''; });
  });

  // Cart
  document.querySelector('.cart-btn')?.addEventListener('click', () => {
    alert('Cart functionality would be implemented here!');
  });

  // Order buttons
  const orderButtons = [
    ...document.querySelectorAll('.btn-hero'),
    ...Array.from(document.querySelectorAll('.btn-primary')).filter(b => /order/i.test(b.textContent || ''))
  ];
  orderButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      alert('Order functionality would be implemented here!');
    });
  });

  // Category card click
  const categoryCards = document.querySelectorAll('.category-card');
  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const name = card.querySelector('.category-name')?.textContent?.trim() || 'this category';
      alert(`Browse ${name} restaurants would be implemented here!`);
    });
  });
});
