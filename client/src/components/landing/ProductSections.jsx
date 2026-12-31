
import { motion } from 'motion/react';

import {
  Users,
  Workflow,
  CalendarDays,
  ClipboardList,
  Clock3,
  ShieldCheck,
  Layers3,
  ChartNoAxesCombined,
  ArrowUpRight,
  Check,
  Zap,
} from 'lucide-react';

const ease = [0.16, 1, 0.3, 1];

const modules = [
  { title: 'Employees', icon: Users },
  { title: 'Tasks', icon: ClipboardList },
  { title: 'Attendance', icon: Clock3 },
  { title: 'Approvals', icon: ShieldCheck },
  { title: 'Leave', icon: CalendarDays },
  { title: 'Workflows', icon: Workflow },
];

const features = [
  {
    number: '01',
    category: 'PEOPLE MANAGEMENT',
    title: 'People, not paperwork.',
    description:
      'Manage your entire workforce from one connected workspace. Simplify employee onboarding, attendance and everyday operations.',
    icon: Users,
    tags: ['Employees', 'Attendance', 'Leave'],
    type: 'people',
  },
  {
    number: '02',
    category: 'WORKFLOW AUTOMATION',
    title: 'Make work flow.',
    description:
      'Turn repetitive business processes into intelligent workflows. Automate tasks, approvals and notifications.',
    icon: Workflow,
    tags: ['Triggers', 'Automation', 'Approvals'],
    type: 'workflow',
  },
  {
    number: '03',
    category: 'RESOURCE MANAGEMENT',
    title: 'Balance the load.',
    description:
      'Assign the right work to the right people based on skills, availability and current workload.',
    icon: Layers3,
    tags: ['Capacity', 'Skills', 'Smart assignment'],
    type: 'capacity',
  },
  {
    number: '04',
    category: 'BUSINESS INTELLIGENCE',
    title: 'Clarity in every move.',
    description:
      'Understand your business operations, identify workflow bottlenecks and make informed decisions.',
    icon: ChartNoAxesCombined,
    tags: ['Analytics', 'Insights', 'Reports'],
    type: 'analytics',
  },
];

