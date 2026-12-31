import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './CustomCursor.css';

function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)'
    ).matches;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!finePointer || reduceMotion) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;

    if (!cursor || !dot) return;

    gsap.set([cursor, dot], {
      xPercent: -50,
      yPercent: -50,
      opacity: 0,
    });

    const cursorX = gsap.quickTo(cursor, 'x', {
      duration: 0.35,
      ease: 'power3.out',
    });

    const cursorY = gsap.quickTo(cursor, 'y', {
      duration: 0.35,
      ease: 'power3.out',
    });

    function handleMouseMove(event) {
      const { clientX, clientY } = event;

      gsap.set(dot, {
        x: clientX,
        y: clientY,
        opacity: 1,
      });

      cursorX(clientX);
      cursorY(clientY);

      gsap.set(cursor, {
        opacity: 1,
      });

      const interactive =
        event.target instanceof Element &&
        event.target.closest(
          'a, button, [data-cursor="hover"]'
        );

      cursor.classList.toggle(
        'cursor-hover',
        Boolean(interactive)
      );
    }

    function handleMouseLeave() {
      gsap.to([cursor, dot], {
        opacity: 0,
        duration: 0.2,
      });
    }

    function handleMouseDown() {
      cursor.classList.add('cursor-click');
    }

    function handleMouseUp() {
      cursor.classList.remove('cursor-click');
    }

    window.addEventListener(
      'mousemove',
      handleMouseMove
    );

    document.documentElement.addEventListener(
      'mouseleave',
      handleMouseLeave
    );

    window.addEventListener(
      'mousedown',
      handleMouseDown
    );

    window.addEventListener(
      'mouseup',
      handleMouseUp
    );

    window.addEventListener(
      'blur',
      handleMouseLeave
    );

    return () => {
      window.removeEventListener(
        'mousemove',
        handleMouseMove
      );

      document.documentElement.removeEventListener(
        'mouseleave',
        handleMouseLeave
      );

      window.removeEventListener(
        'mousedown',
        handleMouseDown
      );

      window.removeEventListener(
        'mouseup',
        handleMouseUp
      );

      window.removeEventListener(
        'blur',
        handleMouseLeave
      );

      gsap.killTweensOf([cursor, dot]);
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <div
        ref={cursorRef}
        className="cursor-ring"
      />

      <div
        ref={dotRef}
        className="cursor-dot"
      />
    </div>
  );
}

export default CustomCursor;