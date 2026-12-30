'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * One scroll engine for the whole site.
 * Put data-p="in | out | through | pin" on an element and it receives --p, a number from 0 to 1.
 * The CSS in globals.css turns --p into movement. Without JavaScript, or with Reduce Motion on, everything shows finished.
 *   in      0 when the element enters at the bottom, 1 once it is well inside the screen (data-span sets how far)
 *   out     0 at the top of the page, 1 when the element has scrolled away
 *   through 0 when it enters, 1 when it has left
 *   pin     progress through a tall section with a sticky child
 */
const clamp = (n: number) => Math.max(0, Math.min(1, n));

export default function ScrollMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-p]'));
    const current = new Map<HTMLElement, number>();
    let frame = 0;

    const tick = () => {
      frame = 0;
      const vh = window.innerHeight;
      let moving = false;
      const rects = els.map((el) => el.getBoundingClientRect());
      els.forEach((el, i) => {
        if (reduce.matches) {
          el.style.removeProperty('--p');
          return;
        }
        const r = rects[i];
        const span = Number(el.dataset.span ?? 0.55);
        let target: number;
        switch (el.dataset.p) {
          case 'out': target = clamp(-r.top / r.height); break;
          case 'through': target = clamp((vh - r.top) / (vh + r.height)); break;
          case 'pin': target = clamp(-r.top / Math.max(1, r.height - vh)); break;
          default: target = clamp((vh - r.top) / (vh * span));
        }
        let value = current.get(el) ?? target;
        value += (target - value) * 0.16;
        if (Math.abs(target - value) < 0.0008) value = target;
        else moving = true;
        if (current.get(el) !== value) {
          current.set(el, value);
          el.style.setProperty('--p', value.toFixed(4));
        }
      });
      if (moving) kick();
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    kick();
    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);
    reduce.addEventListener('change', kick);
    return () => {
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
      reduce.removeEventListener('change', kick);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
