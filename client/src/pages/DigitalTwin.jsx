import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchReactors, socket } from '../services/api';
import { ArrowLeft, ChevronRight, Wind, Layers, ArrowRight, Gauge, CheckCircle2, AlertTriangle } from 'lucide-react';
import { REACTOR_PRODUCTION } from '../data/sampleData';

function GaugeRing({ value, max, color, label, unit }) {
  const numericVal = parseFloat(value) || 0;
  const pct = Math.min(numericVal / max, 1);
  const r = 28, c = 2 * Math.PI * r;
  const dash = pct * c;
  const displayVal = typeof value === 'number' ? value.toFixed(1) : value;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
      <div style={{ position: 'relative', width: 72, height: 72 }}>
        <svg width="72" height="72" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="36" cy="36" r={r} fill="none" stroke="var(--cvd-border)" strokeWidth="4.5" />
          <circle cx="36" cy="36" r={r} fill="none" stroke={color} strokeWidth="4.5"
            strokeDasharray={`${dash} ${c - dash}`} strokeLinecap="round"
            style={{ transition: 'stroke-dasharray 0.6s ease' }} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 4px', textAlign: 'center' }}>
          <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--cvd-charcoal)', fontFamily: 'var(--font-mono)', letterSpacing: '-0.02em', lineHeight: 1 }}>{displayVal}</span>
          <span style={{ fontSize: 8, color: 'var(--cvd-muted)', fontWeight: 500, marginTop: 2 }}>{unit}</span>
        </div>
      </div>
      <span style={{ fontSize: 9.5, color: 'var(--cvd-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>{label}</span>
    </div>
  );
}

function HealthBar({ label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 0', borderBottom: '1px solid var(--cvd-border)' }}>
      <span style={{ flex: 1, fontSize: 12, color: 'var(--cvd-charcoal)' }}>{label}</span>
      <div style={{ width: 80, height: 5, background: 'var(--cvd-border)', borderRadius: 3 }}>
        <div style={{ width: `${value}%`, height: '100%', borderRadius: 3, background: value > 85 ? 'var(--status-green)' : value > 65 ? 'var(--cvd-gold)' : 'var(--status-amber)', transition: 'width 0.5s' }} />
      </div>
      <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', minWidth: 32, textAlign: 'right', color: 'var(--cvd-charcoal)', fontWeight: 600 }}>{value}%</span>
    </div>
  );
}

