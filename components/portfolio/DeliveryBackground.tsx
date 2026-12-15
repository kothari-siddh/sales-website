'use client';

import { useEffect, useRef } from 'react';
import type { NetEffect } from 'vanta/src/vanta.net.js';

const network = { points: 8, maxDistance: 22, spacing: 17, showDots: true };

export function DeliveryBackground() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let effect: NetEffect | undefined;
    let revision = 0;

    function palette() {
      const styles = getComputedStyle(el!);
      const color = (key: string) => parseInt(styles.getPropertyValue(key).trim().slice(1), 16);
      return { color: color('--net-color'), backgroundColor: color('--net-background') };
    }

    async function syncMotion() {
      const current = ++revision;
      if (motion.matches) {
        effect?.destroy();
        effect = undefined;
        return;
      }
      if (effect || !el) return;
      try {
        const [THREE, { default: net }] = await Promise.all([
          import('three'), import('vanta/src/vanta.net.js'),
        ]);
        if (current !== revision) return;
        effect = net({
          el, THREE, ...network, ...palette(),
          mouseControls: true, touchControls: true, gyroControls: false,
          minWidth: 200, minHeight: 200, scale: 1, scaleMobile: 1,
        });
      } catch {
        // The homepage CSS background remains visible when WebGL is unavailable.
      }
    }

    // NET selects its line blending mode at startup from the background brightness.
    const themes = new MutationObserver(() => {
      effect?.destroy();
      effect = undefined;
      void syncMotion();
    });
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const size = new ResizeObserver(() => effect?.resize());
    size.observe(el);
    motion.addEventListener('change', syncMotion);
    void syncMotion();
    return () => {
      revision++;
      size.disconnect();
      themes.disconnect();
      motion.removeEventListener('change', syncMotion);
      effect?.destroy();
    };
  }, []);

  return <div ref={host} className="home-network" aria-hidden="true" />;
}
