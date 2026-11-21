import { useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { fetchReactors, fetchReactor, socket } from '../services/api';
import { ChevronRight, ArrowLeft } from 'lucide-react';

function DetailRow({ label, value, isWarning, isCritical }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--cvd-border)' }}>
      <span style={{ fontSize: 12, color: 'var(--cvd-muted)', letterSpacing: '-0.01em' }}>{label}</span>
      <span style={{
        fontSize: 13,
        fontFamily: 'var(--font-mono)',
        fontWeight: 500,
        color: isCritical ? 'var(--status-red)' : isWarning ? 'var(--status-amber)' : 'var(--cvd-charcoal)'
      }}>
        {value}
      </span>
    </div>
  );
}

function DetailPanel({ title, children, style = {}, className = "" }) {
  return (
    <div className={`panel ${className}`} style={{ padding: '20px 22px', ...style }}>
      <h3 className="section-heading">{title}</h3>
      <div>{children}</div>
    </div>
  );
}

export default function Reactors() {
  const { data: reactors, isLoading } = useQuery({ queryKey: ['reactors'], queryFn: fetchReactors });
  const [selectedId, setSelectedId] = useState(null);
  const [showMobileDetail, setShowMobileDetail] = useState(false);
  const [telemetry, setTelemetry] = useState({});

  useEffect(() => {
    const handle = (data) => {
      const map = {};
      data.forEach(t => (map[t.reactorId] = t));
      setTelemetry(map);
    };
    socket.on('telemetry', handle);
    return () => socket.off('telemetry', handle);
  }, []);

  const activeId = selectedId ?? reactors?.[0]?.id;
  const { data: activeReactor } = useQuery({
    queryKey: ['reactor', activeId],
    queryFn: () => fetchReactor(activeId),
    enabled: !!activeId,
  });

  const handleSelect = (id) => {
    setSelectedId(id);
    setShowMobileDetail(true);
  };

  const handleBack = () => {
    setShowMobileDetail(false);
  };

  if (isLoading) {
    return <div className="p-10" style={{ color: 'var(--cvd-muted)', fontSize: 13 }}>Loading reactors…</div>;
  }

  const live = telemetry[activeId] || {};
  const isIdle = activeReactor?.status === 'IDLE' || activeReactor?.status === 'MAINTENANCE';

  // Live and reactor-specific Gas parameters
  const ch4Flow = live.methaneFlow !== undefined
    ? live.methaneFlow
    : (isIdle ? 0 : activeId?.includes('03') ? 17.6 : activeId?.includes('06') ? 10.8 : 15.0);

  const h2Flow = live.hydrogenFlow !== undefined
    ? live.hydrogenFlow
    : (isIdle ? 0 : 300.0);

  const mfcCh4Val = live.mfcCh4Reading !== undefined
    ? live.mfcCh4Reading
    : (isIdle ? 0 : activeId?.includes('03') ? 17.8 : ch4Flow);

  const mfcH2Val = live.mfcH2Reading !== undefined
    ? live.mfcH2Reading
    : (isIdle ? 0 : h2Flow);

  const linePressure = live.linePressureCh4 !== undefined
    ? live.linePressureCh4
    : (isIdle ? 0.0 : activeId?.includes('06') ? 1.62 : 2.40);

  const totalGas = (ch4Flow + h2Flow).toFixed(1);

  const mfcDeviation = live.mfcDeviationPct !== undefined
    ? live.mfcDeviationPct
    : (isIdle ? 0.0 : activeId?.includes('03') ? 7.8 : activeId?.includes('06') ? -14.5 : 0.4);

  const valveStatus = live.valveStateCh4 !== undefined
    ? live.valveStateCh4
    : (isIdle ? 'Closed' : activeId?.includes('06') ? 'Throttled' : 'Open');

  const isMfcDevWarning = Math.abs(mfcDeviation) >= 5.0 && !isIdle;
  const isLinePressureCritical = linePressure < 2.0 && !isIdle;
  const isValveWarning = valveStatus === 'Throttled' || (valveStatus === 'Closed' && activeReactor?.status === 'RUNNING');

  return (
    <div style={{ minHeight: '100%', background: 'var(--cvd-paper)' }} className="flex flex-col md:flex-row flex-1">

      {/* ── Fleet list (Inventory) ── */}
      <div
        style={{
          borderRight: '1px solid var(--cvd-border)',
          background: 'var(--cvd-bg)',
          overflowY: 'auto',
        }}
        className={`${showMobileDetail ? 'hidden' : 'flex'} flex-col w-full md:flex md:w-[280px] md:shrink-0 md:h-auto flex-1`}
      >
        <div
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 10,
            background: 'var(--cvd-bg)',
            borderBottom: '1px solid var(--cvd-border)',
            padding: '20px',
          }}
        >
          <p className="eyebrow">Reactor inventory</p>
          <h2 style={{ marginTop: 8, fontSize: 18, fontWeight: 500, letterSpacing: '-0.025em', color: 'var(--cvd-charcoal)' }}>
            Fleet
          </h2>
        </div>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }} className="flex-1">
          {reactors?.map(reactor => {
            const isActive = activeId === reactor.id;
            return (
              <li
                key={reactor.id}
                onClick={() => handleSelect(reactor.id)}
                style={{
                  cursor: 'pointer',
                  borderLeft: `2px solid ${isActive ? 'var(--cvd-gold)' : 'transparent'}`,
                  background: isActive ? 'var(--cvd-ivory)' : 'transparent',
                  borderBottom: '1px solid var(--cvd-border)',
                  padding: '14px 20px',
                  transition: 'background 0.12s ease',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <span style={{ fontWeight: 500, fontSize: 13, color: 'var(--cvd-charcoal)' }}>{reactor.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className={`status ${
                      reactor.status === 'RUNNING'  ? 'status-running'  :
                      reactor.status === 'WARNING'  ? 'status-warning'  :
                      reactor.status === 'CRITICAL' ? 'status-critical' :
                      'status-idle'
                    }`}>
                      {reactor.status}
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 md:hidden" style={{ color: 'var(--cvd-muted)', opacity: 0.7 }} />
                  </div>
                </div>
                <div style={{ fontSize: 11, color: 'var(--cvd-muted)' }}>Recipe: {reactor.recipe}</div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* ── Detail pane ── */}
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
              <span>Back to fleet</span>
            </button>
          </div>

          {activeReactor ? (
            <>
              <header style={{ marginBottom: 24 }} className="sm:mb-8">
                <p className="eyebrow">Reactor detail</p>
                <h1 className="page-title" style={{ marginTop: 8 }}>{activeReactor.name}</h1>
                <p className="page-description" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {activeReactor.status} · {activeReactor.model}
                </p>
              </header>

              {/* Top 4 Cards (Process, Production, Energy, Health) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <DetailPanel title="Process">
                  <DetailRow label="Temperature" value={live.temperature ? `${live.temperature.toFixed(1)} °C` : '—'} />
                  <DetailRow label="Pressure"    value={live.pressure    ? `${live.pressure.toFixed(1)} Torr` : '—'} />
                  <DetailRow label="RF Power"    value={live.rfPower     ? `${live.rfPower.toFixed(1)} kW`   : '—'} />
                </DetailPanel>

                <DetailPanel title="Production">
                  <DetailRow label="Growth Rate"    value={live.growthRate ? `${live.growthRate.toFixed(2)} µm/h` : '—'} />
                  <DetailRow label="Recipe Target"  value={activeReactor.config?.targetProd ? `${activeReactor.config.targetProd.toFixed(2)} µm/h` : '—'} />
                </DetailPanel>

                <DetailPanel title="Energy">
                  <DetailRow label="Current Power"  value={live.rfPower            ? `${live.rfPower.toFixed(1)} kW`           : '—'} />
                  <DetailRow label="Consumption"    value={live.energyConsumption  ? `${live.energyConsumption.toFixed(2)} kWh` : '—'} />
                </DetailPanel>

                <DetailPanel title="Health">
                  <DetailRow label="Active Anomalies"  value={activeReactor.anomalies?.length || 0} />
                  <DetailRow label="Last Maintenance"  value={new Date(activeReactor.lastMaintenance).toLocaleDateString()} />
                </DetailPanel>
              </div>

              {/* GAS & FLOW Card spanning available width beneath the 4 cards */}
              <div className="mt-4">
                <DetailPanel title="Gas & Flow">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                    <div>
                      <DetailRow
                        label="CH₄ Flow (Methane)"
                        value={typeof ch4Flow === 'number' ? `${ch4Flow.toFixed(1)} sccm` : `${ch4Flow} sccm`}
                        isWarning={ch4Flow > 17.0 && !isIdle}
                      />
                      <DetailRow
                        label="H₂ Flow (Hydrogen)"
                        value={typeof h2Flow === 'number' ? `${h2Flow.toFixed(1)} sccm` : `${h2Flow} sccm`}
                      />
                      <DetailRow
                        label="CH₄ MFC Feedback Reading"
                        value={typeof mfcCh4Val === 'number' ? `${mfcCh4Val.toFixed(1)} sccm` : `${mfcCh4Val} sccm`}
                        isWarning={isMfcDevWarning}
                      />
                      <DetailRow
                        label="H₂ MFC Feedback Reading"
                        value={typeof mfcH2Val === 'number' ? `${mfcH2Val.toFixed(1)} sccm` : `${mfcH2Val} sccm`}
                      />
                    </div>
                    <div>
                      <DetailRow
                        label="Gas Line Pressure"
                        value={typeof linePressure === 'number' ? `${linePressure.toFixed(2)} bar` : `${linePressure} bar`}
                        isCritical={isLinePressureCritical}
                      />
                      <DetailRow
                        label="Total Gas Consumption"
                        value={`${totalGas} sccm`}
                      />
                      <DetailRow
                        label="MFC Deviation"
                        value={`${mfcDeviation > 0 ? '+' : ''}${typeof mfcDeviation === 'number' ? mfcDeviation.toFixed(1) : mfcDeviation}% Error`}
                        isWarning={isMfcDevWarning}
                      />
                      <DetailRow
                        label="Gas Valve Status"
                        value={valveStatus}
                        isWarning={isValveWarning}
                      />
                    </div>
                  </div>
                </DetailPanel>
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--cvd-muted)', fontSize: 13, padding: 32 }}>
              Select a reactor from the fleet list
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
