
import { useLayoutEffect, useRef } from 'react';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import {
  LayoutDashboard,
  Users,
  CalendarDays,
  ClipboardList,
  Workflow,
  ChartNoAxesCombined,
  Settings,
  Bell,
  Search,
  ChevronDown,
  ArrowUpRight,
  Clock3,
  CheckCircle2,
  Zap,
  MoreHorizontal,
  ArrowRight,
} from 'lucide-react';

import './DashboardReveal.css';

gsap.registerPlugin(ScrollTrigger);

const menuItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Employees', icon: Users },
  { label: 'Attendance', icon: CalendarDays },
  { label: 'Tasks', icon: ClipboardList },
  { label: 'Workflows', icon: Workflow },
  { label: 'Analytics', icon: ChartNoAxesCombined },
  { label: 'Settings', icon: Settings },
];

const statistics = [
  {
    label: 'Total employees',
    value: '128',
    change: '+8 this month',
    icon: Users,
  },
  {
    label: 'Active tasks',
    value: '46',
    change: '12 due today',
    icon: ClipboardList,
  },
  {
    label: 'Attendance',
    value: '94%',
    change: 'Today',
    icon: CalendarDays,
  },
  {
    label: 'Active workflows',
    value: '24',
    change: '18 automated',
    icon: Workflow,
  },
];

const departments = [
  { name: 'Engineering', value: 85 },
  { name: 'Design', value: 46 },
  { name: 'Operations', value: 62 },
  { name: 'Human resources', value: 34 },
];

const activities = [
  {
    initials: 'AK',
    name: 'Alex Kumar',
    action: 'Completed onboarding',
    time: '2 min ago',
  },
  {
    initials: 'PS',
    name: 'Priya Shah',
    action: 'Submitted leave request',
    time: '15 min ago',
  },
  {
    initials: 'RM',
    name: 'Ryan Miller',
    action: 'Completed assigned task',
    time: '32 min ago',
  },
];

const chartData = [35, 55, 45, 72, 61, 90, 78];

