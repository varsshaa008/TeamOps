import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import {
  Users,
  ClipboardList,
  CalendarDays,
  Clock3,
  ShieldCheck,
  Workflow,
  ArrowDown,
  Check,
} from 'lucide-react';

import './ChaosToFlow.css';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  {
    title: 'Employees',
    subtitle: 'People management',
    icon: Users,
    initialX: -80,
    initialY: -45,
    rotation: -18,
  },
  {
    title: 'Tasks',
    subtitle: 'Work allocation',
    icon: ClipboardList,
    initialX: 65,
    initialY: -70,
    rotation: 14,
  },
  {
    title: 'Attendance',
    subtitle: 'Time tracking',
    icon: Clock3,
    initialX: -50,
    initialY: 35,
    rotation: -12,
  },
  {
    title: 'Approvals',
    subtitle: 'Decision making',
    icon: ShieldCheck,
    initialX: 80,
    initialY: 25,
    rotation: 18,
  },
  {
    title: 'Leave',
    subtitle: 'Employee availability',
    icon: CalendarDays,
    initialX: -65,
    initialY: 75,
    rotation: 10,
  },
  {
    title: 'Workflows',
    subtitle: 'Process automation',
    icon: Workflow,
    initialX: 50,
    initialY: 65,
    rotation: -16,
  },
];

function ChaosToFlow() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
      () => {
        const context = gsap.context(() => {
          const elements = gsap.utils.toArray(
            '.chaos-card'
          );

          elements.forEach((element, index) => {
            const card = cards[index];

            gsap.set(element, {
              x: card.initialX,
              y: card.initialY,
              rotation: card.rotation,
              scale: 0.95,
            });
          });

          gsap.set('.flow-core', {
            scale: 0.4,
            opacity: 0,
          });

          gsap.set('.flow-connections', {
            opacity: 0,
          });

          gsap.set('.flow-heading', {
            opacity: 0,
            y: 70,
          });

          gsap.set('.flow-description', {
            opacity: 0,
            y: 25,
          });

          gsap.set('.flow-status', {
            opacity: 0,
            y: 15,
          });

          gsap.set('.chaos-progress-fill', {
            scaleX: 0,
            transformOrigin: 'left center',
          });

          const timeline = gsap.timeline({
            defaults: {
              ease: 'power2.inOut',
            },

            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '+=1800',
              scrub: 1,
              pin: stageRef.current,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          timeline
            .to(
              '.chaos-progress-fill',
              {
                scaleX: 1,
                duration: 5,
                ease: 'none',
              },
              0
            )

            .to(
              '.chaos-heading',
              {
                opacity: 0,
                y: -65,
                duration: 1,
              },
              0.5
            )

            .to(
              '.chaos-description',
              {
                opacity: 0,
                y: -20,
                duration: 0.7,
              },
              0.6
            )

            .to(
              elements,
              {
                x: 0,
                y: 0,
                rotation: 0,
                scale: 1,
                stagger: 0.12,
                duration: 2,
              },
              0.8
            )

            .to(
              '.flow-core',
              {
                opacity: 1,
                scale: 1,
                duration: 1.2,
                ease: 'back.out(1.4)',
              },
              1.5
            )

            .to(
              '.flow-connections',
              {
                opacity: 1,
                duration: 1.2,
              },
              2
            )

            .to(
              elements,
              {
                borderColor:
                  'rgba(213, 250, 56, 0.4)',
                duration: 1,
              },
              2.4
            )

            .to(
              '.flow-heading',
              {
                opacity: 1,
                y: 0,
                duration: 1.1,
              },
              2.6
            )

            .to(
              '.flow-description',
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
              },
              3
            )

            .to(
              '.flow-status',
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
              },
              3.5
            );
        }, sectionRef);

        return () => context.revert();
      }
    );

    return () => media.revert();
  }, []);

  return (
    <section
      id="product"
      className="chaos-section"
      ref={sectionRef}
    >
      <div
        className="chaos-stage"
        ref={stageRef}
      >
        <div className="chaos-background-grid" />

        {/* Section heading */}

        <div className="chaos-section-header">
          <span>
            <span className="chaos-indicator" />
            THE TRANSFORMATION
          </span>

          <span>02 / 06</span>
        </div>

        <div className="chaos-layout">

          {/* Storytelling typography */}

          <div className="chaos-copy">

            <div className="chaos-heading">
              <span className="chaos-kicker">
                THE PROBLEM
              </span>

              <h2>
                Everything.
                <br />
                Everywhere.
              </h2>
            </div>

            <div className="flow-heading">
              <span className="chaos-kicker">
                THE SOLUTION
              </span>

              <h2>
                Everything.
                <br />
                <span>In sync.</span>
              </h2>
            </div>

            <div className="chaos-description">
              <p>
                Disconnected employees. Scattered tasks.
                Delayed approvals. Too many tools.
                Not enough clarity.
              </p>
            </div>

            <div className="flow-description">
              <p>
                One intelligent workspace that connects
                your people, processes and possibilities.
                That's TeamOps.
              </p>
            </div>

            <div className="flow-status">
              <Check size={16} />
              ALL SYSTEMS CONNECTED
            </div>

          </div>

          {/* Animated visualization */}

          <div className="chaos-visual">

            <svg
              className="flow-connections"
              viewBox="0 0 600 500"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <g
                fill="none"
                stroke="#D5FA38"
                strokeWidth="1.5"
                strokeDasharray="5 7"
                opacity="0.6"
              >
                <path d="M300 250 L130 90" />
                <path d="M300 250 L470 90" />
                <path d="M300 250 L105 250" />
                <path d="M300 250 L495 250" />
                <path d="M300 250 L130 410" />
                <path d="M300 250 L470 410" />
              </g>
            </svg>

            <div className="flow-orbit flow-orbit-one" />
            <div className="flow-orbit flow-orbit-two" />

            <div className="flow-core">
              <div className="flow-core-logo">
                T<span>.</span>
              </div>

              <span>TEAMOPS</span>
            </div>

            {cards.map((card, index) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className={`chaos-card chaos-card-${index + 1}`}
                >
                  <div className="chaos-card-icon">
                    <Icon size={21} />
                  </div>

                  <div className="chaos-card-content">
                    <strong>{card.title}</strong>

                    <small>{card.subtitle}</small>
                  </div>

                  <span className="chaos-card-dot" />
                </div>
              );
            })}

          </div>

        </div>

        {/* Scroll progress */}

        <div className="chaos-bottom">

          <div className="chaos-progress">
            <div className="chaos-progress-fill" />
          </div>

          <div className="chaos-bottom-labels">
            <span>01 — CHAOS</span>

            <span className="chaos-scroll-label">
              <ArrowDown size={14} />
              SCROLL TO TRANSFORM
            </span>

            <span>02 — FLOW</span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ChaosToFlow;