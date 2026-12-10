import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function MagneticButton({
  children,
  className = '',
  as = 'button',
  href,
  download,
  target,
  rel,
  onClick,
  ariaLabel,
  type = 'button',
  disabled = false,
  style,
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e) => {
    if (prefersReduced || disabled || !ref.current) return;
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left - rect.width / 2) * 0.16);
    rawY.set((e.clientY - rect.top - rect.height / 2) * 0.16);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const motionInteractions = {
    whileHover: disabled
      ? undefined
      : prefersReduced
        ? { scale: 1.01 }
        : { scale: 1.03, y: -2 },
    whileTap: disabled ? undefined : { scale: 0.96 },
    transition: { type: 'spring', stiffness: 360, damping: 22 },
  };

  if (as === 'a') {
    return (
      <motion.a
        ref={ref}
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={className}
        style={{ x: springX, y: springY, ...style }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...motionInteractions}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={className}
      style={{ x: springX, y: springY, ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...motionInteractions}
    >
      {children}
    </motion.button>
  );
}
