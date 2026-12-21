import { useEffect, useRef, useState } from 'react';

/**
 * Blue "Matrix" code-rain intro.
 * Plays every time the site loads (including refreshes), then fades away
 * to reveal the page. Click, tap, or press any key to skip.
 */

const RAIN_MS = 2600; // how long the code rain runs before the reveal
const FADE_MS = 900; // how long the fade-out takes
const NAME = 'OWEN RUMIG';
const GLYPHS =
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789{}[]<>/=+*;:$#&';

function shouldPlay(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  } catch {
    /* matchMedia unavailable — just play it */
  }
  return true;
}

export function OrumigMatrixIntro() {
  const [visible, setVisible] = useState(shouldPlay);
  const [fading, setFading] = useState(false);
  const [nameText, setNameText] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Code rain
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const fontSize = window.innerWidth < 640 ? 14 : 18;
    let columns = 0;
    let drops: number[] = [];
    let speeds: number[] = [];

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      columns = Math.ceil(window.innerWidth / fontSize);
      // start each column at a random height above the screen so they fall in staggered
      drops = Array.from({ length: columns }, () => -Math.random() * 25);
      speeds = Array.from({ length: columns }, () => 0.9 + Math.random() * 0.9);
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    let last = 0;
    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 33) return; // ~30fps gives the classic stepped look
      last = t;

      // translucent black wash leaves fading trails
      ctx.fillStyle = 'rgba(0, 4, 12, 0.08)';
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.font = `${fontSize}px "Courier New", monospace`;

      for (let i = 0; i < columns; i++) {
        const y = drops[i] * fontSize;
        if (y > 0) {
          const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          // bright leading character…
          ctx.fillStyle = '#e0f2ff';
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 8;
          ctx.fillText(ch, i * fontSize, y);
          // …with a blue character just behind it
          ctx.shadowBlur = 0;
          ctx.fillStyle = '#0ea5e9';
          ctx.fillText(
            GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
            i * fontSize,
            y - fontSize
          );
        }
        drops[i] += speeds[i];
        if (y > window.innerHeight && Math.random() > 0.975) drops[i] = 0;
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [visible]);

  // Name "decodes" out of random characters in the middle of the screen
  useEffect(() => {
    if (!visible) return;
    const start = performance.now() + 500;
    const decodeMs = 1500;
    const id = window.setInterval(() => {
      const p = (performance.now() - start) / decodeMs;
      if (p < 0) return;
      const locked = Math.floor(Math.min(p, 1) * NAME.length);
      setNameText(
        NAME.split('')
          .map((c, i) =>
            c === ' ' || i < locked ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          )
          .join('')
      );
      if (p >= 1) window.clearInterval(id);
    }, 50);
    return () => window.clearInterval(id);
  }, [visible]);

  // Timeline: rain → fade → remove. Lock page scroll while it plays.
  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const fadeTimer = window.setTimeout(() => setFading(true), RAIN_MS);
    const skip = () => setFading(true);
    window.addEventListener('keydown', skip);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(fadeTimer);
      window.removeEventListener('keydown', skip);
    };
  }, [visible]);

  useEffect(() => {
    if (!fading) return;
    const t = window.setTimeout(() => setVisible(false), FADE_MS);
    return () => window.clearTimeout(t);
  }, [fading]);

  if (!visible) return null;

  return (
    <div
      onClick={() => setFading(true)}
      aria-hidden="true"
      className="fixed inset-0 z-[100] bg-black cursor-pointer"
      style={{
        opacity: fading ? 0 : 1,
        transform: fading ? 'scale(1.06)' : 'scale(1)',
        filter: fading ? 'blur(6px)' : 'none',
        transition: `opacity ${FADE_MS}ms ease, transform ${FADE_MS}ms ease, filter ${FADE_MS}ms ease`,
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div
          className="px-6 py-3 bg-black/70 font-mono font-bold tracking-[0.3em] text-3xl sm:text-5xl text-sky-300"
          style={{ textShadow: '0 0 12px #38bdf8, 0 0 28px #0284c7' }}
        >
          {nameText || '\u00A0'}
        </div>
      </div>
      <div className="absolute bottom-6 inset-x-0 text-center font-mono text-[11px] tracking-widest text-sky-500/70 pointer-events-none">
        CLICK OR PRESS ANY KEY TO SKIP
      </div>
    </div>
  );
}