export default function DigitalTwin() {
  const { data: reactors } = useQuery({ queryKey: ['reactors'], queryFn: fetchReactors });
  const [telemetry, setTelemetry] = useState({});
  const [selectedId, setSelectedId] = useState(null);
  const [showMobileDetail, setShowMobileDetail] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    socket.on('telemetry', data => {
      const map = {}; data.forEach(t => (map[t.reactorId] = t)); setTelemetry(map);
    });
    const interval = setInterval(() => setTick(t => t + 1), 2000);
    return () => { socket.off('telemetry'); clearInterval(interval); };
  }, []);

  const activeId = selectedId ?? reactors?.[0]?.id;
  const reactor  = reactors?.find(r => r.id === activeId);
  const live     = telemetry[activeId] || {};
  const sample   = REACTOR_PRODUCTION.find(r => r.name === reactor?.name || r.id === reactor?.name || (reactor?.name && reactor.name.includes(r.id)));
  const health   = sample?.health ?? 80;

  const isIdle = reactor?.status === 'IDLE' || reactor?.status === 'MAINTENANCE';
  const temp       = live.temperature !== undefined ? Number(live.temperature).toFixed(1) : (isIdle ? '24.5' : (820 + Math.sin(tick / 5) * 12).toFixed(1));
  const pressure   = live.pressure !== undefined ? Number(live.pressure).toFixed(1) : (isIdle ? '0.1' : (17.5 + Math.cos(tick / 4) * 0.8).toFixed(1));
  const rfPower    = live.rfPower !== undefined ? Number(live.rfPower).toFixed(1) : (isIdle ? '0.0' : (8.2 + Math.sin(tick / 6) * 1.1).toFixed(1));
  const ch4Flow    = live.methaneFlow !== undefined ? Number(live.methaneFlow).toFixed(1) : (isIdle ? '0.0' : '15.0');
  const h2Flow     = live.hydrogenFlow !== undefined ? Number(live.hydrogenFlow).toFixed(1) : (isIdle ? '0.0' : '300.0');
  const growthRate = live.growthRate !== undefined ? Number(live.growthRate).toFixed(2) : (isIdle ? '0.00' : '2.55');

  // Gas Pipeline & Flow Twin Data (Requirement 6)
  const lineP_ch4 = live.linePressureCh4 !== undefined ? live.linePressureCh4 : (isIdle ? 0 : 2.4);
  const lineP_h2  = live.linePressureH2 !== undefined ? live.linePressureH2 : (isIdle ? 0 : 3.8);
  const mfcCh4Val = live.mfcCh4Reading !== undefined ? live.mfcCh4Reading : ch4Flow;
  const mfcH2Val  = live.mfcH2Reading !== undefined ? live.mfcH2Reading : h2Flow;
  const mfcDev    = live.mfcDeviationPct !== undefined ? live.mfcDeviationPct : 0.0;
  const valveCh4  = live.valveStateCh4 || (isIdle ? 'CLOSED' : 'OPEN');
  const valveH2   = live.valveStateH2 || (isIdle ? 'CLOSED' : 'OPEN');
  const totalGas  = (Number(ch4Flow) + Number(h2Flow)).toFixed(1);

  const handleSelect = (id) => {
    setSelectedId(id);
    setShowMobileDetail(true);
  };

  const handleBack = () => {
    setShowMobileDetail(false);
  };

  return (
    <div style={{ minHeight: '100%', background: 'var(--cvd-paper)' }} className="flex flex-col md:flex-row flex-1">
      {/* Fleet list */}
      <div
        style={{ borderRight: '1px solid var(--cvd-border)', background: 'var(--cvd-bg)', overflowY: 'auto' }}
        className={`${showMobileDetail ? 'hidden' : 'flex'} flex-col w-full md:flex md:w-[280px] md:shrink-0 md:h-auto flex-1`}
      >
        <div style={{ position: 'sticky', top: 0, background: 'var(--cvd-bg)', borderBottom: '1px solid var(--cvd-border)', padding: '18px 18px 14px', zIndex: 10 }}>
          <p className="eyebrow">Digital Twin</p>
          <h2 style={{ marginTop: 6, fontSize: 16, fontWeight: 500, color: 'var(--cvd-charcoal)', letterSpacing: '-0.025em' }}>Select Reactor</h2>
        </div>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }} className="flex-1">
          {reactors?.map(r => {
            const isActive = r.id === activeId;
            return (
              <li key={r.id} onClick={() => handleSelect(r.id)} style={{
                cursor: 'pointer', borderLeft: `3px solid ${isActive ? 'var(--cvd-gold)' : 'transparent'}`,
                background: isActive ? 'var(--cvd-ivory)' : 'transparent',
                borderBottom: '1px solid var(--cvd-border)', padding: '12px 18px', transition: 'background 0.1s',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                  <span style={{ fontWeight: 600, fontSize: 12.5, color: 'var(--cvd-charcoal)' }}>{r.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className={`status ${r.status==='RUNNING'?'status-running':r.status==='WARNING'?'status-warning':r.status==='CRITICAL'?'status-critical':'status-idle'}`}>{r.status}</span>
                    <ChevronRight className="w-3.5 h-3.5 md:hidden" style={{ color: 'var(--cvd-muted)', opacity: 0.7 }} />
                  </div>
                </div>
                <div style={{ fontSize: 11, color: 'var(--cvd-muted)' }}>{r.model} {r.recipe ? `· ${r.recipe}` : ''}</div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Twin view */}
      <div
        style={{ overflowY: 'auto' }}
        className={`${showMobileDetail ? 'flex' : 'hidden'} flex-col flex-1 min-w-0 md:flex`}
      >
        <div className="page">
          {/* Mobile Back Button */}
          <div className="md:hidden mb-4">
            <button
              onClick={handleBack}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '7px 12px',
                fontSize: 12,
                fontWeight: 500,
                color: 'var(--cvd-charcoal)',
                background: 'rgba(255,255,255,0.5)',
                border: '1px solid var(--cvd-border)',
                borderRadius: 7,
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                cursor: 'pointer',
              }}
            >
              <ArrowLeft style={{ width: 14, height: 14, color: 'var(--cvd-gold)' }} />
              <span>Back to reactors</span>
            </button>
          </div>

          {reactor ? (
            <>
              <header style={{ marginBottom: 20 }} className="sm:mb-6">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <p className="eyebrow">Virtual CVD Twin & Gas Flow Dynamics</p>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 10, color: 'var(--status-green)', fontWeight: 600 }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--status-green)', animation: 'ping 1.5s infinite' }} />
                    LIVE STREAM
                  </span>
                </div>
                <h1 className="page-title" style={{ marginTop: 4 }}>{reactor.name}</h1>
                <p className="page-description">{reactor.model} · Recipe: {reactor.recipe} · Active sync</p>
              </header>

              {/* Live Gauges Strip */}
              <div className="panel" style={{ padding: '18px 16px', marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 14 }}>
                  <GaugeRing value={temp}       max={1200} color="var(--status-red)"   label="Temperature"  unit="°C" />
                  <GaugeRing value={pressure}   max={50}   color="var(--cvd-gold)"     label="Pressure"     unit="Torr" />
                  <GaugeRing value={rfPower}    max={50}   color="var(--status-amber)" label="RF Power"     unit="kW" />
                  <GaugeRing value={ch4Flow}    max={50}   color="var(--status-green)" label="CH₄ Flow"     unit="sccm" />
                  <GaugeRing value={h2Flow}     max={500}  color="var(--cvd-charcoal)" label="H₂ Flow"      unit="sccm" />
                  <GaugeRing value={growthRate} max={5}    color="var(--cvd-gold)"     label="Growth Rate"  unit="µm/h" />
                </div>
              </div>

              {/* Requirement 6: Visualise gas pipelines, distribution, and flow through reactor components */}
              <div className="panel" style={{ padding: '20px 22px', marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <div>
                    <h3 className="section-heading" style={{ marginBottom: 2 }}>Gas Pipeline & Delivery Schematic</h3>
                    <p style={{ fontSize: 11.5, color: 'var(--cvd-muted)', margin: 0 }}>
                      Real-time manifold delivery, dual-MFC modulation, plasma ignition, and vacuum evacuation
                    </p>
                  </div>
                  <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--cvd-charcoal)' }}>
                    Total Feed: {totalGas} sccm
                  </span>
                </div>

                {/* Interactive Schematic Diagram */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}>
                  {/* Pipeline Stage 1: Cylinders & Manifold */}
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div style={{ padding: '14px', borderRadius: 8, background: 'transparent', border: '1px solid var(--cvd-border)' }}>
                      <div style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--cvd-muted)', marginBottom: 6 }}>
                        Stage 1: Gas Supply
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--cvd-charcoal)' }}>
                        CH₄ (99.999%) / H₂ (6N)
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--cvd-muted)', marginTop: 4 }}>
                        Primary Manifold Bank A
                      </div>
                    </div>

                    <div style={{ padding: '14px', borderRadius: 8, background: 'transparent', border: '1px solid var(--cvd-border)' }}>
                      <div style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--cvd-muted)', marginBottom: 6 }}>
                        Stage 2: Pressure Regulators
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                        <span>CH₄ Line:</span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: lineP_ch4 < 2.0 && !isIdle ? 'var(--status-red)' : 'var(--status-green)' }}>
                          {lineP_ch4} bar
                        </span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginTop: 4 }}>
                        <span>H₂ Line:</span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--status-green)' }}>
                          {lineP_h2} bar
                        </span>
                      </div>
                    </div>

                    <div style={{ padding: '14px', borderRadius: 8, background: 'transparent', border: '1px solid var(--cvd-border)' }}>
                      <div style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--cvd-muted)', marginBottom: 6 }}>
                        Stage 3: MFC Modulation
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                        <span>MFC-1 (CH₄):</span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--cvd-charcoal)' }}>{mfcCh4Val} sccm</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginTop: 4 }}>
                        <span>MFC-2 (H₂):</span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--cvd-charcoal)' }}>{mfcH2Val} sccm</span>
                      </div>
                      <div style={{ fontSize: 10.5, color: Math.abs(mfcDev) >= 5 ? 'var(--status-red)' : 'var(--cvd-muted)', marginTop: 4 }}>
                        MFC Drift: {mfcDev > 0 ? '+' : ''}{mfcDev}%
                      </div>
                    </div>

                    <div style={{ padding: '14px', borderRadius: 8, background: 'transparent', border: '1px solid var(--cvd-border)' }}>
                      <div style={{ fontSize: 9.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--cvd-muted)', marginBottom: 6 }}>
                        Stage 4: Chamber Plasma
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--cvd-charcoal)' }}>
                        Microwave Ball (2.45 GHz)
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--status-green)', marginTop: 4 }}>
                        {isIdle ? 'OFFLINE' : 'HOMOGENEOUS CLOUD'}
                      </div>
                    </div>
                  </div>

                  {/* Flow Status Strip */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    borderRadius: 8,
                    background: 'transparent',
                    border: '1px solid var(--cvd-border)',
                    fontSize: 12,
                    flexWrap: 'wrap',
                    gap: 8,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: isIdle ? 'var(--cvd-muted)' : valveCh4 === 'THROTTLED' ? 'var(--status-amber)' : 'var(--status-green)' }} />
                      <span style={{ fontWeight: 600, color: 'var(--cvd-charcoal)' }}>CH₄ Valve: {valveCh4}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: isIdle ? 'var(--cvd-muted)' : 'var(--status-green)' }} />
                      <span style={{ fontWeight: 600, color: 'var(--cvd-charcoal)' }}>H₂ Valve: {valveH2}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ color: 'var(--cvd-muted)' }}>Chamber Exfiltration Rate:</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--cvd-charcoal)' }}>{totalGas} sccm</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Lower 2 Panels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Chamber status */}
                <div className="panel" style={{ padding: '20px 22px' }}>
                  <h3 className="section-heading">Chamber Subsystems Status</h3>
                  {[
                    { label: 'Plasma Condition', value: reactor.status === 'RUNNING' ? 'STABLE' : 'DEGRADED', ok: reactor.status === 'RUNNING' },
                    { label: 'Vacuum Integrity', value: reactor.status !== 'CRITICAL' ? 'NOMINAL' : 'WARNING', ok: reactor.status !== 'CRITICAL' },
                    { label: 'Gas Delivery Line', value: activeId.includes('06') ? 'PRESSURE LOSS' : activeId.includes('03') ? 'MFC DRIFT' : 'CALIBRATED', ok: !activeId.includes('06') && !activeId.includes('03') },
                    { label: 'Substrate Stage', value: 'ROTATING (3.5 RPM)', ok: true },
                    { label: 'Cooling Loop', value: reactor.status === 'CRITICAL' ? 'CHECK' : 'NOMINAL', ok: reactor.status !== 'CRITICAL' },
                  ].map(s => (
                    <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid var(--cvd-border)' }}>
                      <span style={{ fontSize: 12, color: 'var(--cvd-muted)' }}>{s.label}</span>
                      <span style={{ fontSize: 11, fontWeight: 600, color: s.ok ? 'var(--status-green)' : 'var(--status-amber)' }}>{s.value}</span>
                    </div>
                  ))}
                </div>

                {/* Health score */}
                <div className="panel" style={{ padding: '20px 22px' }}>
                  <h3 className="section-heading">Component & Delivery Health</h3>
                  <div style={{ marginBottom: 14 }}>
                    <div style={{ fontSize: 11, color: 'var(--cvd-muted)', marginBottom: 4 }}>Subsystem Health Score</div>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
                      <span style={{ fontSize: 30, fontWeight: 700, color: health > 80 ? 'var(--status-green)' : health > 60 ? 'var(--cvd-gold)' : 'var(--status-red)', letterSpacing: '-0.04em' }}>{health}</span>
                      <span style={{ fontSize: 13, color: 'var(--cvd-muted)' }}>/ 100</span>
                    </div>
                  </div>
                  <HealthBar label="CH₄ Mass Flow Controller (MFC-1)" value={activeId.includes('03') ? 58 : Math.min(99, health + 2)} />
                  <HealthBar label="H₂ Mass Flow Controller (MFC-2)"  value={Math.min(99, health + 5)} />
                  <HealthBar label="Pneumatic Isolation Valves & Regulators" value={activeId.includes('06') ? 38 : Math.min(99, health + 3)} />
                  <HealthBar label="Plasma Generator & MW Source"     value={Math.max(20, health - 4)} />
                  <HealthBar label="Vacuum Turbomolecular Pump"       value={Math.min(99, health + 1)} />
                </div>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh', color: 'var(--cvd-muted)', fontSize: 13 }}>
              Select a reactor to view its digital twin
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
