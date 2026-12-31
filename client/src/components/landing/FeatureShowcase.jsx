import { useLayoutEffect, useRef } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import {
  Users,
  Workflow,
  ChartNoAxesCombined,
  Layers3,
  ArrowUpRight,
  ArrowRight,
  Check,
  Clock3,
  Zap,
  AlertCircle,
} from 'lucide-react';

import './FeatureShowcase.css';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    number: '01',
    category: 'PEOPLE MANAGEMENT',
    title: 'People, not paperwork.',
    description:
      'Manage your entire workforce from one connected workspace. From employee onboarding to everyday operations.',
    tags: ['Employee directory', 'Attendance', 'Leave'],
    icon: Users,
    type: 'people',
  },
  {
    number: '02',
    category: 'WORKFLOW AUTOMATION',
    title: 'Make work flow.',
    description:
      'Build intelligent workflows that eliminate repetitive tasks, automate approvals and keep your business moving.',
    tags: ['Visual builder', 'Triggers', 'Approvals'],
    icon: Workflow,
    type: 'workflow',
  },
  {
    number: '03',
    category: 'RESOURCE MANAGEMENT',
    title: 'Balance the load.',
    description:
      'Assign the right work to the right people using employee skills, availability and current workload.',
    tags: ['Smart assignment', 'Capacity', 'Skills'],
    icon: Layers3,
    type: 'capacity',
  },
  {
    number: '04',
    category: 'BUSINESS INTELLIGENCE',
    title: 'Clarity in every move.',
    description:
      'Understand how your business operates. Discover workflow bottlenecks and make informed decisions.',
    tags: ['Analytics', 'Insights', 'Reports'],
    icon: ChartNoAxesCombined,
    type: 'analytics',
  },
];

const employees = [
  {
    initials: 'AK',
    name: 'Alex Kumar',
    department: 'Engineering',
    status: 'Active',
  },
  {
    initials: 'PS',
    name: 'Priya Shah',
    department: 'Design',
    status: 'Active',
  },
  {
    initials: 'RM',
    name: 'Ryan Miller',
    department: 'Operations',
    status: 'On leave',
  },
];

function PeopleVisual() {
  return (
    <div className="showcase-mockup">

      <div className="mockup-header">
        <div>
          <small>YOUR ORGANIZATION</small>
          <h3>Team directory</h3>
        </div>

        <Users size={24} />
      </div>

      <div className="mockup-stat">
        <span>Total employees</span>
        <strong>128</strong>
      </div>

      <div className="mockup-employees">
        {employees.map((employee) => (
          <div
            className="mockup-employee"
            key={employee.name}
          >
            <div className="mockup-avatar">
              {employee.initials}
            </div>

            <div className="mockup-employee-info">
              <strong>{employee.name}</strong>
              <small>{employee.department}</small>
            </div>

            <span
              className={`mockup-status ${
                employee.status === 'Active'
                  ? 'status-active'
                  : 'status-leave'
              }`}
            >
              {employee.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mockup-footer">
        <span className="mockup-live-dot" />
        WORKFORCE OVERVIEW
      </div>

    </div>
  );
}

function WorkflowVisual() {
  const steps = [
    {
      title: 'New employee joins',
      subtitle: 'Trigger',
      icon: Zap,
    },
    {
      title: 'Create onboarding tasks',
      subtitle: 'Automated action',
      icon: Workflow,
    },
    {
      title: 'Manager approval',
      subtitle: 'Approval required',
      icon: Users,
    },
    {
      title: 'Onboarding completed',
      subtitle: 'Workflow completed',
      icon: Check,
    },
  ];

  return (
    <div className="showcase-mockup">

      <div className="mockup-header">
        <div>
          <small>AUTOMATION ENGINE</small>
          <h3>Onboarding workflow</h3>
        </div>

        <Workflow size={24} />
      </div>

      <div className="mockup-workflow">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <div key={step.title}>

              <div
                className={`mockup-workflow-node ${
                  index === 3 ? 'node-complete' : ''
                }`}
              >
                <div className="mockup-node-icon">
                  <Icon size={19} />
                </div>

                <div>
                  <strong>{step.title}</strong>
                  <small>{step.subtitle}</small>
                </div>

                <Check
                  size={17}
                  className="mockup-node-check"
                />
              </div>

              {index !== steps.length - 1 && (
                <div className="mockup-connection">
                  <span />
                </div>
              )}

            </div>
          );
        })}
      </div>

      <div className="mockup-footer">
        <span className="mockup-live-dot" />
        AUTOMATION PREVIEW
      </div>

    </div>
  );
}

