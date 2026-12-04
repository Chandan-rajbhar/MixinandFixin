import { useEffect } from 'react';

/**
 * Sets two CSS custom properties on document.documentElement:
 * - --app-h: visualViewport.height (px) on phone/tablet so fixed #app-shell stays exact
 * - --frame-scale: min(0.88, (innerHeight - 40) / 866) on desktop phone-frame view
 */
export function useAppViewport() {
  useEffect(() => {
    const root = document.documentElement;

    const update = () => {
      const vvHeight = window.visualViewport?.height || window.innerHeight;
      root.style.setProperty('--app-h', `${Math.round(vvHeight)}px`);

      const frameOuterHeight = 896;
      const scale = Math.min(0.88, Math.max(0.55, (window.innerHeight - 40) / frameOuterHeight));
      root.style.setProperty('--frame-scale', scale.toFixed(4));
    };

    update();
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    window.visualViewport?.addEventListener('resize', update);

    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      window.visualViewport?.removeEventListener('resize', update);
    };
  }, []);
}
