import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { fetchReactors, fetchGasOverview, socket } from '../services/api';
import { Link } from 'react-router-dom';
import { Server, Zap, Activity, AlertCircle, ArrowUpRight, Wind, Gauge, Flame } from 'lucide-react';
import { motion, useSpring, useTransform, AnimatePresence } from 'framer-motion';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { REACTOR_PRODUCTION, ALERT_DATA, AI_DECISIONS, ENERGY_TREND } from '../data/sampleData';

function AnimatedNumber({ value, fractionDigits = 0 }) {
  const spring = useSpring(value, { damping: 20, stiffness: 100, mass: 1 });
  useEffect(() => { spring.set(value); }, [spring, value]);
  const display = useTransform(spring, c => c.toFixed(fractionDigits));
  return <motion.span>{display}</motion.span>;
}

function Spark({ data, color }) {
  return (
    <div style={{ width: 90, height: 36, flexShrink: 0 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 2, right: 2, left: 2, bottom: 2 }}>
          <defs>
            <linearGradient id={`sg${color.replace(/[^a-z0-9]/gi,'')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor={color} stopOpacity={0.35} />
              <stop offset="100%" stopColor={color} stopOpacity={0}    />
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey="v" stroke={color} strokeWidth={1.8}
            fill={`url(#sg${color.replace(/[^a-z0-9]/gi,'')})`} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

const energySpark = ENERGY_TREND.slice(0, 12).map(d => ({ v: d.total }));
const gasSpark = ENERGY_TREND.slice(0, 12).map(d => ({ v: d.gasTotal }));
const mkSpark = (n, base, range) =>
  Array.from({ length: n }, () => ({ v: base + (Math.random() - 0.5) * range }));

export default function Dashboard() {
  const { data: reactors, isLoading } = useQuery({ queryKey: ['reactors'], queryFn: fetchReactors });
  const { data: gasOverview } = useQuery({ queryKey: ['gasOverview'], queryFn: fetchGasOverview });
  const [telemetry,    setTelemetry]    = useState({});
  const [socketStatus, setSocketStatus] = useState('CONNECTING');

  useEffect(() => {
    socket.on('connect',    () => setSocketStatus('LIVE'));
    socket.on('disconnect', () => setSocketStatus('OFFLINE'));
    socket.on('telemetry',  data => {
      const map = {};
      data.forEach(t => (map[t.reactorId] = t));
      setTelemetry(map);
    });
    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('telemetry');
    };
  }, []);

  if (isLoading) return (
    <div className="dash-bg" style={{ minHeight: '100%' }}>
      <div className="dash-content" style={{ padding: 40, color: 'var(--cvd-muted)', fontSize: 13 }}>Loading…</div>
    </div>
  );

  const onlineReactors  = reactors?.filter(r => r.status === 'RUNNING') || [];
  const activeAnomalies = reactors?.filter(r => r.status === 'WARNING' || r.status === 'CRITICAL') || [];
  const totalEnergy     = Object.values(telemetry).reduce((a, c) => a + (c.energyConsumption || 0), 0);
  const totalGrowth     = Object.values(telemetry).reduce((a, c) => a + (c.growthRate || 0), 0);
  
  // Total gas consumption across all reactors (Requirement 2)
  const totalLiveGas    = Object.values(telemetry).reduce((a, c) => a + (c.gasConsumptionTotal || (c.methaneFlow || 0) + (c.hydrogenFlow || 0)), 0);
  const totalGasVal     = totalLiveGas > 0 ? totalLiveGas : (gasOverview?.totalGasSccm || 2214.8);

  const activeAlerts    = ALERT_DATA.filter(a => a.status === 'ACTIVE');
  const criticalCount   = activeAlerts.filter(a => a.severity === 'CRITICAL').length;
  const topAction       = AI_DECISIONS[0];

  const growthSpark = mkSpark(12, totalGrowth || 3, 1.5);
  const anomSpark   = mkSpark(12, activeAnomalies.length || 1, 1);

  return (
    <div className="dash-bg" style={{ flex: 1, minHeight: '100%' }}>
      <div className="dash-content" style={{ maxWidth: 1640, margin: '0 auto', padding: '16px 16px 32px' }}>

        {/* ── Page header ── */}
        <div className="glass-page-header" style={{ marginBottom: 20, paddingBottom: 16 }}>
          <div>
            <p className="eyebrow" style={{ color: 'var(--cvd-gold)' }}>Operations overview</p>
            <h2 style={{ fontSize: 26, fontWeight: 400, letterSpacing: '-0.03em', color: 'var(--cvd-charcoal)', marginTop: 6, lineHeight: 1.1 }}>
              Dashboard
            </h2>
            <p style={{ fontSize: 12.5, color: 'var(--cvd-muted)', marginTop: 5 }}>
              Live fleet telemetry, Gas Intelligence monitoring, and process-control conditions.
            </p>
          </div>
          <div className={`status ${socketStatus === 'LIVE' ? 'status-running' : 'status-warning'}`}>
            <span className={`status-dot ${socketStatus === 'LIVE' ? 'bg-status-green' : 'bg-status-amber'}`} />
            {socketStatus}
          </div>
        </div>

        {/* ── KPI strip (Includes Total Gas Consumption) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-5">
          {[
            {
              label: 'Reactors Online', icon: Server, color: 'var(--cvd-charcoal)',
              value: <><AnimatedNumber value={onlineReactors.length} /><span style={{ fontSize: 14, fontWeight: 600, color: 'var(--cvd-muted)' }}> / {reactors?.length}</span></>,
              sub: 'Fleet utilisation', spark: mkSpark(12, onlineReactors.length || 4, 1),
            },
            {
              label: 'Total Gas Flow', icon: Wind, color: 'var(--cvd-gold)',
              value: <><AnimatedNumber value={totalGasVal} fractionDigits={1} /><span style={{ fontSize: 13, fontWeight: 600, color: 'var(--cvd-muted)', marginLeft: 3 }}>sccm</span></>,
              sub: 'All active reactors', spark: gasSpark,
            },
            {
              label: 'Energy Draw', icon: Zap, color: 'var(--cvd-gold)',
              value: <><AnimatedNumber value={totalEnergy || 52.4} fractionDigits={1} /><span style={{ fontSize: 14, fontWeight: 600, color: 'var(--cvd-muted)', marginLeft: 4 }}>kW</span></>,
              sub: 'Aggregate RF draw', spark: energySpark,
            },
            {
              label: 'Growth Rate', icon: Activity, color: 'var(--status-green)',
              value: <><AnimatedNumber value={totalGrowth || 17.5} fractionDigits={2} /><span style={{ fontSize: 14, fontWeight: 600, color: 'var(--cvd-muted)', marginLeft: 4 }}>µm/h</span></>,
              sub: 'Combined fleet output', spark: growthSpark,
            },
            {
              label: 'Active Anomalies', icon: AlertCircle,
              color: activeAnomalies.length > 0 ? 'var(--status-red)' : 'var(--status-green)',
              value: <AnimatedNumber value={activeAnomalies.length} />,
              sub: criticalCount > 0 ? `${criticalCount} critical` : 'No issues detected',
              subColor: criticalCount > 0 ? 'var(--status-red)' : 'var(--status-green)',
              spark: anomSpark,
            },
          ].map(k => (
            <motion.div key={k.label} className="glass-metric"
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', damping: 15, stiffness: 300 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ fontSize: 9.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--cvd-muted)' }}>
                  {k.label}
                </div>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <k.icon style={{ width: 14, height: 14, color: k.color }} strokeWidth={1.5} />
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 12 }}>
                <div>
                  <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1, color: 'var(--cvd-charcoal)', fontVariantNumeric: 'tabular-nums' }}>
                    {k.value}
                  </div>
                  <p style={{ marginTop: 6, fontSize: 11, fontWeight: 600, color: k.subColor || 'var(--cvd-muted)' }}>
                    {k.sub}
                  </p>
                </div>
                <Spark data={k.spark} color={k.color} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-8">

          {/* Fleet table — 2 cols on lg, 1 col on mobile */}
          <div className="glass-card lg:col-span-2" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="glass-panel-header">
              <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--cvd-charcoal)' }}>
                Reactor Fleet Telemetry & Gas Flow
              </span>
              <Link to="/reactors" style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--cvd-gold)', textDecoration: 'none', fontWeight: 500 }}>
                View all reactors <ArrowUpRight style={{ width: 11, height: 11 }} />
              </Link>
            </div>
            <div className="table-responsive">
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }} className="whitespace-nowrap">
                <thead>
                  <tr className="glass-thead">
                    {['Reactor','Status','Gas (sccm)','CH₄ MFC','H₂ Flow','Chamber P','RF Power','Health'].map((h, i) => (
                      <th key={h} style={{ padding: '9px 14px', fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--cvd-muted)', textAlign: i > 1 ? 'right' : 'left', whiteSpace: 'nowrap' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <motion.tbody layout>
                  <AnimatePresence>
                    {reactors?.map(reactor => {
                      const live   = telemetry[reactor.id] || {};
                      const sample = REACTOR_PRODUCTION.find(r => r.name === reactor.name);
                      const health = sample?.health ?? 80;
                      const isIdle = reactor.status === 'IDLE' || reactor.status === 'MAINTENANCE';
                      const ch4Val = live.methaneFlow !== undefined ? live.methaneFlow : (isIdle ? 0 : 15.0);
                      const h2Val  = live.hydrogenFlow !== undefined ? live.hydrogenFlow : (isIdle ? 0 : 300.0);
                      const gasTot = (ch4Val + h2Val).toFixed(1);

                      return (
                        <motion.tr key={reactor.id} layout
                          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }} transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                          style={{ borderBottom: '1px solid rgba(255,255,255,0.15)' }}
                          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                        >
                          <td style={{ padding: '11px 14px', fontWeight: 600, color: 'var(--cvd-charcoal)' }}>{reactor.name}</td>
                          <td style={{ padding: '11px 14px' }}>
                            <span className={`status ${
                              reactor.status === 'RUNNING'  ? 'status-running'  :
                              reactor.status === 'WARNING'  ? 'status-warning'  :
                              reactor.status === 'CRITICAL' ? 'status-critical' : 'status-idle'
                            }`}>
                              <span className={`status-dot ${
                                reactor.status === 'RUNNING'  ? 'bg-status-green' :
                                reactor.status === 'WARNING'  ? 'bg-status-amber' :
                                reactor.status === 'CRITICAL' ? 'bg-status-red'   : ''
                              }`} />
                              {reactor.status}
                            </span>
                          </td>
                          <td style={{ padding: '11px 14px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600, color: 'var(--cvd-charcoal)' }}>
                            {gasTot}
                          </td>
                          <td style={{ padding: '11px 14px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: Math.abs(live.mfcDeviationPct || 0) >= 5 ? 'var(--status-red)' : 'var(--cvd-charcoal)' }}>
                            {live.mfcCh4Reading ? live.mfcCh4Reading.toFixed(2) : (isIdle ? '0.00' : '15.00')}
                          </td>
                          <td style={{ padding: '11px 14px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--cvd-charcoal)' }}>
                            {live.hydrogenFlow ? live.hydrogenFlow.toFixed(1) : (isIdle ? '0.0' : '300.0')}
                          </td>
                          <td style={{ padding: '11px 14px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--cvd-charcoal)' }}>
                            <AnimatedNumber value={live.pressure || (isIdle ? 0 : 18.0)} fractionDigits={1} />
                          </td>
                          <td style={{ padding: '11px 14px', textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--cvd-charcoal)' }}>
                            <AnimatedNumber value={live.rfPower || (isIdle ? 0 : 30.0)} fractionDigits={1} />
                          </td>
                          <td style={{ padding: '11px 14px', textAlign: 'right' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 7 }}>
                              <div style={{ width: 40, height: 3, background: 'rgba(0,0,0,0.12)', borderRadius: 2 }}>
                                <div style={{ width: `${health}%`, height: '100%', borderRadius: 2, background: health > 80 ? 'var(--status-green)' : health > 60 ? 'var(--cvd-gold)' : 'var(--status-red)', transition: 'width 0.4s' }} />
                              </div>
                              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 700, minWidth: 26, textAlign: 'right', color: health > 80 ? 'var(--status-green)' : health > 60 ? 'var(--cvd-gold)' : 'var(--status-red)' }}>{health}%</span>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </motion.tbody>
              </table>
            </div>
          </div>

          {/* Right column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* AI Priority Card */}
            <div className="glass-card" style={{ padding: '18px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--cvd-charcoal)' }}>AI Action Item</span>
                <Link to="/ai-decision-center" style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: 'var(--cvd-gold)', textDecoration: 'none', fontWeight: 500 }}>
                  {AI_DECISIONS.length} actions <ArrowUpRight style={{ width: 11, height: 11 }} />
                </Link>
              </div>
              <div style={{ padding: '14px', borderRadius: 10, background: 'rgba(255,255,255,0.3)', border: '1px solid rgba(255,255,255,0.45)' }}>
                <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--cvd-gold)', marginBottom: 6 }}>
                  P1 · {topAction.category} · {topAction.urgency}
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--cvd-charcoal)', marginBottom: 6, lineHeight: 1.35, letterSpacing: '-0.015em' }}>
                  {topAction.title}
                </div>
                <p style={{ fontSize: 11.5, color: 'var(--cvd-muted)', lineHeight: 1.5, margin: '0 0 10px' }}>
                  {topAction.description}
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 8, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                  <span style={{ fontSize: 11, color: 'var(--status-green)', fontWeight: 600 }}>{topAction.expectedImpact?.gas || topAction.expectedImpact?.cost}</span>
                  <span style={{ fontSize: 11, color: 'var(--cvd-muted)' }}>·</span>
                  <span style={{ fontSize: 11, color: 'var(--cvd-charcoal)', fontWeight: 500 }}>{topAction.expectedImpact?.quality}</span>
                </div>
              </div>
            </div>

            {/* Gas Intelligence Quick Summary */}
            <div className="glass-card" style={{ padding: '18px 20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--cvd-charcoal)' }}>Gas Delivery Status</span>
                <span style={{ fontSize: 10, color: 'var(--status-green)', fontWeight: 600 }}>7 Active Channels</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--cvd-border)' }}>
                  <span style={{ fontSize: 12, color: 'var(--cvd-muted)' }}>CH₄ Manifold Supply</span>
                  <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--cvd-charcoal)' }}>108.5 sccm (2.4 bar)</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--cvd-border)' }}>
                  <span style={{ fontSize: 12, color: 'var(--cvd-muted)' }}>H₂ Carrier Supply</span>
                  <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--cvd-charcoal)' }}>2,106 sccm (3.8 bar)</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid var(--cvd-border)' }}>
                  <span style={{ fontSize: 12, color: 'var(--cvd-muted)' }}>Hourly Gas Expenditure</span>
                  <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--cvd-gold)' }}>₹1,809 / hr</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
                  <span style={{ fontSize: 12, color: 'var(--cvd-muted)' }}>MFC Calibration Status</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--status-amber)' }}>1 Unit Drifting (CVD03)</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
