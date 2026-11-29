import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Server, Sparkles, Bell, Lightbulb,
  BrainCircuit, TrendingUp, FlaskConical, GitBranch,
  Sliders, Flame, GitCompare, DollarSign, FileText,
  Settings as SettingsIcon, Microscope, Cpu, Sun, Moon, X,
  ShieldAlert
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { FLEET_REACTORS, FINANCIAL_IMPACT_METRICS } from '../data/cvdAiData';

// EXACT 17 MODULES FROM SPECIFICATION MANUAL (DOC-20261129-WA0005)
const navSections = [
  {
    part: 'Part A — Monitoring Foundation',
    items: [
      { num: 'M1', name: 'Dashboard',                path: '/dashboard',         icon: LayoutDashboard, tag: 'CVD.AI' },
      { num: 'M2', name: 'Live Monitoring',          path: '/live-monitoring',   icon: Server,          tag: 'L-05' },
    ],
  },
  {
    part: 'Part B — Predictive Intelligence',
    items: [
      { num: 'M3/5', name: 'Defect Prediction & Risk', path: '/defect-prediction', icon: Sparkles, tag: 'L-05' },
      { num: 'M4', name: 'Early Warning (3-6h)',     path: '/early-warning',     icon: Bell,            tag: 'L-05' },
    ],
  },
  {
    part: 'Part C — Decision Support',
    items: [
      { num: 'M6', name: 'AI Recommendations',       path: '/recommendations',   icon: Lightbulb,       tag: 'CVD.AI' },
      { num: 'M7', name: 'Batch Decisions & Abort',  path: '/batch-decisions',   icon: BrainCircuit,    tag: 'L-05' },
    ],
  },
  {
    part: 'Part D — Investigation & Simulation',
    items: [
      { num: 'M8', name: 'Growth Analytics',         path: '/growth-analytics',  icon: TrendingUp,      tag: 'CVD.AI' },
      { num: 'M9', name: 'Root Cause Analysis',      path: '/root-cause-analysis', icon: FlaskConical, tag: 'L-05' },
      { num: 'M10', name: 'Digital Twin',            path: '/digital-twin',      icon: GitBranch,       tag: 'CVD.AI' },
      { num: 'M11', name: 'Parameter Simulator',    path: '/simulator',         icon: Sliders,         tag: 'Advanced' },
      { num: 'M12', name: 'HPHT Intelligence',       path: '/hpht-intelligence', icon: Flame,           tag: 'L-05' },
    ],
  },
  {
    part: 'Part E — Comparative, Financial & Reports',
    items: [
      { num: 'M13', name: 'Batch Comparison',        path: '/batch-comparison',  icon: GitCompare,      tag: 'Advanced' },
      { num: 'M14', name: 'Financial Impact & ROI',  path: '/financial-impact',  icon: DollarSign,      tag: 'L-05' },
      { num: 'M15', name: 'Reports & Certifications',path: '/reports',           icon: FileText,        tag: 'L-05' },
    ],
  },
  {
    part: 'Part F & G — Governance & Traceability',
    items: [
      { num: 'M16', name: 'Settings & Governance',   path: '/settings',          icon: SettingsIcon,    tag: 'CVD.AI' },
      { num: 'M17', name: 'Traceability & Seeds',    path: '/traceability',      icon: Microscope,      tag: 'L-05' },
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
        justifyContent: 'space-between',
        padding: '7px 10px',
        borderRadius: 7,
        fontSize: 12.5,
        fontWeight: isActive ? 600 : 400,
        color: 'var(--cvd-charcoal)',
        opacity: isActive ? 1 : 0.65,
        background: isActive ? 'var(--cvd-ivory)' : 'transparent',
        textDecoration: 'none',
        letterSpacing: '-0.01em',
        transition: 'background 0.12s ease, opacity 0.12s ease',
      })}
    >
      {({ isActive }) => (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <item.icon
              style={{
                width: 14,
                height: 14,
                flexShrink: 0,
                color: isActive ? 'var(--cvd-gold)' : 'var(--cvd-charcoal)',
                opacity: isActive ? 1 : 0.6,
              }}
              strokeWidth={isActive ? 2 : 1.6}
            />
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {item.name}
            </span>
          </div>
          <span style={{
            fontSize: 9.5,
            fontFamily: 'var(--font-mono)',
            padding: '1px 5px',
            borderRadius: 4,
            background: item.tag === 'L-05' ? 'rgba(184,147,90,0.15)' : 'rgba(0,0,0,0.04)',
            color: item.tag === 'L-05' ? 'var(--cvd-gold)' : 'var(--cvd-muted)',
            fontWeight: 600,
          }}>
            {item.num}
          </span>
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar({ onClose }) {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const activeCount = FLEET_REACTORS.filter(r => r.status === 'ACTIVE').length;
  const criticalCount = FLEET_REACTORS.filter(r => r.status === 'CRITICAL' || r.status === 'WARNING').length;

  return (
    <aside style={{
      borderRight: '1px solid var(--cvd-border)',
      background: 'var(--cvd-bg)',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      width: '100%',
      overflow: 'hidden',
    }}>
      {/* Brand Header */}
      <div style={{
        padding: '16px 14px',
        borderBottom: '1px solid var(--cvd-border)',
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
            <Cpu style={{ width: 16, height: 16, color: 'var(--cvd-gold)' }} strokeWidth={1.5} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--cvd-charcoal)', lineHeight: 1 }}>
              CVD.AI
            </div>
            <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--cvd-gold)', marginTop: 3 }}>
              Defect Decision Platform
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

      {/* Live Fleet Strip */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 1,
        background: 'var(--cvd-border)',
        borderBottom: '1px solid var(--cvd-border)',
        flexShrink: 0,
      }}>
        <div style={{ background: 'var(--cvd-bg)', padding: '8px 12px' }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--cvd-muted)', marginBottom: 2 }}>
            Active Fleet
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--cvd-charcoal)', fontFamily: 'var(--font-mono)' }}>
            {activeCount} / {FLEET_REACTORS.length} Online
          </div>
        </div>
        <div style={{ background: 'var(--cvd-bg)', padding: '8px 12px' }}>
          <div style={{ fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--cvd-muted)', marginBottom: 2 }}>
            L-05 Warnings
          </div>
          <div style={{ fontSize: 12, fontWeight: 600, color: criticalCount > 0 ? 'var(--status-amber)' : 'var(--status-green)', fontFamily: 'var(--font-mono)' }}>
            {criticalCount} At Risk
          </div>
        </div>
      </div>

      {/* 17 Modules Navigation */}
      <nav style={{ flex: 1, overflowY: 'auto', padding: '8px 0', scrollbarWidth: 'none' }}>
        <style>{`nav::-webkit-scrollbar{display:none}`}</style>
        {navSections.map((sec) => (
          <div key={sec.part} style={{ marginBottom: 8 }}>
            <div style={{
              padding: '6px 14px 4px',
              fontSize: 9,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--cvd-gold)',
            }}>
              {sec.part}
            </div>
            <ul style={{ listStyle: 'none', margin: 0, padding: '0 8px', display: 'flex', flexDirection: 'column', gap: 1 }}>
              {sec.items.map(item => (
                <li key={item.name}>
                  <NavItem item={item} onClose={onClose} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div style={{
        borderTop: '1px solid var(--cvd-border)',
        padding: '10px 14px',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--status-green)', display: 'block', flexShrink: 0 }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--cvd-charcoal)' }}>
              17-Module Spec
            </span>
          </div>
          <div style={{ fontSize: 9.5, color: 'var(--cvd-muted)', marginTop: 2, paddingLeft: 12, fontFamily: 'var(--font-mono)' }}>
            L-05 Gap Mitigated
          </div>
        </div>
        <button
          onClick={() => setIsDark(d => !d)}
          style={{
            width: 28, height: 28,
            border: '1px solid var(--cvd-border)',
            background: 'var(--cvd-paper)',
            borderRadius: 7,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
            color: 'var(--cvd-muted)',
            flexShrink: 0,
          }}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun style={{ width: 13, height: 13 }} /> : <Moon style={{ width: 13, height: 13 }} />}
        </button>
      </div>
    </aside>
  );
}
