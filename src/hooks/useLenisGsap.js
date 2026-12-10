import { useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLenisGsap(prefersReduced, isModalOpen = false) {
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: prefersReduced ? 0.55 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.35,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Top scroll progress bar synced with scroll via ScrollTrigger
    const progressEl = document.querySelector('.scroll-progress-bar');
    let progressTween;
    if (progressEl) {
      progressTween = gsap.fromTo(
        progressEl,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.15,
            invalidateOnRefresh: true,
          },
        }
      );
    }

    let refreshTimeout = null;
    const refreshTriggers = () => {
      if (refreshTimeout) window.clearTimeout(refreshTimeout);
      refreshTimeout = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    // Observe main content height changes (e.g., accordion toggle, tab switch, PDF render)
    const mainEl = document.getElementById('main-content') || document.body;
    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined' && mainEl) {
      resizeObserver = new ResizeObserver(() => {
        refreshTriggers();
      });
      resizeObserver.observe(mainEl);
    }

    // Runtime diagnostics for live verification
    window.__portfolioMotion = {
      prefersReduced,
      gsapVersion: gsap.version,
      getScrollTriggerCount: () => ScrollTrigger.getAll().length,
      getScrollTriggersSummary: () =>
        ScrollTrigger.getAll().map((st) => ({
          id: st.vars?.trigger?.id || st.vars?.trigger?.className || 'trigger',
          progress: +st.progress.toFixed(3),
          isActive: st.isActive,
        })),
      isLenisActive: () => Boolean(lenisRef.current),
      isLenisStopped: () => Boolean(lenisRef.current?.isStopped),
      getLenisScroll: () => lenisRef.current?.scroll ?? window.scrollY,
      refreshScrollTriggers: () => ScrollTrigger.refresh(),
      scrollToTarget: (selector) => {
        const el = document.querySelector(selector);
        if (el && lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: -84 });
        }
      },
    };

    window.addEventListener('load', refreshTriggers);
    window.addEventListener('resize', refreshTriggers);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshTriggers);
    }
    const initTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350);

    return () => {
      window.clearTimeout(initTimer);
      if (refreshTimeout) window.clearTimeout(refreshTimeout);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('load', refreshTriggers);
      window.removeEventListener('resize', refreshTriggers);
      if (progressTween) progressTween.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      delete window.__portfolioMotion;
    };
  }, [prefersReduced]);

  // Pause Lenis while a modal is open; always resume when closed
  useEffect(() => {
    if (!lenisRef.current) return;
    if (isModalOpen) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [isModalOpen]);

  const scrollTo = useCallback((target) => {
    if (target === 0 || target === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: prefersReduced ? 0.45 : 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, {
        offset: -84,
        duration: prefersReduced ? 0.45 : 1.1,
      });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [prefersReduced]);

  return { scrollTo, lenisRef };
}
