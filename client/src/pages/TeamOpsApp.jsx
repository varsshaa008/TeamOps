
import { useEffect, useState } from 'react';

import {
  LayoutDashboard,
  Users,
  ClipboardList,
  CalendarDays,
  CalendarCheck,
  Workflow,
  CreditCard,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Search,
  ArrowUpRight,
  Eye,
  EyeOff,
  Menu,
  X,
} from 'lucide-react';

import './TeamOpsApp.css';

const API = 'http://localhost:5000/api';

async function request(path, method = 'GET', data) {
  const res = await fetch(`${API}${path}`, {
    method,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    ...(data ? { body: JSON.stringify(data) } : {}),
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || 'Request failed');
  }

  return result;
}

const modules = [
  {
    name: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Employees',
    icon: Users,
    fields: ['Employee name', 'Department / Role'],
    statuses: ['Active', 'Inactive'],
  },
  {
    name: 'Tasks',
    icon: ClipboardList,
    fields: ['Task name', 'Assigned employee / Deadline'],
    statuses: ['Pending', 'In Progress', 'Completed'],
  },
  {
    name: 'Attendance',
    icon: CalendarDays,
    fields: ['Employee name', 'Attendance date'],
    statuses: ['Present', 'Absent'],
  },
  {
    name: 'Leave',
    icon: CalendarCheck,
    fields: ['Employee name', 'Leave dates / Reason'],
    statuses: ['Pending', 'Approved', 'Rejected'],
  },
  {
    name: 'Workflows',
    icon: Workflow,
    fields: ['Workflow name', 'Description'],
    statuses: ['Draft', 'Running', 'Completed'],
  },
  {
    name: 'Subscriptions',
    icon: CreditCard,
  },
];