function CapacityVisual() {
  const departments = [
    { name: 'Engineering', value: 85 },
    { name: 'Design', value: 46 },
    { name: 'Operations', value: 62 },
    { name: 'Human resources', value: 34 },
  ];

  return (
    <div className="showcase-mockup">

      <div className="mockup-header">
        <div>
          <small>RESOURCE INTELLIGENCE</small>
          <h3>Team capacity</h3>
        </div>

        <Layers3 size={24} />
      </div>

      <div className="mockup-stat">
        <span>Average workload</span>
        <strong>57%</strong>
      </div>

      <div className="capacity-list">
        {departments.map((department) => (
          <div
            className="capacity-item"
            key={department.name}
          >
            <div className="capacity-label">
              <span>{department.name}</span>
              <strong>{department.value}%</strong>
            </div>

            <div className="capacity-track">
              <div
                className="capacity-fill"
                style={{
                  '--capacity': `${department.value}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="capacity-recommendation">
        <Zap size={19} />

        <div>
          <strong>Smart recommendation</strong>
          <small>
            Design team has available capacity.
          </small>
        </div>
      </div>

    </div>
  );
}

function AnalyticsVisual() {
  const bars = [
    35, 52, 46, 71, 58, 86, 75, 94, 68, 88, 100, 82,
  ];

  return (
    <div className="showcase-mockup">

      <div className="mockup-header">
        <div>
          <small>BUSINESS INTELLIGENCE</small>
          <h3>Performance overview</h3>
        </div>

        <ChartNoAxesCombined size={24} />
      </div>

      <div className="analytics-stat-grid">

        <div className="analytics-stat">
          <small>Completed tasks</small>
          <strong>128</strong>
          <span>+18% this month</span>
        </div>

        <div className="analytics-stat">
          <small>Pending approvals</small>
          <strong>06</strong>
          <span>
            <Clock3 size={12} /> Awaiting review
          </span>
        </div>

      </div>

      <div className="analytics-chart">
        {bars.map((height, index) => (
          <div
            key={index}
            className="analytics-bar"
            style={{
              '--bar-height': `${height}%`,
              '--bar-delay': `${index * 0.07}s`,
            }}
          />
        ))}
      </div>

      <div className="analytics-chart-labels">
        <span>JAN</span>
        <span>APR</span>
        <span>AUG</span>
        <span>DEC</span>
      </div>

      <div className="capacity-recommendation">
        <AlertCircle size={19} />

        <div>
          <strong>Bottleneck detected</strong>
          <small>
            Finance approvals require attention.
          </small>
        </div>
      </div>

    </div>
  );
}

function FeatureVisual({ type }) {
  switch (type) {
    case 'people':
      return <PeopleVisual />;

    case 'workflow':
      return <WorkflowVisual />;

    case 'capacity':
      return <CapacityVisual />;

    case 'analytics':
      return <AnalyticsVisual />;

    default:
      return null;
  }
}

function FeatureShowcase() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
      () => {
        const context = gsap.context(() => {
          const track = trackRef.current;
          const viewport = viewportRef.current;

          function getDistance() {
            return Math.max(
              0,
              track.scrollWidth - viewport.clientWidth
            );
          }

          gsap.set('.showcase-progress-fill', {
            scaleX: 0,
            transformOrigin: 'left center',
          });

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: () => `+=${getDistance() + 200}`,
              pin: stageRef.current,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          timeline
            .to(
              track,
              {
                x: () => -getDistance(),
                ease: 'none',
                duration: 1,
              },
              0
            )
            .to(
              '.showcase-progress-fill',
              {
                scaleX: 1,
                ease: 'none',
                duration: 1,
              },
              0
            );
        }, sectionRef);

        return () => context.revert();
      }
    );

    return () => media.revert();
  }, []);

  return (
    <section
      className="showcase-section"
      id="features"
      ref={sectionRef}
    >
      <div
        className="showcase-stage"
        ref={stageRef}
      >

        <div className="showcase-header">

          <div className="showcase-section-label">
            <span>THE CAPABILITIES</span>
            <span>03 / 06</span>
          </div>

          <div className="showcase-heading">
            <h2>
              Work without <span>limits.</span>
            </h2>

            <p>
              Everything your business needs.
              Nothing it doesn't.
            </p>
          </div>

        </div>

        <div
          className="showcase-viewport"
          ref={viewportRef}
        >
          <div
            className="showcase-track"
            ref={trackRef}
          >
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  className="showcase-panel"
                  key={feature.number}
                >

                  <div className="showcase-panel-grid" />

                  <div className="showcase-panel-content">

                    <div className="showcase-panel-category">
                      <Icon size={17} />

                      <span>
                        {feature.number} / {feature.category}
                      </span>
                    </div>

                    <h3>{feature.title}</h3>

                    <p>{feature.description}</p>

                    <div className="showcase-tags">
                      {feature.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <a
                      href="#get-started"
                      className="showcase-explore"
                    >
                      Get started
                      <ArrowUpRight size={19} />
                    </a>

                  </div>

                  <div className="showcase-panel-visual">
                    <div className="showcase-visual-glow" />

                    <FeatureVisual type={feature.type} />
                  </div>

                  <span className="showcase-panel-number">
                    {feature.number}
                  </span>

                </article>
              );
            })}
          </div>
        </div>

        <div className="showcase-bottom">

          <span>01 — 04</span>

          <div className="showcase-progress">
            <div className="showcase-progress-fill" />
          </div>

          <span className="showcase-scroll-hint">
            SCROLL TO EXPLORE
            <ArrowRight size={15} />
          </span>

        </div>

      </div>
    </section>
  );
}

export default FeatureShowcase;