function DashboardMockup() {
  return (
    <div className="reveal-dashboard">

      {/* Sidebar */}

      <aside className="reveal-sidebar">

        <div className="reveal-logo">
          teamops<span>.</span>
        </div>

        <div className="reveal-organization">
          <div className="reveal-org-avatar">S.</div>

          <div>
            <strong>Studio North</strong>
            <small>Pro workspace</small>
          </div>

          <ChevronDown size={12} />
        </div>

        <div className="reveal-menu-label">
          WORKSPACE
        </div>

        <div className="reveal-menu">
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className={`reveal-menu-item ${
                  index === 0 ? 'active' : ''
                }`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>

        <div className="reveal-sidebar-bottom">
          <span className="reveal-live-dot" />
          ALL SYSTEMS ONLINE
        </div>

      </aside>

      {/* Main dashboard */}

      <div className="reveal-main">

        <div className="reveal-topbar">
          <div>
            <small>WORKSPACE / OVERVIEW</small>
            <h3>Good morning, Alex.</h3>
          </div>

          <div className="reveal-topbar-actions">
            <div className="reveal-topbar-icon">
              <Search size={17} />
            </div>

            <div className="reveal-topbar-icon">
              <Bell size={17} />
            </div>

            <div className="reveal-profile">
              AK
            </div>
          </div>
        </div>

        <div className="reveal-welcome">
          <div>
            <h4>Organization overview</h4>
            <p>
              Here's what's happening with your
              team today.
            </p>
          </div>

          <span className="reveal-date">
            <CalendarDays size={14} />
            DEC 28, 2026
          </span>
        </div>

        {/* Statistics */}

        <div className="reveal-stats">
          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                className="reveal-stat-card"
                key={stat.label}
              >
                <div className="reveal-stat-top">
                  <span>{stat.label}</span>
                  <Icon size={16} />
                </div>

                <strong>{stat.value}</strong>

                <small>
                  <ArrowUpRight size={12} />
                  {stat.change}
                </small>
              </div>
            );
          })}
        </div>

        {/* Charts */}

        <div className="reveal-chart-grid">

          <div className="reveal-panel">
            <div className="reveal-panel-header">
              <div>
                <h4>Workflow activity</h4>
                <small>Last 7 days</small>
              </div>

              <MoreHorizontal size={19} />
            </div>

            <div className="reveal-chart-summary">
              <strong>284</strong>
              <span>Executions</span>
            </div>

            <div className="reveal-chart">
              {chartData.map((value, index) => (
                <div
                  key={index}
                  className="reveal-chart-column"
                >
                  <div className="reveal-bar-track">
                    <div
                      className="reveal-chart-bar"
                      style={{
                        height: `${value}%`,
                      }}
                    />
                  </div>

                  <small>
                    {
                      [
                        'MON',
                        'TUE',
                        'WED',
                        'THU',
                        'FRI',
                        'SAT',
                        'SUN',
                      ][index]
                    }
                  </small>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-panel">

            <div className="reveal-panel-header">
              <div>
                <h4>Team workload</h4>
                <small>Department capacity</small>
              </div>

              <MoreHorizontal size={19} />
            </div>

            <div className="reveal-capacity-list">
              {departments.map((department) => (
                <div
                  className="reveal-capacity-item"
                  key={department.name}
                >
                  <div>
                    <span>{department.name}</span>
                    <strong>{department.value}%</strong>
                  </div>

                  <div className="reveal-capacity-track">
                    <div
                      className="reveal-capacity-fill"
                      style={{
                        width: `${department.value}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Recent activities */}

        <div className="reveal-activity-grid">

          <div className="reveal-panel">

            <div className="reveal-panel-header">
              <div>
                <h4>Recent activity</h4>
                <small>Live organization updates</small>
              </div>

              <MoreHorizontal size={18} />
            </div>

            {activities.map((activity) => (
              <div
                className="reveal-activity"
                key={activity.name}
              >
                <div className="reveal-activity-avatar">
                  {activity.initials}
                </div>

                <div className="reveal-activity-info">
                  <strong>{activity.name}</strong>
                  <small>{activity.action}</small>
                </div>

                <span>{activity.time}</span>
              </div>
            ))}

          </div>

          <div className="reveal-panel">

            <div className="reveal-panel-header">
              <div>
                <h4>Pending approvals</h4>
                <small>Requires your attention</small>
              </div>

              <Clock3 size={18} />
            </div>

            <div className="reveal-approval">
              <CalendarDays size={18} />

              <div>
                <strong>Leave request</strong>
                <small>Priya Shah</small>
              </div>

              <ArrowRight size={15} />
            </div>

            <div className="reveal-approval">
              <CheckCircle2 size={18} />

              <div>
                <strong>Task completion</strong>
                <small>Engineering team</small>
              </div>

              <ArrowRight size={15} />
            </div>

          </div>
        </div>

        {/* Smart insight */}

        <div className="reveal-insight">

          <div className="reveal-insight-icon">
            <Zap size={20} />
          </div>

          <div>
            <strong>Smart recommendation</strong>

            <small>
              The design team has available capacity.
              Consider redistributing upcoming tasks.
            </small>
          </div>

          <ArrowUpRight size={18} />

        </div>

      </div>
    </div>
  );
}

function DashboardReveal() {
  const sectionRef = useRef(null);
  const screenRef = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      '(min-width: 901px) and (prefers-reduced-motion: no-preference)',
      () => {
        const context = gsap.context(() => {
          gsap.fromTo(
            screenRef.current,
            {
              rotateX: 28,
              rotateY: -10,
              scale: 0.83,
              y: 70,
              opacity: 0.65,
            },
            {
              rotateX: 0,
              rotateY: 0,
              scale: 1,
              y: 0,
              opacity: 1,
              ease: 'none',

              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 75%',
                end: 'top -20%',
                scrub: 1.2,
                invalidateOnRefresh: true,
              },
            }
          );

          gsap.fromTo(
            '.reveal-chart-bar',
            {
              scaleY: 0,
            },
            {
              scaleY: 1,
              duration: 1.3,
              stagger: 0.1,
              ease: 'power3.out',

              scrollTrigger: {
                trigger: screenRef.current,
                start: 'top 65%',
                once: true,
              },
            }
          );

          gsap.fromTo(
            '.reveal-capacity-fill',
            {
              scaleX: 0,
            },
            {
              scaleX: 1,
              duration: 1.5,
              stagger: 0.15,
              ease: 'power3.out',

              scrollTrigger: {
                trigger: screenRef.current,
                start: 'top 65%',
                once: true,
              },
            }
          );
        }, sectionRef);

        return () => context.revert();
      }
    );

    return () => media.revert();
  }, []);

  return (
    <section
      className="dashboard-reveal-section"
      ref={sectionRef}
      id="dashboard"
    >

      <div className="reveal-background-glow" />

      <div className="reveal-section-header">
        <span>YOUR COMMAND CENTER</span>
        <span>05 / 06</span>
      </div>

      <div className="reveal-heading">
        <div className="reveal-eyebrow">
          <span className="reveal-live-dot" />
          ONE WORKSPACE. COMPLETE CLARITY.
        </div>

        <h2>
          See the bigger
          <br />
          <span>picture.</span>
        </h2>

        <p>
          Every employee. Every workflow. Every decision.
          Connected in one beautifully intelligent workspace.
        </p>
      </div>

      <div className="reveal-perspective">

        <div
          className="reveal-screen"
          ref={screenRef}
        >
          <div className="reveal-browser-bar">

            <div className="reveal-browser-dots">
              <span />
              <span />
              <span />
            </div>

            <div className="reveal-browser-address">
              TEAMOPS / WORKSPACE PREVIEW
            </div>

            <span className="reveal-browser-version">
              V1.0
            </span>

          </div>

          <DashboardMockup />

        </div>

      </div>

      <div className="reveal-caption">
        <span>PRODUCT INTERFACE / CONCEPT</span>
        <span>ILLUSTRATIVE DATA</span>
      </div>

      <div className="reveal-bottom">
        <p>
          Built for clarity.
          <br />
          Designed for momentum.
        </p>

        <a href="#get-started">
          Experience TeamOps
          <ArrowUpRight size={20} />
        </a>
      </div>

    </section>
  );
}

export default DashboardReveal;
