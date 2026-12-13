let activeScrollRaf = 0;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Silky eased scroll to a section ID with sticky-header offset compensation.
 * Falls back cleanly to instant scroll when prefers-reduced-motion is enabled.
 */
export function smoothScrollToSection(sectionId: string, headerOffset = 72): void {
  const target = document.getElementById(sectionId);
  if (!target) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targetY = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - headerOffset,
  );

  if (prefersReduced) {
    window.scrollTo(0, targetY);
    return;
  }

  if (activeScrollRaf) {
    window.cancelAnimationFrame(activeScrollRaf);
  }

  const startY = window.scrollY;
  const delta = targetY - startY;
  if (Math.abs(delta) < 2) return;

  const duration = Math.min(820, Math.max(460, Math.abs(delta) * 0.42));
  const startTime = performance.now();

  const cancelOnUserScroll = () => {
    if (activeScrollRaf) {
      window.cancelAnimationFrame(activeScrollRaf);
      activeScrollRaf = 0;
    }
    window.removeEventListener('wheel', cancelOnUserScroll);
    window.removeEventListener('touchstart', cancelOnUserScroll);
  };

  window.addEventListener('wheel', cancelOnUserScroll, { passive: true, once: true });
  window.addEventListener('touchstart', cancelOnUserScroll, { passive: true, once: true });

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);
    window.scrollTo({ top: startY + delta * eased, behavior: 'instant' });

    if (progress < 1) {
      activeScrollRaf = window.requestAnimationFrame(step);
    } else {
      activeScrollRaf = 0;
      window.removeEventListener('wheel', cancelOnUserScroll);
      window.removeEventListener('touchstart', cancelOnUserScroll);
    }
  };

  activeScrollRaf = window.requestAnimationFrame(step);
}
