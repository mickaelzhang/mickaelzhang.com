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
        minHeight: '100vh',
        px: { base: '6', md: '12' },
        pt: { base: 24, md: 40 },
        pb: 16,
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
  position: 'absolute',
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
      const container = canvas.parentElement;
      if (!container) return;

      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;

      // Keep long pages within mobile canvas size and memory limits.
      const scale = Math.min(
        1,
        4096 / width,
        4096 / height,
        Math.sqrt(4_000_000 / (width * height)),
      );
      const canvasWidth = Math.max(1, Math.floor(width * scale));
      const canvasHeight = Math.max(1, Math.floor(height * scale));
      if (
        canvas.width === canvasWidth &&
        canvas.height === canvasHeight &&
        imageData
      )
        return;

      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      imageData = context.createImageData(canvas.width, canvas.height);
      drawGrain();
    };

    const drawGrain = () => {
      if (!imageData) return;
      const pixels = imageData.data;

      for (let i = 0; i < pixels.length; i += 4) {
        const value = Math.random() * 255;

        pixels[i] = value;
        pixels[i + 1] = value;
        pixels[i + 2] = value;
        pixels[i + 3] = 255;
      }

      context.putImageData(imageData, 0, 0);
    };

    const render = (timestamp: number) => {
      if (timestamp - lastFrame >= frameInterval) {
        drawGrain();
        lastFrame = timestamp;
      }

      animationFrame = requestAnimationFrame(render);
    };

    const observer = new ResizeObserver(resize);
    if (canvas.parentElement) observer.observe(canvas.parentElement);
    resize();

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!reducedMotion.matches) {
      animationFrame = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className={canvasStyles} aria-hidden="true" />;
}
