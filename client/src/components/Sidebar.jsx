import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Server, Lightbulb, LineChart,
  AlertTriangle, PlaySquare, FileText, Settings as SettingsIcon,
  Sun, Moon, X, Cpu, Zap, BarChart2, GitBranch,
  Wrench, Star, DollarSign, Leaf, Bell, Bot, Trophy,
  FlameKindling, PiggyBank, Package, SlidersHorizontal,
  CalendarClock, BrainCircuit, FlaskConical, TrendingUp,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchReactors, socket } from '../services/api';

const navGroups = [
  {
    label: 'Monitor',
    items: [
      { name: 'Dashboard',              path: '/dashboard',              icon: LayoutDashboard },
      { name: 'Reactors',               path: '/reactors',               icon: Server          },
      { name: 'Anomalies',              path: '/anomalies',              icon: AlertTriangle   },
      { name: 'Energy Analytics',       path: '/energy-analytics',       icon: Zap             },
      { name: 'Production',             path: '/production-intelligence',icon: BarChart2       },
      { name: 'Digital Twin',           path: '/digital-twin',           icon: GitBranch       },
      { name: 'Quality Intelligence',   path: '/quality-intelligence',   icon: Star            },
      { name: 'Alert Center',           path: '/alert-center',           icon: Bell            },
    ],
  },
  {
    label: 'Optimize',
    items: [
      { name: 'Recommendations',        path: '/recommendations',        icon: Lightbulb       },
      { name: 'Forecasting',            path: '/forecasting',            icon: LineChart       },
      { name: 'Simulator',              path: '/simulator',              icon: PlaySquare      },
      { name: 'Predictive Maintenance', path: '/predictive-maintenance', icon: Wrench          },
      { name: 'Cost Intelligence',      path: '/cost-intelligence',      icon: DollarSign      },
      { name: 'Energy Optimization',    path: '/energy-optimization',    icon: FlameKindling   },
      { name: 'Process Optimization',   path: '/process-optimization',   icon: SlidersHorizontal },
      { name: 'Prod. Scheduling',       path: '/production-scheduling',  icon: CalendarClock   },
    ],
  },
  {
    label: 'Manage',
    items: [
      { name: 'Reports',               path: '/reports',                 icon: FileText        },
      { name: 'Sustainability',        path: '/sustainability-dashboard', icon: Leaf            },
      { name: 'Benchmarking',          path: '/benchmarking',            icon: Trophy          },
      { name: 'AI Copilot',            path: '/ai-copilot',              icon: Bot             },
      { name: 'Energy Savings',        path: '/energy-savings',          icon: PiggyBank       },
      { name: 'Margin Intelligence',   path: '/margin-intelligence',     icon: TrendingUp      },
      { name: 'Batch Analytics',       path: '/batch-analytics',         icon: Package         },
      { name: 'Root Cause Analysis',   path: '/root-cause-analysis',     icon: FlaskConical    },
      { name: 'AI Decision Center',    path: '/ai-decision-center',      icon: BrainCircuit    },
      { name: 'Settings',              path: '/settings',                icon: SettingsIcon    },
    ],
  },
];