function AuthPage({ onLogin, initialMode }) {
  const [signup, setSignup] = useState(initialMode === 'signup');
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();

    setError('');
    setBusy(true);

    const data = Object.fromEntries(
      new FormData(event.currentTarget)
    );

    try {
      const account = await request(
        signup ? '/register' : '/login',
        'POST',
        data
      );

      onLogin(account);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="to-auth">
      <div className="to-auth-visual">
        <a className="to-logo" href="#home">
          teamops<span>.</span>
        </a>

        <div className="to-orbit">T.</div>

        <div>
          <small>PEOPLE × PROCESS</small>

          <h1>
            Less chaos.
            <br />
            <span>More flow.</span>
          </h1>

          <p>
            One intelligent workspace for your entire team.
          </p>
        </div>
      </div>

      <div className="to-auth-side">
        <form className="to-auth-form" onSubmit={submit}>
          <a href="#home" className="to-back">
            ← Back to website
          </a>

          <h2>
            {signup ? 'Create workspace' : 'Welcome back.'}
          </h2>

          <p>
            {signup
              ? 'Start managing your organization.'
              : 'Sign in to your TeamOps workspace.'}
          </p>

          {signup && (
            <>
              <label>Your name</label>
              <input name="name" required minLength={2} />

              <label>Organization name</label>
              <input name="organization" required minLength={2} />
            </>
          )}

          <label>Email address</label>
          <input name="email" type="email" required />

          <label>Password</label>

          <div className="to-password">
            <input
              name="password"
              type={visible ? 'text' : 'password'}
              minLength={8}
              maxLength={72}
              required
            />

            <button
              type="button"
              aria-label="Toggle password visibility"
              onClick={() => setVisible(!visible)}
            >
              {visible ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && <div className="to-error">{error}</div>}

          <button className="to-primary" disabled={busy}>
            {busy
              ? 'Please wait...'
              : signup
                ? 'Create workspace'
                : 'Sign in'}

            <ArrowUpRight size={18} />
          </button>

          <p>
            {signup ? 'Already registered?' : 'New to TeamOps?'}
            {' '}
            <button
              type="button"
              className="to-text-button"
              onClick={() => {
                setSignup(!signup);
                setError('');
              }}
            >
              {signup ? 'Sign in' : 'Create account'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

function Workspace({ user, setUser, onLogout }) {
  const [page, setPage] = useState('Dashboard');
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [menu, setMenu] = useState(false);

  async function load() {
    try {
      setRecords(await request('/records'));
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const module = modules.find(item => item.name === page);

  const filtered = records.filter(
    record =>
      record.module === page &&
      `${record.title} ${record.details} ${record.status}`
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  function navigate(name) {
    setPage(name);
    setSearch('');
    setForm(null);
    setError('');
    setMenu(false);
  }

  function add() {
    setForm({
      module: page,
      title: '',
      details: '',
      status: module.statuses[0],
    });
  }

  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setError('');

    try {
      await request(
        form.id ? `/records/${form.id}` : '/records',
        form.id ? 'PUT' : 'POST',
        form
      );

      setForm(null);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(id) {
    if (!window.confirm('Delete this record?')) return;

    try {
      await request(`/records/${id}`, 'DELETE');
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function choosePlan(plan) {
    try {
      setUser(await request('/plan', 'PUT', { plan }));
    } catch (err) {
      setError(err.message);
    }
  }

  const stats = [
    ['Employees', records.filter(r => r.module === 'Employees').length],
    ['Tasks', records.filter(r => r.module === 'Tasks').length],
    ['Attendance', records.filter(r =>
      r.module === 'Attendance' && r.status === 'Present'
    ).length],
    ['Workflows', records.filter(r => r.module === 'Workflows').length],
  ];

  return (
    <div className="to-workspace">
      <aside className={`to-sidebar ${menu ? 'open' : ''}`}>
        <a className="to-logo" href="#home">
          teamops<span>.</span>
        </a>

        <div className="to-organization">
          <strong>{user.organization}</strong>
          <small>{user.plan} workspace</small>
        </div>

        <small className="to-nav-label">WORKSPACE</small>

        <nav>
          {modules.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={page === item.name ? 'active' : ''}
                onClick={() => navigate(item.name)}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <button
          className="to-logout"
          onClick={async () => {
            try {
              await request('/logout', 'POST');
              onLogout();
            } catch (err) {
              setError(err.message);
            }
          }}
        >
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="to-main">
        <header className="to-topbar">
          <button
            className="to-mobile-menu"
            aria-label="Toggle menu"
            onClick={() => setMenu(!menu)}
          >
            <Menu size={22} />
          </button>

          <div>
            <small>WORKSPACE / {page.toUpperCase()}</small>
            <h1>{page}</h1>
          </div>

          <div className="to-profile">
            <div>{user.name.slice(0, 2).toUpperCase()}</div>
            <span>{user.name}</span>
          </div>
        </header>

        {error && <div className="to-error">{error}</div>}

        {page === 'Dashboard' && (
          <>
            <section className="to-welcome">
              <small>YOUR COMMAND CENTER</small>
              <h2>Welcome, {user.name}.</h2>
              <p>Manage your people and processes in one place.</p>
            </section>

            <div className="to-stats">
              {stats.map(([label, value]) => (
                <button
                  className="to-card"
                  key={label}
                  onClick={() => navigate(label)}
                >
                  <small>{label}</small>
                  <strong>{value}</strong>
                  <span>View details ↗</span>
                </button>
              ))}
            </div>

            <section className="to-panel">
              <h2>Recent activity</h2>

              {!records.length && (
                <p className="to-empty">
                  No records yet. Add an employee or create a task.
                </p>
              )}

              {records.slice(0, 6).map(record => (
                <div className="to-activity" key={record.id}>
                  <div>
                    <strong>{record.title}</strong>
                    <small>{record.module}</small>
                  </div>

                  <span className="to-status">{record.status}</span>
                </div>
              ))}
            </section>
          </>
        )}

        {page === 'Subscriptions' && (
          <>
            <h2>Your plan: {user.plan}</h2>
            <p className="to-muted">
              Demo subscription selection. No payment is collected.
            </p>

            <div className="to-plans">
              {[
                ['Starter', '0'],
                ['Professional', '999'],
                ['Enterprise', '2,499'],
              ].map(([name, price]) => (
                <div className="to-panel" key={name}>
                  <h3>{name}</h3>

                  <h2>₹{price}<small>/mo</small></h2>

                  <button
                    className="to-primary"
                    disabled={user.plan === name}
                    onClick={() => choosePlan(name)}
                  >
                    {user.plan === name ? 'Current plan' : 'Select plan'}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {module.statuses && (
          <section className="to-panel">
            <div className="to-toolbar">
              <div className="to-search">
                <Search size={18} />

                <input
                  placeholder={`Search ${page.toLowerCase()}...`}
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>

              <button className="to-primary" onClick={add}>
                <Plus size={18} />
                Add record
              </button>
            </div>

            <div className="to-table-wrap">
              <table className="to-table">
                <thead>
                  <tr>
                    <th>{module.fields[0]}</th>
                    <th>{module.fields[1]}</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filtered.map(record => (
                    <tr key={record.id}>
                      <td>{record.title}</td>
                      <td>{record.details || '—'}</td>

                      <td>
                        <span className="to-status">{record.status}</span>
                      </td>

                      <td>
                        <button
                          aria-label="Edit record"
                          onClick={() => setForm({ ...record })}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          aria-label="Delete record"
                          onClick={() => remove(record.id)}
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {!filtered.length && (
                <p className="to-empty">
                  No matching records. Click Add record to get started.
                </p>
              )}
            </div>
          </section>
        )}

        {form && (
          <div className="to-modal-overlay">
            <form className="to-modal" onSubmit={save}>
              <div className="to-modal-header">
                <h2>{form.id ? 'Edit' : 'Add'} record</h2>

                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setForm(null)}
                >
                  <X size={22} />
                </button>
              </div>

              <label>{module.fields[0]}</label>

              <input
                required
                maxLength={150}
                value={form.title}
                onChange={e =>
                  setForm({ ...form, title: e.target.value })
                }
              />

              <label>{module.fields[1]}</label>

              <textarea
                maxLength={500}
                value={form.details}
                onChange={e =>
                  setForm({ ...form, details: e.target.value })
                }
              />

              <label>Status</label>

              <select
                value={form.status}
                onChange={e =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                {module.statuses.map(status => (
                  <option key={status}>{status}</option>
                ))}
              </select>

              {error && <div className="to-error">{error}</div>}

              <button className="to-primary" disabled={busy}>
                {busy ? 'Saving...' : 'Save record'}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}

export default function TeamOpsApp({ initialMode = 'login' }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    request('/me')
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="to-loading">Loading TeamOps...</div>;
  }

  if (!user) {
    return (
      <AuthPage
        initialMode={initialMode}
        onLogin={account => {
          setUser(account);
          window.location.hash = 'app';
        }}
      />
    );
  }

  return (
    <Workspace
      user={user}
      setUser={setUser}
      onLogout={() => {
        setUser(null);
        window.location.hash = 'home';
      }}
    />
  );
}
