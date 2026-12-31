import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

import {
  UserPlus,
  ClipboardList,
  ShieldCheck,
  Bell,
  CheckCircle2,
  Play,
  RotateCcw,
  Check,
  Clock3,
  LoaderCircle,
  Workflow,
  Terminal,
  ArrowUpRight,
} from 'lucide-react';

import './WorkflowDemo.css';

const workflowSteps = [
  {
    id: 1,
    title: 'New employee joins',
    description: 'Employee registration event',
    type: 'TRIGGER',
    icon: UserPlus,
  },
  {
    id: 2,
    title: 'Create onboarding tasks',
    description: 'Generate assigned checklist',
    type: 'AUTOMATED ACTION',
    icon: ClipboardList,
  },
  {
    id: 3,
    title: 'Manager approval',
    description: 'Await confirmation from manager',
    type: 'APPROVAL',
    icon: ShieldCheck,
  },
  {
    id: 4,
    title: 'Send welcome notification',
    description: 'Notify employee and department',
    type: 'AUTOMATED ACTION',
    icon: Bell,
  },
  {
    id: 5,
    title: 'Onboarding completed',
    description: 'Employee workspace is ready',
    type: 'SUCCESS',
    icon: CheckCircle2,
  },
];

const createInitialStates = () =>
  workflowSteps.map(() => 'idle');

