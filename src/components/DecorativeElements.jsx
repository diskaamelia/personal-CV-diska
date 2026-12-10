import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(useGSAP);

/**
 * Pixelated checkerboard ornament inspired by Bold Green Editorial reference
 */
export function PixelCheckerboard({ color = '#F1E66A', className = '', cols = 6, rows = 3 }) {
  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const filled = (r + c) % 2 === 0;
      cells.push(
        <span
          key={`${r}-${c}`}
          style={{ backgroundColor: filled ? color : 'transparent' }}
        />
      );
    }
  }
  return (
    <div
      aria-hidden="true"
      className={`pixel-checker ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, 16px)`, gridTemplateRows: `repeat(${rows}, 16px)` }}
    >
      {cells}
    </div>
  );
}

/**
 * Playful 4-point editorial star sticker
 */
export function StarSticker({ color = '#EFA58E', size = 38, className = '' }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      fill="none"
    >
      <path
        d="M32 2L39.5 24.5L62 32L39.5 39.5L32 62L24.5 39.5L2 32L24.5 24.5L32 2Z"
        fill={color}
        stroke="#252A85"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hand-drawn editorial arrow ornament
 */
export function HandDrawnArrow({ color = '#F1E66A', className = '' }) {
  return (
    <svg
      aria-hidden="true"
      width="74"
      height="44"
      viewBox="0 0 74 44"
      fill="none"
      className={className}
    >
      <path
        d="M4 34C18 14 40 10 65 20"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M55 11L67 21L53 29"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Seamless GSAP-powered scrolling marquee band
 */
export function MarqueeBand({ items, reverse = false, speed = 26 }) {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (!trackRef.current) return;
      const effectiveSpeed = prefersReduced ? speed * 2.2 : speed;
      gsap.fromTo(
        trackRef.current,
        { xPercent: reverse ? -50 : 0 },
        {
          xPercent: reverse ? 0 : -50,
          duration: effectiveSpeed,
          ease: 'none',
          repeat: -1,
        }
      );
    },
    { scope: containerRef, dependencies: [reverse, speed, prefersReduced] }
  );

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div ref={containerRef} className="marquee-band" aria-hidden="true">
      <div className="marquee-track" ref={trackRef}>
        {repeated.map((text, idx) => (
          <span className="marquee-item" key={`${text}-${idx}`}>
            <span>{text}</span>
            <span style={{ color: 'var(--color-peach)' }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
