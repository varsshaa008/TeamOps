import { useState } from 'react';
import { motion } from 'motion/react';

import {
  Check,
  ArrowUpRight,
  Zap,
  Layers3,
  Building2,
} from 'lucide-react';

import MagneticButton from '../common/MagneticButton';
import './Pricing.css';

const plans = [
  {
    name: 'Starter',
    icon: Zap,
    price: 0,
    description: 'For small teams getting started.',
    features: [
      'Up to 5 employees',
      '3 active workflows',
      'Employee directory',
      'Attendance and leave',
      'Basic task management',
    ],
  },
  {
    name: 'Professional',
    icon: Layers3,
    price: 999,
    popular: true,
    description: 'For growing, ambitious teams.',
    features: [
      'Up to 50 employees',
      '25 active workflows',
      'Everything in Starter',
      'Smart task allocation',
      'Advanced analytics',
      'Approval automation',
    ],
  },
  {
    name: 'Enterprise',
    icon: Building2,
    price: 2499,
    description: 'For businesses ready to scale.',
    features: [
      'Unlimited employees',
      'Unlimited workflows',
      'Everything in Professional',
      'Bottleneck detection',
      'Custom permissions',
      'Audit logs',
    ],
  },
];

const ease = [0.16, 1, 0.3, 1];

function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section
      className="pricing-section"
      id="pricing"
    >
      <div className="pricing-background" />

      <div className="pricing-section-header">
        <span>INVEST IN BETTER WORK</span>
        <span>06 / 06</span>
      </div>

      <motion.div
        className="pricing-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
      >
        <div className="pricing-eyebrow">
          SIMPLE. TRANSPARENT. SCALABLE.
        </div>

        <h2>
          Big ambitions.
          <br />
          <span>Flexible plans.</span>
        </h2>

        <p>
          Start small. Think big. Choose the plan
          that moves your business forward.
        </p>
      </motion.div>

      {/* Billing toggle */}

      <div className="pricing-billing">
        <button
          type="button"
          className={!yearly ? 'selected' : ''}
          onClick={() => setYearly(false)}
          aria-pressed={!yearly}
        >
          Monthly
        </button>

        <button
          type="button"
          className={`pricing-switch ${
            yearly ? 'yearly' : ''
          }`}
          role="switch"
          aria-checked={yearly}
          aria-label="Annual billing"
          onClick={() => setYearly(!yearly)}
        >
          <motion.span
            layout
            transition={{
              type: 'spring',
              stiffness: 350,
              damping: 25,
            }}
          />
        </button>

        <button
          type="button"
          className={yearly ? 'selected' : ''}
          onClick={() => setYearly(true)}
          aria-pressed={yearly}
        >
          Yearly
        </button>

        <span className="pricing-discount">
          SAVE 20%
        </span>
      </div>

      {/* Subscription plans */}

      <div className="pricing-grid">
        {plans.map((plan, index) => {
          const Icon = plan.icon;

          const price = yearly
            ? Math.round(plan.price * 0.8)
            : plan.price;

          return (
            <motion.article
              key={plan.name}
              className={`pricing-card ${
                plan.popular ? 'pricing-popular' : ''
              }`}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease,
              }}
              whileHover={{ y: -6 }}
            >
              <div className="pricing-card-top">
                <div className="pricing-plan-icon">
                  <Icon size={25} />
                </div>

                {plan.popular && (
                  <span className="pricing-popular-label">
                    MOST POPULAR
                  </span>
                )}
              </div>

              <h3>{plan.name}</h3>

              <p className="pricing-description">
                {plan.description}
              </p>

              <div className="pricing-amount">
                <motion.strong
                  key={price}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  ₹{price.toLocaleString('en-IN')}
                </motion.strong>

                <span>/ month</span>
              </div>

              <div className="pricing-billing-note">
                {plan.price === 0
                  ? 'Free forever'
                  : yearly
                    ? `₹${(price * 12).toLocaleString(
                        'en-IN'
                      )} billed annually`
                    : 'Billed monthly'}
              </div>

              <div className="pricing-divider" />

              <div className="pricing-features">
                {plan.features.map((feature) => (
                  <div key={feature}>
                    <Check size={17} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <MagneticButton
                href="#get-started"
                className="pricing-button"
              >
                {plan.price === 0
                  ? 'Start for free'
                  : `Choose ${plan.name}`}

                <ArrowUpRight size={19} />
              </MagneticButton>
            </motion.article>
          );
        })}
      </div>

      <div className="pricing-bottom-note">
        Flexible subscriptions. No unnecessary complexity.
        <br />
        Preview pricing — payments are not enabled yet.
      </div>
    </section>
  );
}

export default Pricing;