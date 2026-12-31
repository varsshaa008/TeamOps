
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './Preloader.css';

function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = reduceMotion ? 100 : 2200;
    const start = performance.now();

    let frame;
    let timeout;

    function updateProgress(now) {
      const elapsed = now - start;
      const fraction = Math.min(elapsed / duration, 1);

      const eased = 1 - Math.pow(1 - fraction, 2);

      setProgress(Math.floor(eased * 100));

      if (fraction < 1) {
        frame = requestAnimationFrame(updateProgress);
      } else {
        timeout = setTimeout(
          onComplete,
          reduceMotion ? 0 : 250
        );
      }
    }

    frame = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
    };
  }, [onComplete, reduceMotion]);

  return (
    <motion.div
      className="preloader"
      exit={{ y: '-100%' }}
      transition={{
        duration: reduceMotion ? 0 : 0.9,
        ease: [0.76, 0, 0.24, 1],
      }}
      role="status"
      aria-label="Preparing TeamOps"
    >
      <div className="preloader-grid" />

      <motion.header
        className="preloader-header"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <span>TEAMOPS®</span>
        <span>INITIALIZING EXPERIENCE</span>
      </motion.header>

      <div className="preloader-center">
        <div className="preloader-mask">
          <motion.h1
            initial={{ y: '120%' }}
            animate={{ y: 0 }}
            transition={{
              duration: 1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            teamops<span>.</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          PEOPLE × PROCESS
        </motion.p>
      </div>

      <div className="preloader-bottom">
        <div className="preloader-info">
          <span>PREPARING EXPERIENCE</span>

          <div className="preloader-counter">
            {String(progress).padStart(2, '0')}
            <span>%</span>
          </div>
        </div>

        <div className="preloader-track">
          <div
            className="preloader-progress"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="preloader-footer">
          <span>LESS CHAOS. MORE FLOW.</span>
          <span>EST. 2026</span>
        </div>
      </div>
    </motion.div>
  );
}

export default Preloader;
