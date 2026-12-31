import {
  useCallback,
  useEffect,
  useState,
} from 'react';

import {
  AnimatePresence,
  MotionConfig,
} from 'motion/react';

import Preloader from './components/landing/Preloader';
import Navbar from './components/landing/Navbar';
import Hero from './components/landing/Hero';

import {
  ChaosToFlow,
  FeatureShowcase,
} from './components/landing/ProductSections';

import WorkflowDemo from './components/landing/WorkflowDemo';
import DashboardReveal from './components/landing/DashboardReveal';
import Pricing from './components/landing/Pricing';
import Footer from './components/landing/Footer';

import CustomCursor from './components/common/CustomCursor';

import './App.css';

function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">

      {/* Interactive cursor */}

      {!loading && <CustomCursor />}

      {/* Cinematic preloader */}

      <AnimatePresence>
        {loading && (
          <Preloader
            key="preloader"
            onComplete={handleLoadingComplete}
          />
        )}
      </AnimatePresence>

      <main className="app">

        {!loading && (
          <>
            <Navbar />

            {/* Scene 01 */}

            <Hero />

            {/* Scene 02 */}

            <ChaosToFlow />

            {/* Scene 03 */}

            <FeatureShowcase />

            {/* Scene 04 */}

            <WorkflowDemo />

            {/* Scene 05 */}

            <DashboardReveal />

            {/* Scene 06 */}

            <Pricing />

            {/* Cinematic footer */}

            <Footer />
          </>
        )}

      </main>

    </MotionConfig>
  );
}

export default App;