import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';

import { css } from '../../styled-system/css';

interface AppContainerProps {
  className?: string;
  children?: ReactNode;
}

export function AppContainer({ children }: AppContainerProps) {
  return (
    <div
      className={css({
        position: 'relative',
        isolation: 'isolate',
        minHeight: '100vh',
        px: { base: '6', md: '12' },
        pt: { base: 24, md: 40 },
        pb: 16,
        bg: '#f8f7f4',
      })}
    >
      <main className={css({ position: 'relative', zIndex: 1 })}>
        {children}
      </main>
      <GrainOverlay />
    </div>
  );
}

const GRAIN_CONFIG = {
  opacity: 0.7,
  fps: 20,
};

const canvasStyles = css({
  position: 'fixed',
  inset: 0,
  width: '100%',
  height: '100%',
  zIndex: 0,
  pointerEvents: 'none',
  opacity: GRAIN_CONFIG.opacity,
  mixBlendMode: 'soft-light',
});

function GrainOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) return;

    let animationFrame = 0;
    let lastFrame = 0;
    let imageData: ImageData;

    const frameInterval = 1000 / GRAIN_CONFIG.fps;

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      const scale = Math.min(window.devicePixelRatio || 1, 1);

      canvas.width = Math.ceil(width * scale);
      canvas.height = Math.ceil(height * scale);

      imageData = context.createImageData(canvas.width, canvas.height);
    };

    const render = (timestamp: number) => {
      if (timestamp - lastFrame >= frameInterval) {
        const pixels = imageData.data;

        for (let i = 0; i < pixels.length; i += 4) {
          const value = Math.random() * 255;

          pixels[i] = value;
          pixels[i + 1] = value;
          pixels[i + 2] = value;
          pixels[i + 3] = 255;
        }

        context.putImageData(imageData, 0, 0);
        lastFrame = timestamp;
      }

      animationFrame = requestAnimationFrame(render);
    };

    resize();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (reducedMotion.matches) {
      render(1000);
    } else {
      animationFrame = requestAnimationFrame(render);
    }

    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className={canvasStyles} aria-hidden="true" />;
}