export function ChaosToFlow() {
  return (
    <section
      id="product"
      className="product-transformation"
    >
      <div className="product-section-label">
        <span>THE TRANSFORMATION</span>
        <span>02 / 06</span>
      </div>

      <div className="transformation-layout">
        <motion.div
          className="transformation-copy"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease }}
        >
          <span className="product-kicker">
            FROM CHAOS TO CLARITY
          </span>

          <h2>
            Everything.
            <br />
            <span>In sync.</span>
          </h2>

          <p>
            Disconnected employees. Scattered tasks.
            Delayed approvals. Bring everything together
            into one intelligent workspace.
          </p>

          <div className="transformation-status">
            <Check size={17} />
            ONE CONNECTED SYSTEM
          </div>
        </motion.div>

        <div className="transformation-network">
          <motion.div
            className="network-core"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
          >
            <strong>T.</strong>
            <small>TEAMOPS</small>
          </motion.div>

          <div className="network-line" />

          <div className="network-modules">
            {modules.map((module, index) => {
              const Icon = module.icon;

              return (
                <motion.div
                  key={module.title}
                  className="network-module"
                  initial={{
                    opacity: 0,
                    y: 35,
                    rotate: index % 2 ? 8 : -8,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotate: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.08,
                    ease,
                  }}
                  whileHover={{ y: -5 }}
                >
                  <div className="network-icon">
                    <Icon size={22} />
                  </div>

                  <strong>{module.title}</strong>

                  <span className="network-dot" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function PeopleVisual() {
  const employees = [
    ['AK', 'Alex Kumar', 'Engineering', 'Active'],
    ['PS', 'Priya Shah', 'Design', 'Active'],
    ['RM', 'Ryan Miller', 'Operations', 'On leave'],
  ];

  return (
    <div className="product-mockup">
      <div className="product-mockup-header">
        <div>
          <small>PEOPLE MANAGEMENT</small>
          <h4>Team directory</h4>
        </div>

        <Users size={23} />
      </div>

      <div className="product-stat">
        <span>Total employees</span>
        <strong>128</strong>
      </div>

      {employees.map((employee) => (
        <div
          className="product-data-row"
          key={employee[0]}
        >
          <div className="product-avatar">
            {employee[0]}
          </div>

          <div className="product-person">
            <strong>{employee[1]}</strong>
            <small>{employee[2]}</small>
          </div>

          <span className="product-data-status">
            {employee[3]}
          </span>
        </div>
      ))}
    </div>
  );
}

function WorkflowVisual() {
  const steps = [
    'New employee joins',
    'Create onboarding tasks',
    'Manager approval',
    'Onboarding completed',
  ];

  return (
    <div className="product-mockup">
      <div className="product-mockup-header">
        <div>
          <small>AUTOMATION ENGINE</small>
          <h4>Onboarding workflow</h4>
        </div>

        <Workflow size={23} />
      </div>

      {steps.map((step, index) => (
        <div key={step}>
          <div className="product-data-row">
            <div className="product-avatar">
              {index + 1}
            </div>

            <div className="product-person">
              <strong>{step}</strong>
            </div>

            <Check
              size={17}
              className="product-data-status"
            />
          </div>

          {index < steps.length - 1 && (
            <div className="product-workflow-line" />
          )}
        </div>
      ))}
    </div>
  );
}

function CapacityVisual() {
  const teams = [
    ['Engineering', 85],
    ['Design', 46],
    ['Operations', 62],
    ['Human resources', 34],
  ];

  return (
    <div className="product-mockup">
      <div className="product-mockup-header">
        <div>
          <small>RESOURCE INTELLIGENCE</small>
          <h4>Team capacity</h4>
        </div>

        <Layers3 size={23} />
      </div>

      {teams.map(([name, value]) => (
        <div
          className="product-capacity"
          key={name}
        >
          <div className="product-capacity-label">
            <span>{name}</span>
            <strong>{value}%</strong>
          </div>

          <div className="product-capacity-track">
            <motion.div
              className="product-capacity-fill"
              initial={{ width: 0 }}
              whileInView={{ width: `${value}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease }}
            />
          </div>
        </div>
      ))}

      <div className="product-insight">
        <Zap size={19} />
        Design team has available capacity.
      </div>
    </div>
  );
}

function AnalyticsVisual() {
  const bars = [35, 55, 45, 72, 61, 90, 78];

  return (
    <div className="product-mockup">
      <div className="product-mockup-header">
        <div>
          <small>BUSINESS INTELLIGENCE</small>
          <h4>Performance overview</h4>
        </div>

        <ChartNoAxesCombined size={23} />
      </div>

      <div className="product-stat">
        <span>Completed tasks</span>
        <strong>128</strong>
      </div>

      <div className="product-chart">
        {bars.map((height, index) => (
          <motion.div
            key={index}
            className="product-chart-bar"
            initial={{ height: 0 }}
            whileInView={{ height: `${height}%` }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: index * 0.07,
              ease,
            }}
          />
        ))}
      </div>

      <div className="product-insight">
        <Zap size={19} />
        Finance approvals require attention.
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

export function FeatureShowcase() {
  return (
    <section
      id="features"
      className="vertical-features"
    >
      <div className="product-section-label">
        <span>THE CAPABILITIES</span>
        <span>03 / 06</span>
      </div>

      <motion.div
        className="vertical-feature-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease }}
      >
        <h2>
          Work without <span>limits.</span>
        </h2>

        <p>
          Everything your business needs.
          Nothing it doesn't.
        </p>
      </motion.div>

      <div className="vertical-feature-list">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <motion.article
              key={feature.number}
              className={`vertical-feature-card ${
                index % 2 === 1 ? 'feature-reversed' : ''
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.7, ease }}
            >
              <div className="vertical-feature-copy">
                <div className="product-kicker">
                  <Icon size={18} />
                  {feature.number} / {feature.category}
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="vertical-feature-tags">
                  {feature.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <a
                  href="#workflows"
                  className="vertical-feature-link"
                >
                  Explore automation
                  <ArrowUpRight size={18} />
                </a>
              </div>

              <div className="vertical-feature-visual">
                <FeatureVisual type={feature.type} />
              </div>

              <span
                className="vertical-feature-number"
                aria-hidden="true"
              >
                {feature.number}
              </span>
            </motion.article>
          );
        })}
      </div>

      <div className="product-preview-caption">
        PRODUCT PREVIEWS / ILLUSTRATIVE DATA
      </div>
    </section>
  );
}