function NavItem({ item, onClose }) {
  return (
    <NavLink
      to={item.path}
      onClick={onClose}
      style={({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: 9,
        padding: '7px 10px',
        borderRadius: 7,
        fontSize: 13,
        fontWeight: isActive ? 500 : 400,
        color: isActive ? 'var(--cvd-charcoal)' : 'var(--cvd-charcoal)',
        opacity: isActive ? 1 : 0.55,
        background: isActive ? 'var(--cvd-ivory)' : 'transparent',
        textDecoration: 'none',
        letterSpacing: '-0.01em',
        transition: 'background 0.1s, color 0.1s, opacity 0.1s',
      })}
    >
      {({ isActive }) => (
        <>
          <item.icon
            style={{
              width: 14,
              height: 14,
              flexShrink: 0,
              color: isActive ? 'var(--cvd-gold)' : 'var(--cvd-charcoal)',
              opacity: isActive ? 1 : 0.45,
            }}
            strokeWidth={isActive ? 2 : 1.6}
          />
          {item.name}
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar({ onClose }) {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  );
  const [telemetry, setTelemetry] = useState({});

  const { data: reactors } = useQuery({ queryKey: ['reactors'], queryFn: fetchReactors });

  useEffect(() => {
    const handle = (data) => {
      const map = {};
      data.forEach(t => (map[t.reactorId] = t));
      setTelemetry(map);
    };
    socket.on('telemetry', handle);
    return () => socket.off('telemetry', handle);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const onlineCount  = reactors?.filter(r => r.status === 'RUNNING').length ?? 0;
  const totalCount   = reactors?.length ?? 0;
  const warningCount = reactors?.filter(r => r.status === 'WARNING' || r.status === 'CRITICAL').length ?? 0;
  const totalEnergy  = Object.values(telemetry).reduce((a, c) => a + (c.energyConsumption || 0), 0);

  return (
    <aside style={{
      borderRight: '1px solid var(--glass-border)',
      background: 'var(--glass-surface-heavy)',
      backdropFilter: 'blur(28px) saturate(1.5)',
      WebkitBackdropFilter: 'blur(28px) saturate(1.5)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      width: '100%',
      overflow: 'hidden',
    }}>

      {/* ── Brand ── */}
      <div style={{
        padding: '18px 16px 16px',
        borderBottom: '1px solid var(--glass-border-faint)',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32,
            background: 'var(--cvd-charcoal)',
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Cpu style={{ width: 15, height: 15, color: 'var(--cvd-gold)' }} strokeWidth={1.5} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '-0.03em', color: 'var(--cvd-charcoal)', lineHeight: 1 }}>
              Watt
            </div>
            <div style={{ fontSize: 9, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--cvd-muted)', marginTop: 3 }}>
              Reactor Intelligence
            </div>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="md:hidden" style={{
            width: 26, height: 26, borderRadius: 6, border: 'none',
            background: 'var(--cvd-paper)', color: 'var(--cvd-muted)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>
            <X style={{ width: 13, height: 13 }} />
          </button>
        )}
      </div>

      {/* ── Live stats strip ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 1,
        background: 'var(--glass-border-faint)',
        borderBottom: '1px solid var(--glass-border-faint)',
        flexShrink: 0,
      }}>
        {[
          { label: 'Online',  value: `${onlineCount} / ${totalCount}`, color: 'var(--cvd-charcoal)' },
          { label: 'Alerts',  value: warningCount,                      color: warningCount > 0 ? 'var(--status-amber)' : 'var(--cvd-charcoal)' },
          { label: 'Power',   value: `${totalEnergy.toFixed(1)} kW`,    color: 'var(--cvd-charcoal)' },
          { label: 'Live',
            value: (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--status-green)', display: 'inline-block' }} />
                <span>Active</span>
              </span>
            ),
            color: 'var(--status-green)',
          },
        ].map((s, i) => (
          <div key={i} style={{
            background: 'var(--glass-inset)',
            padding: '10px 14px',
          }}>
            <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--cvd-muted)', marginBottom: 4 }}>
              {s.label}
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: s.color, letterSpacing: '-0.02em' }}>
              {s.value}
            </div>
          </div>
        ))}
      </div>

      {/* ── Nav ── */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '10px 0', scrollbarWidth: 'none' }}>
        <style>{`nav::-webkit-scrollbar{display:none}`}</style>
        {navGroups.map((group) => (
          <div key={group.label} style={{ marginBottom: 2 }}>
            <div style={{
              padding: '10px 16px 5px',
              fontSize: 9,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--cvd-muted)',
              opacity: 0.6,
            }}>
              {group.label}
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: '0 8px', display: 'flex', flexDirection: 'column', gap: 1 }}>
              {group.items.map(item => (
                <li key={item.name}>
                  <NavItem item={item} onClose={onClose} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* ── Footer ── */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.25)',
        padding: '12px 16px',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--status-green)', display: 'block', flexShrink: 0 }} />
            <span style={{ fontSize: 11, fontWeight: 500, color: 'var(--cvd-charcoal)', letterSpacing: '-0.01em' }}>
              All systems online
            </span>
          </div>
          <div style={{ fontSize: 9.5, color: 'var(--cvd-muted)', marginTop: 3, paddingLeft: 12 }}>
            v1.0 · Watt Platform
          </div>
        </div>
        <button
          onClick={() => setIsDark(d => !d)}
          style={{
            width: 30, height: 30,
            border: '1px solid var(--cvd-border)',
            background: 'var(--cvd-paper)',
            borderRadius: 7,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--cvd-muted)',
            flexShrink: 0,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--cvd-ivory)'; e.currentTarget.style.color = 'var(--cvd-charcoal)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--cvd-paper)'; e.currentTarget.style.color = 'var(--cvd-muted)'; }}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun style={{ width: 13, height: 13 }} /> : <Moon style={{ width: 13, height: 13 }} />}
        </button>
      </div>
    </aside>
  );
}