function WorkflowDemo() {
  const [states, setStates] = useState(createInitialStates);
  const [status, setStatus] = useState('ready');
  const [logs, setLogs] = useState([]);

  const timersRef = useRef([]);

  function clearTimers() {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  function schedule(callback, delay) {
    const timer = setTimeout(callback, delay);
    timersRef.current.push(timer);
  }

  function updateNode(index, state) {
    setStates((previous) =>
      previous.map((value, nodeIndex) =>
        nodeIndex === index ? state : value
      )
    );
  }

  function addLog(message, type = 'info') {
    const timestamp = new Date().toLocaleTimeString(
      'en-GB',
      {
        hour12: false,
      }
    );

    setLogs((previous) => [
      ...previous,
      {
        message,
        type,
        timestamp,
      },
    ]);
  }

  function resetWorkflow() {
    clearTimers();

    setStates(createInitialStates());
    setStatus('ready');
    setLogs([]);
  }

  function runWorkflow() {
    if (status !== 'ready') return;

    clearTimers();

    setStates(createInitialStates());
    setLogs([]);
    setStatus('running');

    updateNode(0, 'running');

    addLog('Workflow execution started.');
    addLog('New employee event received.');

    schedule(() => {
      updateNode(0, 'completed');
      updateNode(1, 'running');

      addLog('Employee event validated.', 'success');
      addLog('Generating onboarding tasks...');
    }, 1000);

    schedule(() => {
      updateNode(1, 'completed');
      updateNode(2, 'waiting');

      setStatus('waiting');

      addLog('Onboarding tasks created.', 'success');

      addLog(
        'Waiting for manager approval.',
        'warning'
      );
    }, 2300);
  }

  function approveWorkflow() {
    if (status !== 'waiting') return;

    setStatus('running');

    updateNode(2, 'completed');
    updateNode(3, 'running');

    addLog('Manager approval received.', 'success');
    addLog('Sending welcome notification...');

    schedule(() => {
      updateNode(3, 'completed');
      updateNode(4, 'running');

      addLog('Notification delivered.', 'success');
      addLog('Finalizing employee onboarding...');
    }, 1300);

    schedule(() => {
      updateNode(4, 'completed');

      setStatus('completed');

      addLog(
        'Workflow executed successfully.',
        'success'
      );
    }, 2300);
  }

  const completedCount = states.filter(
    (state) => state === 'completed'
  ).length;

  const progress =
    (completedCount / workflowSteps.length) * 100;

  const statusLabels = {
    ready: 'SYSTEM READY',
    running: 'EXECUTING WORKFLOW',
    waiting: 'AWAITING APPROVAL',
    completed: 'WORKFLOW COMPLETED',
  };

  return (
    <section
      className="workflow-demo-section"
      id="workflows"
    >
      <div className="workflow-demo-background" />

      {/* Section heading */}

      <div className="workflow-demo-header">
        <span>AUTOMATION ENGINE</span>
        <span>04 / 06</span>
      </div>

      <div className="workflow-demo-layout">

        {/* Left content */}

        <motion.div
          className="workflow-demo-copy"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <div className="workflow-demo-eyebrow">
            <Workflow size={17} />
            BUILT TO AUTOMATE
          </div>

          <h2>
            Workflows
            <br />
            that work
            <br />
            <span>for you.</span>
          </h2>

          <p>
            Stop managing repetitive processes.
            Start designing intelligent workflows
            that move your business forward.
          </p>

          <div className="workflow-demo-benefits">
            <div>
              <Check size={17} />
              No-code workflow creation
            </div>

            <div>
              <Check size={17} />
              Multi-level approval systems
            </div>

            <div>
              <Check size={17} />
              Event-driven automation
            </div>

            <div>
              <Check size={17} />
              Real-time execution tracking
            </div>
          </div>

          <a
            href="#get-started"
            className="workflow-demo-link"
          >
            Build your own workflows
            <ArrowUpRight size={19} />
          </a>
        </motion.div>

        {/* Interactive workflow simulator */}

        <motion.div
          className="workflow-demo-console"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
        >

          {/* Console toolbar */}

          <div className="workflow-console-header">
            <div className="workflow-console-title">
              <div className="workflow-console-icon">
                <Workflow size={20} />
              </div>

              <div>
                <strong>Employee onboarding</strong>
                <small>WORKFLOW / DEMO V1.0</small>
              </div>
            </div>

            <div
              className={`workflow-system-status ${status}`}
              role="status"
            >
              <span />
              {statusLabels[status]}
            </div>
          </div>

          {/* Progress bar */}

          <div className="workflow-progress-area">
            <div className="workflow-progress-label">
              <span>EXECUTION PROGRESS</span>
              <strong>{progress}%</strong>
            </div>

            <div className="workflow-progress-track">
              <motion.div
                className="workflow-progress-fill"
                animate={{
                  width: `${progress}%`,
                }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Workflow nodes */}

          <div className="workflow-demo-canvas">
            {workflowSteps.map((step, index) => {
              const Icon = step.icon;
              const nodeState = states[index];

              return (
                <div
                  className="workflow-node-wrapper"
                  key={step.id}
                >
                  <div
                    className={`workflow-demo-node ${nodeState}`}
                  >
                    <div className="workflow-node-icon">
                      <Icon size={20} />
                    </div>

                    <div className="workflow-node-content">
                      <small>{step.type}</small>
                      <strong>{step.title}</strong>
                      <span>{step.description}</span>
                    </div>

                    <div className="workflow-node-status">
                      {nodeState === 'completed' && (
                        <CheckCircle2 size={21} />
                      )}

                      {nodeState === 'running' && (
                        <LoaderCircle
                          size={21}
                          className="workflow-spinner"
                        />
                      )}

                      {nodeState === 'waiting' && (
                        <Clock3 size={21} />
                      )}

                      {nodeState === 'idle' && (
                        <div className="workflow-idle-dot" />
                      )}
                    </div>
                  </div>

                  {index !== workflowSteps.length - 1 && (
                    <div
                      className={`workflow-demo-connection ${
                        nodeState === 'completed'
                          ? 'connected'
                          : ''
                      }`}
                    >
                      {nodeState === 'completed' && (
                        <span className="workflow-particle" />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Controls */}

          <div className="workflow-demo-controls">
            <button
              type="button"
              className="workflow-run-button"
              onClick={runWorkflow}
              disabled={status !== 'ready'}
            >
              <Play size={17} />
              Run workflow
            </button>

            <button
              type="button"
              className="workflow-approve-button"
              onClick={approveWorkflow}
              disabled={status !== 'waiting'}
            >
              <Check size={17} />
              Approve
            </button>

            <button
              type="button"
              className="workflow-reset-button"
              onClick={resetWorkflow}
              aria-label="Reset workflow"
              title="Reset workflow"
            >
              <RotateCcw size={18} />
            </button>
          </div>

          {/* Execution terminal */}

          <div className="workflow-terminal">

            <div className="workflow-terminal-header">
              <Terminal size={15} />
              EXECUTION LOG

              <span>{logs.length} EVENTS</span>
            </div>

            <div
              className="workflow-terminal-content"
              role="log"
              aria-live="polite"
            >
              {logs.length === 0 ? (
                <div className="workflow-empty-log">
                  <span>$</span>
                  Waiting for workflow trigger...
                </div>
              ) : (
                logs.slice(-5).map((log, index) => (
                  <div
                    className={`workflow-log-line ${log.type}`}
                    key={`${logs.length}-${index}`}
                  >
                    <time>{log.timestamp}</time>

                    <span className="workflow-log-symbol">
                      {log.type === 'success'
                        ? '✓'
                        : log.type === 'warning'
                        ? '!'
                        : '>'}
                    </span>

                    <span>{log.message}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="workflow-demo-disclaimer">
            INTERACTIVE SIMULATION · NO REAL EMPLOYEE DATA
          </div>

        </motion.div>
      </div>
    </section>
  );
}

export default WorkflowDemo;