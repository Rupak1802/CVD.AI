import { useState } from 'react';
import { AlertTriangle, Info, CheckCircle, XCircle, Bell, Filter, Wind } from 'lucide-react';
import { ALERT_DATA } from '../data/sampleData';

const SEV_CONFIG = {
  CRITICAL: { color: 'var(--status-red)',   bg: 'rgba(176,64,64,0.08)',  border: 'rgba(176,64,64,0.2)',  icon: XCircle       },
  WARNING:  { color: 'var(--status-amber)', bg: 'rgba(196,154,78,0.08)', border: 'rgba(196,154,78,0.2)', icon: AlertTriangle },
  INFO:     { color: 'var(--cvd-muted)',    bg: 'rgba(0,0,0,0.02)',       border: 'var(--cvd-border)',    icon: Info          },
};

export default function AlertCenter() {
  const [filter, setFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [dismissed, setDismissed] = useState([]);

  const gasAlerts = ALERT_DATA.filter(a => a.category?.includes('GAS') || a.type?.toLowerCase().includes('gas') || a.type?.toLowerCase().includes('mfc') || a.type?.toLowerCase().includes('pressure'));

  const counts = {
    ALL: ALERT_DATA.length,
    CRITICAL: ALERT_DATA.filter(a => a.severity === 'CRITICAL').length,
    WARNING: ALERT_DATA.filter(a => a.severity === 'WARNING').length,
    INFO: ALERT_DATA.filter(a => a.severity === 'INFO').length,
    GAS: gasAlerts.length,
  };

  const visible = ALERT_DATA.filter(a => {
    if (dismissed.includes(a.id)) return false;
    const matchSev = filter === 'ALL' || a.severity === filter;
    const matchCat = categoryFilter === 'ALL' || (categoryFilter === 'GAS' ? (a.category?.includes('GAS') || a.type?.toLowerCase().includes('mfc') || a.type?.toLowerCase().includes('pressure')) : true);
    return matchSev && matchCat;
  });

  return (
    <div className="page min-w-0">
      <header className="page-header">
        <div>
          <p className="eyebrow">Operational & Gas Incident Management</p>
          <h2 className="page-title" style={{ marginTop: 8 }}>Alert Center</h2>
          <p className="page-description">
            Centralised real-time alerts — abnormal gas line pressure, flow fluctuations, MFC calibration drifts, valve conditions, and thermal events.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <Bell style={{ width: 14, height: 14, color: 'var(--cvd-gold)' }} />
          <span style={{ fontSize: 12, color: 'var(--cvd-charcoal)', fontWeight: 500 }}>
            {counts.CRITICAL} critical · {counts.WARNING} warnings · {counts.GAS} gas events
          </span>
        </div>
      </header>

      {/* Summary strip (Requirement 8: Generate alerts for abnormal gas pressure, flow, and valve conditions) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Alerts', value: counts.ALL, color: 'var(--cvd-charcoal)' },
          { label: 'Gas & Pressure Events', value: counts.GAS, color: 'var(--cvd-gold)' },
          { label: 'Critical Severity', value: counts.CRITICAL, color: 'var(--status-red)' },
          { label: 'Warnings Active', value: counts.WARNING, color: 'var(--status-amber)' },
        ].map(k => (
          <div key={k.label} className="metric" style={{ padding: '16px 20px' }}>
            <div className="metric-label">{k.label}</div>
            <div className="metric-value" style={{ fontSize: 26, color: k.color }}>{k.value}</div>
          </div>
        ))}
      </div>

      <div className="panel flex-1">
        {/* Filter row */}
        <div className="panel-header">
          <h3 className="panel-title">Real-Time Event Stream</h3>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {['ALL', 'GAS', 'CRITICAL', 'WARNING', 'INFO'].map(f => {
              const isActive = (f === 'GAS' ? categoryFilter === 'GAS' : filter === f);
              return (
                <button
                  key={f}
                  onClick={() => {
                    if (f === 'GAS') {
                      setCategoryFilter(categoryFilter === 'GAS' ? 'ALL' : 'GAS');
                    } else {
                      setFilter(f);
                    }
                  }}
                  style={{
                    padding: '4px 10px',
                    borderRadius: 5,
                    fontSize: 10,
                    fontWeight: 600,
                    cursor: 'pointer',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    border: `1px solid ${isActive ? 'var(--cvd-charcoal)' : 'var(--cvd-border)'}`,
                    background: isActive ? 'var(--cvd-charcoal)' : 'transparent',
                    color: isActive ? 'var(--cvd-bg)' : 'var(--cvd-muted)',
                  }}
                >
                  {f} {counts[f] !== undefined ? `(${counts[f]})` : ''}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {visible.length === 0 && (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--cvd-muted)', fontSize: 13 }}>
              No alerts match the selected filter.
            </div>
          )}
          {visible.map(alert => {
            const cfg = SEV_CONFIG[alert.severity] || SEV_CONFIG.INFO;
            const Icon = cfg.icon;
            const isGas = alert.category?.includes('GAS') || alert.type?.toLowerCase().includes('gas') || alert.type?.toLowerCase().includes('mfc');

            return (
              <div key={alert.id} style={{
                display: 'flex', gap: 14, alignItems: 'flex-start',
                padding: '14px 16px',
                background: cfg.bg,
                border: `1px solid ${cfg.border}`,
                borderRadius: 10,
              }}>
                <Icon style={{ width: 16, height: 16, color: cfg.color, flexShrink: 0, marginTop: 1 }} strokeWidth={1.8} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--cvd-charcoal)' }}>{alert.type}</span>
                      <span style={{ padding: '1px 7px', borderRadius: 3, fontSize: 9, fontWeight: 700, textTransform: 'uppercase', background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
                        {alert.severity}
                      </span>
                      {isGas && (
                        <span style={{ padding: '1px 6px', borderRadius: 3, fontSize: 8.5, fontWeight: 700, textTransform: 'uppercase', background: 'rgba(184,147,90,0.15)', color: 'var(--cvd-gold)', border: '1px solid rgba(184,147,90,0.3)' }}>
                          Gas Incident
                        </span>
                      )}
                    </div>
                    <span style={{ fontSize: 11, color: 'var(--cvd-muted)', fontFamily: 'var(--font-mono)' }}>{alert.time}</span>
                  </div>

                  <p style={{ fontSize: 12, color: 'var(--cvd-charcoal)', margin: '0 0 6px', lineHeight: 1.45 }}>
                    <span style={{ fontWeight: 600, color: 'var(--cvd-gold)' }}>[{alert.reactor}] </span>
                    {alert.message}
                  </p>

                  {alert.action && (
                    <div style={{ fontSize: 11, color: 'var(--cvd-muted)', background: 'rgba(255,255,255,0.4)', padding: '6px 10px', borderRadius: 6, border: '1px solid var(--cvd-border)' }}>
                      <span style={{ fontWeight: 600, color: 'var(--cvd-charcoal)' }}>Recommended Protocol: </span>
                      {alert.action}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setDismissed(d => [...d, alert.id])}
                  style={{
                    background: 'none', border: 'none', color: 'var(--cvd-muted)',
                    cursor: 'pointer', fontSize: 11, padding: '2px 6px', borderRadius: 4,
                  }}
                >
                  Dismiss
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
