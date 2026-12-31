import { motion } from 'motion/react';

import {
  ArrowUpRight,
  ArrowUp,
  Asterisk,
} from 'lucide-react';

import MagneticButton from '../common/MagneticButton';
import './Footer.css';

const ease = [0.16, 1, 0.3, 1];

const links = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'Workflows', href: '#workflows' },
  { label: 'Pricing', href: '#pricing' },
];

function Footer() {
  return (
    <footer className="teamops-footer">

      {/* Animated marquee */}

      <div
        className="footer-marquee"
        aria-hidden="true"
      >
        <div className="footer-marquee-track">
          {[0, 1].map((group) => (
            <div
              className="footer-marquee-group"
              key={group}
            >
              {[
                'PEOPLE',
                'PROCESS',
                'POSSIBILITIES',
                'AUTOMATION',
              ].map((word) => (
                <span key={word}>
                  {word}
                  <Asterisk size={32} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Final call to action */}

      <section
        className="footer-cta"
        id="get-started"
      >
        <div className="footer-cta-grid" />

        <div className="footer-cta-top">
          <span>THE FUTURE OF WORK STARTS HERE</span>
          <span>TEAMOPS / 2026</span>
        </div>

        <motion.div
          className="footer-cta-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <div className="footer-asterisk">
            <Asterisk size={85} strokeWidth={1.5} />
          </div>

          <h2>
            LET'S GET
            <br />
            TO WORK.
          </h2>

          <p>
            Your people. Your processes.
            A completely different way to work.
          </p>

          <MagneticButton
            className="footer-start-button"
            href="#signup-preview"
          >
            Get started
            <ArrowUpRight size={23} />
          </MagneticButton>

          <p
            className="footer-signup-note"
            id="signup-preview"
          >
            Registration will be available when
            our authentication module is connected.
          </p>
        </motion.div>
      </section>

      {/* Footer navigation */}

      <div className="footer-main">
        <div className="footer-main-grid">

          <div className="footer-brand">
            <a href="#home">
              teamops<span>.</span>
            </a>

            <p>
              Less chaos. More flow.
              <br />
              Built for teams that move differently.
            </p>
          </div>

          <div className="footer-links">
            <h4>EXPLORE</h4>

            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
              >
                {link.label}
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>

          <div className="footer-links">
            <h4>TEAMOPS</h4>

            <a href="#dashboard">
              Product preview
              <ArrowUpRight size={13} />
            </a>

            <a href="#workflows">
              Automation demo
              <ArrowUpRight size={13} />
            </a>

            <a href="#get-started">
              Get started
              <ArrowUpRight size={13} />
            </a>
          </div>

          <div className="footer-back">
            <a
              href="#home"
              className="footer-back-button"
              aria-label="Back to top"
            >
              <ArrowUp size={25} />
            </a>

            <span>BACK TO TOP</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} TeamOps
          </span>

          <span>
            PEOPLE × PROCESS × POSSIBILITIES
          </span>

          <span className="footer-system">
            <span />
            SYSTEM ONLINE
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;