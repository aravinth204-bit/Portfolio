import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** The running Lenis instance, or null when smooth scroll is off (reduced motion). */
export let lenis = null;

export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  lenis = new Lenis({
    lerp: 0.065, // lower = smoother, longer glide
    wheelMultiplier: 0.85,
    // Smooth touch scrolling on phones/tablets too
    syncTouch: true,
    syncTouchLerp: 0.08,
    touchInertiaExponent: 1.5,
    touchMultiplier: 1,
    anchors: true, // in-page #links glide too, honouring the nav's scroll-padding-top
    autoRaf: false,
  });

  // Drive Lenis from GSAP's ticker so ScrollTrigger animations stay in sync with it
  lenis.on('scroll', ScrollTrigger.update);
  const tick = time => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // The intro screens lock scrolling with inline overflow: hidden on <html> or <body>; pause Lenis while they do
  const syncLock = () => {
    const locked = [document.documentElement, document.body].some(el => el.style.overflow === 'hidden');
    if (locked) lenis.stop();
    else lenis.start();
  };
  syncLock();
  const observer = new MutationObserver(syncLock);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });
  observer.observe(document.body, { attributes: true, attributeFilter: ['style'] });

  return () => {
    observer.disconnect();
    gsap.ticker.remove(tick);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
    lenis = null;
  };
}
