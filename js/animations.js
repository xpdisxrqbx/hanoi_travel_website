/**
 * Hanoi Editorial Website - Scroll Choreography & Smooth Damped Sticker Motion
 * Continuously drives decorative stickers & gold line-art motifs in sync with page scroll.
 */

export function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('[data-reveal], [data-sticker]');
  const progressBar = document.querySelector('.scroll-progress__bar');
  const scrollStickers = Array.from(document.querySelectorAll('[data-scroll-sticker]'));

  // Immediate static visibility fallback when reduced motion is enabled
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // 1. Section Content & Decorative Sticker Entry Observer (Silky Directional Reveal)
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.02,
      rootMargin: '0px 0px 36px 0px',
    }
  );

  revealItems.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98 && rect.bottom > -20) {
      el.classList.add('is-visible');
    } else {
      observer.observe(el);
    }
  });

  // 2. Smooth Damped Scroll Physics for Stickers & Background Gold Motifs
  const stickerStates = scrollStickers.map((el) => ({
    el,
    moveX: Number(el.getAttribute('data-move-x') || '0'),
    moveY: Number(el.getAttribute('data-move-y') || '0'),
    moveRot: Number(el.getAttribute('data-move-rot') || '0'),
    scaleRange: Number(el.getAttribute('data-move-scale') || '0'),
    pendulum: el.classList.contains('sticker-pendulum'),
    curX: 0,
    curY: 0,
    curRot: 0,
    curScale: 1,
    lastProgress: 0,
  }));

  let lastScrollY = window.scrollY || window.pageYOffset;
  let scrollVelocity = 0;
  let rafId = 0;
  let isAnimating = false;

  const updateProgressBar = (scrollTop) => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar instanceof HTMLElement && docHeight > 0) {
      const progress = Math.min(1, Math.max(0, scrollTop / docHeight));
      progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }
  };

  const stepPhysics = () => {
    const scrollTop = window.scrollY || window.pageYOffset;
    const vh = window.innerHeight || 800;

    // Velocity kick for organic silk/pendulum sway
    const rawDelta = scrollTop - lastScrollY;
    lastScrollY = scrollTop;
    scrollVelocity = scrollVelocity * 0.84 + rawDelta * 0.16;

    updateProgressBar(scrollTop);

    let needsMoreFrames = Math.abs(scrollVelocity) > 0.08;

    stickerStates.forEach((state) => {
      if (!(state.el instanceof HTMLElement)) return;

      const rect = state.el.getBoundingClientRect();
      // Only compute intensely when near viewport (+/- 240px buffer)
      if (rect.bottom < -260 || rect.top > vh + 260) return;

      // Progress p in [-1, 1]: -1 near bottom entering, 0 at viewport center, +1 near top leaving
      const center = rect.top + rect.height * 0.5;
      const p = Math.max(-1.15, Math.min(1.15, (vh * 0.5 - center) / (vh * 0.5 + rect.height * 0.5)));

      const targetX = p * state.moveX;
      const targetY = p * state.moveY;
      const velocitySwing = state.pendulum
        ? Math.max(-9, Math.min(9, scrollVelocity * 0.32))
        : 0;
      const targetRot = p * state.moveRot + velocitySwing;
      const targetScale = 1 + (1 - Math.min(1, Math.abs(p))) * state.scaleRange;

      // Damped lerp easing for fluid glide
      const ease = 0.14;
      state.curX += (targetX - state.curX) * ease;
      state.curY += (targetY - state.curY) * ease;
      state.curRot += (targetRot - state.curRot) * ease;
      state.curScale += (targetScale - state.curScale) * ease;

      if (
        Math.abs(targetX - state.curX) > 0.12 ||
        Math.abs(targetY - state.curY) > 0.12 ||
        Math.abs(targetRot - state.curRot) > 0.06 ||
        Math.abs(targetScale - state.curScale) > 0.002
      ) {
        needsMoreFrames = true;
      }

      state.el.style.setProperty('--scroll-x', `${state.curX.toFixed(2)}px`);
      state.el.style.setProperty('--scroll-y', `${state.curY.toFixed(2)}px`);
      state.el.style.setProperty('--scroll-rot', `${state.curRot.toFixed(2)}deg`);
      state.el.style.setProperty('--scroll-scale', state.curScale.toFixed(4));
    });

    if (needsMoreFrames) {
      rafId = window.requestAnimationFrame(stepPhysics);
    } else {
      isAnimating = false;
    }
  };

  const kickPhysics = () => {
    if (!isAnimating) {
      isAnimating = true;
      rafId = window.requestAnimationFrame(stepPhysics);
    }
  };

  window.addEventListener('scroll', kickPhysics, { passive: true });
  window.addEventListener('resize', kickPhysics, { passive: true });

  // Initial pass
  kickPhysics();

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
  };
}
