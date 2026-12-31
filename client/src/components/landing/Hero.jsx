import { Suspense, Component } from 'react';
import { motion } from 'motion/react';

import {
  ArrowUpRight,
  ArrowDown,
  Users,
  Workflow,
  Zap,
  Activity,
} from 'lucide-react';

import HeroScene from '../three/HeroScene';
import MagneticButton from '../common/MagneticButton';
import './Hero.css';

const ease = [0.16, 1, 0.3, 1];

function SceneFallback() {
  return <div className="hero-scene-fallback" />;
}

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed
      ? <SceneFallback />
      : this.props.children;
  }
}

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-grid" />
      <div className="hero-glow" />

      <div className="hero-container">

        {/* Left content */}

        <div className="hero-content">

          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="hero-status-dot" />
            THE NEXT GENERATION OF WORK
          </motion.div>

          <h1 className="hero-title">

            <div className="hero-text-mask">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 0.5,
                  ease,
                }}
              >
                Less chaos.
              </motion.span>
            </div>

            <div className="hero-text-mask">
              <motion.span
                className="hero-title-accent"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 0.7,
                  ease,
                }}
              >
                More flow.
              </motion.span>
            </div>

          </h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 1,
              ease,
            }}
          >
            Your people. Your processes. One intelligent
            workspace. Manage employees, automate workflows
            and unlock a better way to work.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 1.2,
            }}
          >
            <MagneticButton
              className="hero-primary-button"
              href="#get-started"
            >
              Start for free
              <ArrowUpRight size={20} />
            </MagneticButton>

            <a
              href="#product"
              className="hero-secondary-button"
            >
              Explore product
              <ArrowDown size={16} />
            </a>
          </motion.div>

          <motion.div
            className="hero-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            BUILT FOR TEAMS THAT MOVE DIFFERENTLY.
          </motion.div>

        </div>

        {/* Interactive 3D experience */}

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1.8,
            delay: 0.5,
            ease,
          }}
        >

          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          <div className="hero-canvas" aria-hidden="true">
            <SceneBoundary>
              <Suspense fallback={<SceneFallback />}>
                <HeroScene />
              </Suspense>
            </SceneBoundary>
          </div>

          <motion.div
            className="hero-floating-card floating-people"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            <div className="floating-icon">
              <Users size={19} />
            </div>

            <div>
              <small>01 / PEOPLE</small>
              <strong>Connected teams</strong>
            </div>
          </motion.div>

          <motion.div
            className="hero-floating-card floating-workflow"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            <div className="floating-icon">
              <Workflow size={19} />
            </div>

            <div>
              <small>02 / PROCESS</small>
              <strong>Intelligent workflows</strong>
            </div>
          </motion.div>

          <motion.div
            className="hero-floating-card floating-automation"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
          >
            <div className="floating-icon">
              <Zap size={19} />
            </div>

            <div>
              <small>03 / AUTOMATION</small>
              <strong>Work in sync</strong>
            </div>
          </motion.div>

          <div className="hero-visual-label">
            <Activity size={15} />
            INTERACTIVE SYSTEM / 001
          </div>

        </motion.div>

      </div>

      {/* Bottom information */}

      <motion.div
        className="hero-bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
      >
        <div className="hero-bottom-index">
          <span>01</span> — 06
        </div>

        <a href="#product" className="hero-scroll">
          <span className="scroll-circle">
            <ArrowDown size={17} />
          </span>

          SCROLL TO EXPLORE
        </a>

        <div className="hero-bottom-edition">
          TEAMOPS / 2026
        </div>
      </motion.div>

    </section>
  );
}

export default Hero;