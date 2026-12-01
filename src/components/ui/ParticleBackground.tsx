import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  wobble: number;
  wobbleSpeed: number;
  symbol: string;
  isCode: boolean;
}

const SYMBOLS = [
  '◆',
  '●',
  '{}',
  '<>',
  '/>',
  '()',
  '=>',
  '∞',
  '⬡',
  'Dart',
  'void',
  '..',
  '??',
  '&&',
  '||',
];

const CODE_SYMBOLS = new Set([
  '{}',
  '<>',
  '/>',
  '()',
  '=>',
  '..',
  '??',
  '&&',
  '||',
  'Dart',
  'void',
]);

function createParticle(init = false): Particle {
  const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  return {
    x: Math.random(),
    y: init ? Math.random() : 1.05,
    size: Math.random() * 10 + 6,
    speed: Math.random() * 0.0008 + 0.0003,
    opacity: Math.random() * 0.35 + 0.08,
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: Math.random() * 0.02 + 0.005,
    symbol,
    isCode: symbol.length > 1 || CODE_SYMBOLS.has(symbol),
  };
}

function getTargetParticleCount(width: number): number {
  if (width < 600) return 16;
  if (width < 1024) return 28;
  return 45;
}

export const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = Array.from(
      { length: getTargetParticleCount(window.innerWidth) },
      () => createParticle(true),
    );

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    let lastTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getTargetParticleCount(width);
      if (particles.length > targetCount) {
        particles = particles.slice(0, targetCount);
      } else if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle(true));
        }
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && !document.hidden) {
          lastTime = performance.now();
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(canvas);

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);

      if (!isVisible || document.hidden || width === 0 || height === 0) {
        return;
      }

      // Normalize to 60fps tick (16.67ms)
      const dt = Math.min((now - lastTime) / 16.6667, 3);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speed * dt;
        p.wobble += p.wobbleSpeed * dt;

        if (p.y < -0.1) {
          particles[i] = createParticle(false);
          continue;
        }

        const cx = p.x * width + Math.sin(p.wobble) * 18;
        const cy = p.y * height;

        if (p.isCode) {
          ctx.font = `600 ${p.size}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
          ctx.fillStyle = `rgba(84, 197, 248, ${p.opacity})`;
          ctx.fillText(p.symbol, cx, cy);
        } else {
          ctx.beginPath();
          ctx.arc(cx, cy, p.size / 2, 0, Math.PI * 2);
          ctx.fillStyle =
            p.symbol === '●'
              ? `rgba(0, 180, 171, ${p.opacity})`
              : `rgba(84, 197, 248, ${p.opacity})`;
          ctx.fill();
        }
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};
