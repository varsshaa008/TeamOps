
import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'motion/react';

function MagneticButton({
  children,
  className = '',
  href,
  onClick,
}) {
  const buttonRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = {
    stiffness: 180,
    damping: 15,
    mass: 0.4,
  };

  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  function handleMouseMove(event) {
    if (reduceMotion || !buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();

    const moveX =
      event.clientX - rect.left - rect.width / 2;

    const moveY =
      event.clientY - rect.top - rect.height / 2;

    x.set(moveX * 0.25);
    y.set(moveY * 0.35);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={buttonRef}
      href={href}
      type={href ? undefined : 'button'}
      onClick={onClick}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: springX,
        y: springY,
      }}
      whileTap={{
        scale: reduceMotion ? 1 : 0.96,
      }}
    >
      {children}
    </Component>
  );
}

export default MagneticButton;
