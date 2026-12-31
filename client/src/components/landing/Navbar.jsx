
import { useEffect, useState } from 'react';
import {
  motion,
  AnimatePresence,
} from 'motion/react';

import {
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react';

import MagneticButton from '../common/MagneticButton';
import './Navbar.css';

const navLinks = [
  { label: 'Product', href: '#product' },
  { label: 'Workflows', href: '#workflows' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);
    }

    handleScroll();

    window.addEventListener(
      'scroll',
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll
      );
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      );
    };
  }, []);

  return (
    <motion.header
      className={`navbar-wrapper ${
        scrolled ? 'navbar-scrolled' : ''
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 1,
        delay: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <nav className="navbar" aria-label="Main navigation">

        {/* Brand */}

        <a
          href="#home"
          className="navbar-logo"
          onClick={() => setMenuOpen(false)}
        >
          teamops<span>.</span>
        </a>

        {/* Desktop navigation */}

        <div className="navbar-links">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="navbar-link"
            >
              <span className="navbar-link-text">
                <span>{link.label}</span>
                <span aria-hidden="true">
                  {link.label}
                </span>
              </span>
            </a>
          ))}
        </div>

        {/* Desktop actions */}

        <div className="navbar-actions">
          <a href="#login" className="navbar-login">
            Log in
          </a>

          <MagneticButton
            href="#get-started"
            className="navbar-cta"
          >
            Get started
            <ArrowUpRight size={17} />
          </MagneticButton>
        </div>

        {/* Mobile menu button */}

        <button
          type="button"
          className="navbar-menu-toggle"
          aria-label={
            menuOpen ? 'Close menu' : 'Open menu'
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={menuOpen ? 'close' : 'menu'}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {menuOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}
            </motion.span>
          </AnimatePresence>
        </button>

      </nav>

      {/* Mobile navigation */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="navbar-mobile-menu"
            initial={{
              opacity: 0,
              y: -15,
              scale: 0.97,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -15,
              scale: 0.97,
            }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: index * 0.06,
                }}
                onClick={() => setMenuOpen(false)}
              >
                <span>
                  <small>0{index + 1}.</small>
                  {link.label}
                </span>

                <ArrowUpRight size={20} />
              </motion.a>
            ))}

            <div className="mobile-nav-actions">
              <a
                href="#login"
                onClick={() => setMenuOpen(false)}
              >
                Log in
              </a>

              <MagneticButton
                href="#get-started"
                className="navbar-cta"
                onClick={() => setMenuOpen(false)}
              >
                Get started
                <ArrowUpRight size={18} />
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;
