/**
 * Hanoi Editorial Website - Navigation & Header Behavior
 * Handles sticky header ivory state, mobile drawer, VI/EN switcher, and back-to-top.
 */

export function initNavigation() {
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const menuClose = document.querySelector('[data-menu-close]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');
  const backToTopBtn = document.querySelector('[data-back-to-top]');
  const langButtons = document.querySelectorAll('[data-lang-btn]');

  // 1. Sticky Header Scroll State & Back-to-Top Visibility
  const handleScrollState = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    if (header) {
      if (scrollY > 24) {
        header.classList.add('is-scrolled');
        header.classList.remove('is-transparent');
      } else {
        header.classList.remove('is-scrolled');
        if (header.hasAttribute('data-hero-transparent')) {
          header.classList.add('is-transparent');
        }
      }
    }

    if (backToTopBtn) {
      if (scrollY > 420) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    }
  };

  window.addEventListener('scroll', handleScrollState, { passive: true });
  handleScrollState();

  // 2. Back to Top Click Handler
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Mobile Drawer Open / Close with Keyboard Support
  const closeDrawer = () => {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  const openDrawer = () => {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (menuClose) {
    menuClose.addEventListener('click', closeDrawer);
  }

  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileDrawer?.classList.contains('is-open')) {
      closeDrawer();
      if (menuToggle instanceof HTMLElement) {
        menuToggle.focus();
      }
    }
  });

  // 4. Language Switcher UI (Persisted VI / EN Toggle)
  const applyLangState = (targetLang) => {
    langButtons.forEach((item) => {
      const isCurrent = item.getAttribute('data-lang-btn') === targetLang;
      item.classList.toggle('is-active', isCurrent);
      item.setAttribute('aria-pressed', String(isCurrent));
    });
    document.documentElement.setAttribute('data-ui-lang', targetLang);
    window.dispatchEvent(new CustomEvent('hanoi:lang-change', { detail: { lang: targetLang } }));
  };

  let savedLang = 'vi';
  try {
    const stored = window.localStorage.getItem('hanoi_editorial_lang');
    if (stored === 'en' || stored === 'vi') savedLang = stored;
  } catch {
    // Ignore storage access restrictions
  }
  if (savedLang === 'en') {
    applyLangState('en');
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang-btn');
      if (!targetLang) return;
      try {
        window.localStorage.setItem('hanoi_editorial_lang', targetLang);
      } catch {
        // Ignore storage errors
      }
      applyLangState(targetLang);
    });
  });
}
