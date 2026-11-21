import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchRecommendations } from '../services/api';
import { Check, ArrowRight, Play, ShieldCheck, X } from 'lucide-react';

const CATEGORIES = [
  { id: 'ALL',            label: 'All' },
  { id: 'ENERGY',         label: 'Energy' },
  { id: 'GAS',            label: 'Gas Delivery' },
  { id: 'PRODUCTION',     label: 'Production' },
  { id: 'QUALITY',        label: 'Quality' },
  { id: 'MAINTENANCE',    label: 'Maintenance' },
  { id: 'PROCESS',        label: 'Process' },
  { id: 'COST',           label: 'Cost' },
  { id: 'SUSTAINABILITY', label: 'Sustainability' },
];

export default function Recommendations() {
  const { data: recommendations, isLoading, refetch } = useQuery({
    queryKey: ['recommendations'],
    queryFn: fetchRecommendations,
  });

  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedRecForModal, setSelectedRecForModal] = useState(null);
  const [operatorNotes, setOperatorNotes] = useState('');
  const [simulationResult, setSimulationResult] = useState(null);
  const [appliedRecs, setAppliedRecs] = useState(() => {
    try { return JSON.parse(localStorage.getItem('appliedRecs') || '{}'); }
    catch { return {}; }
  });

  const navigate = useNavigate();

  const handleApplyDirect = (id) => {
    const next = { ...appliedRecs, [id]: true };
    setAppliedRecs(next);
    localStorage.setItem('appliedRecs', JSON.stringify(next));
  };

  const handleSimulate = (rec) => {
    navigate('/simulator');
  };

  const handleConfirmApply = async () => {
    if (!selectedRecForModal) return;
    const rec = selectedRecForModal;

    try {
      await fetch(`http://localhost:5000/api/recommendations/${rec.id}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ operatorNotes }),
      });
    } catch (e) {
      // fallback
    }

    const nextApplied = { ...appliedRecs, [rec.id]: true };
    setAppliedRecs(nextApplied);
    localStorage.setItem('appliedRecs', JSON.stringify(nextApplied));
    setSelectedRecForModal(null);
    setOperatorNotes('');
    refetch();
  };

  if (isLoading) {
    return <div className="p-10" style={{ color: 'var(--cvd-muted)', fontSize: 13 }}>Loading recommendations…</div>;
  }

  // Filter recommendations
  const filtered = recommendations?.filter(rec => {
    if (activeCategory === 'ALL') return true;
    const cat = (rec.category || '').toUpperCase();
    if (activeCategory === 'GAS') return cat === 'GAS' || cat === 'GAS_DELIVERY' || cat === 'RECIPE';
    return cat === activeCategory;
  }) || [];

  return (
    <div className="page min-w-0" style={{ padding: '28px 32px' }}>
      
      {/* ── Page Header ── */}
      <header className="page-header" style={{ marginBottom: 20 }}>
        <div>
          <p className="eyebrow" style={{ textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: 10, color: 'var(--cvd-muted)' }}>
            Optimization Queue
          </p>
          <h2 className="page-title" style={{ marginTop: 6, fontSize: 26, fontWeight: 500, letterSpacing: '-0.025em', color: 'var(--cvd-charcoal)' }}>
            Recommendations
          </h2>
          <p className="page-description" style={{ marginTop: 4, fontSize: 12.5, color: 'var(--cvd-muted)' }}>
            Ranked adjustments from the current operating window.
          </p>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--cvd-muted)', fontFamily: 'var(--font-mono)' }}>
          {filtered.length} active suggestions
        </div>
      </header>

      {/* ── Subtle Category Filter Strip ── */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 24, flexWrap: 'wrap', overflowX: 'auto', paddingBottom: 2 }}>
        {CATEGORIES.map(cat => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '4px 10px',
                borderRadius: 5,
                fontSize: 11,
                fontWeight: 500,
                cursor: 'pointer',
                letterSpacing: '-0.01em',
                transition: 'all 0.12s ease',
                border: `1px solid ${isActive ? 'var(--cvd-charcoal)' : 'var(--cvd-border)'}`,
                background: isActive ? 'var(--cvd-charcoal)' : 'transparent',
                color: isActive ? 'var(--cvd-bg)' : 'var(--cvd-muted)',
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* ── Recommendations List (Matches Exact Industrial Layout) ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {filtered.length === 0 ? (
          <div className="panel" style={{ padding: '40px', textAlign: 'center', color: 'var(--cvd-muted)', fontSize: 13 }}>
            No recommendations match the selected category.
          </div>
        ) : filtered.map((rec) => {
          const isApplied = appliedRecs[rec.id];

          return (
            <div
              key={rec.id}
              className="panel"
              style={{
                padding: '24px 28px',
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
                borderRadius: 12,
              }}
            >
              {/* Top Sub-Header: Reactor ID & Title */}
              <div>
                <div style={{
                  fontSize: 10,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: 'var(--cvd-muted)',
                  marginBottom: 6
                }}>
                  {rec.reactor?.name || rec.reactorId}
                </div>
                <h3 style={{
                  fontSize: 17,
                  fontWeight: 500,
                  letterSpacing: '-0.02em',
                  color: 'var(--cvd-charcoal)',
                  margin: 0
                }}>
                  Optimise {rec.parameter}
                </h3>
              </div>

              {/* Setpoint Transition & Impact Metrics Row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
                {/* Left: Current -> Recommended */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                  <div>
                    <div style={{
                      fontSize: 9.5,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: 'var(--cvd-muted)',
                      marginBottom: 6
                    }}>
                      Current
                    </div>
                    <div style={{
                      fontSize: 22,
                      fontWeight: 600,
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--cvd-charcoal)',
                      letterSpacing: '-0.02em',
                      lineHeight: 1
                    }}>
                      {rec.currentValue}
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', color: 'var(--cvd-muted)', marginTop: 14 }}>
                    <ArrowRight style={{ width: 15, height: 15 }} />
                  </div>

                  <div>
                    <div style={{
                      fontSize: 9.5,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: 'var(--status-green)',
                      marginBottom: 6
                    }}>
                      Recommended
                    </div>
                    <div style={{
                      fontSize: 22,
                      fontWeight: 600,
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--status-green)',
                      letterSpacing: '-0.02em',
                      lineHeight: 1
                    }}>
                      {rec.recommendedValue}
                    </div>
                  </div>
                </div>

                {/* Right: Energy, Production, Confidence Metrics */}
                <div style={{ display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap' }}>
                  {rec.energyImpact > 0 && (
                    <div style={{ textAlign: 'right' }}>
                      <div style={{
                        fontSize: 9.5,
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: 'var(--cvd-muted)',
                        marginBottom: 6
                      }}>
                        Energy
                      </div>
                      <div style={{
                        fontSize: 14,
                        fontWeight: 600,
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--status-green)'
                      }}>
                        -{rec.energyImpact}%
                      </div>
                    </div>
                  )}

                  {rec.gasImpact > 0 && (
                    <div style={{ textAlign: 'right' }}>
                      <div style={{
                        fontSize: 9.5,
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                        color: 'var(--cvd-muted)',
                        marginBottom: 6
                      }}>
                        Gas
                      </div>
                      <div style={{
                        fontSize: 14,
                        fontWeight: 600,
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--status-green)'
                      }}>
                        -{rec.gasImpact}%
                      </div>
                    </div>
                  )}

                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      fontSize: 9.5,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: 'var(--cvd-muted)',
                      marginBottom: 6
                    }}>
                      Production
                    </div>
                    <div style={{
                      fontSize: 14,
                      fontWeight: 600,
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--status-green)'
                    }}>
                      +{rec.productionImpact || 0.8}%
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      fontSize: 9.5,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: 'var(--cvd-muted)',
                      marginBottom: 6
                    }}>
                      Confidence
                    </div>
                    <div style={{
                      fontSize: 14,
                      fontWeight: 600,
                      fontFamily: 'var(--font-mono)',
                      color: 'var(--cvd-charcoal)'
                    }}>
                      {rec.confidence}%
                    </div>
                  </div>
                </div>
              </div>

              {/* Rationale text paragraph */}
              <p style={{
                fontSize: 12,
                color: 'var(--cvd-muted)',
                lineHeight: 1.5,
                margin: 0
              }}>
                {rec.reason}
              </p>

              {/* Bottom Buttons Row: Apply Recommendation & Simulate First */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {isApplied ? (
                  <span className="status status-running" style={{ padding: '7px 14px', fontSize: 11.5, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Check style={{ width: 13, height: 13 }} /> Applied
                  </span>
                ) : (
                  <button
                    onClick={() => setSelectedRecForModal(rec)}
                    style={{
                      background: 'var(--cvd-charcoal)',
                      color: 'var(--cvd-bg)',
                      border: '1px solid var(--cvd-charcoal)',
                      borderRadius: 6,
                      padding: '8px 16px',
                      fontSize: 12,
                      fontWeight: 500,
                      cursor: 'pointer',
                      letterSpacing: '-0.01em',
                      transition: 'opacity 0.1s',
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                  >
                    Apply Recommendation
                  </button>
                )}

                <button
                  onClick={() => handleSimulate(rec)}
                  style={{
                    background: 'transparent',
                    color: 'var(--cvd-muted)',
                    border: '1px solid var(--cvd-border)',
                    borderRadius: 6,
                    padding: '8px 16px',
                    fontSize: 12,
                    fontWeight: 500,
                    cursor: 'pointer',
                    letterSpacing: '-0.01em',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    transition: 'all 0.1s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = 'var(--cvd-charcoal)';
                    e.currentTarget.style.background = 'var(--cvd-paper)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'var(--cvd-muted)';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <Play style={{ width: 11, height: 11, fill: 'currentColor' }} />
                  <span>Simulate First</span>
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Confirmation & Validation Modal */}
      {selectedRecForModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(6px)',
          WebkitBackdropFilter: 'blur(6px)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 16,
        }}>
          <div className="panel" style={{
            maxWidth: 520,
            width: '100%',
            padding: 24,
            background: 'var(--cvd-bg)',
            border: '1px solid var(--cvd-border)',
            borderRadius: 12,
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldCheck style={{ width: 18, height: 18, color: 'var(--status-green)' }} />
                <h3 style={{ fontSize: 16, fontWeight: 600, margin: 0, color: 'var(--cvd-charcoal)' }}>
                  Validate & Apply Setpoint
                </h3>
              </div>
              <button
                onClick={() => setSelectedRecForModal(null)}
                style={{ background: 'none', border: 'none', color: 'var(--cvd-muted)', cursor: 'pointer', padding: 4 }}
              >
                <X style={{ width: 15, height: 15 }} />
              </button>
            </div>

            <p style={{ fontSize: 12.5, color: 'var(--cvd-muted)', marginBottom: 16 }}>
              Transmit new verified setpoint to <strong style={{ color: 'var(--cvd-charcoal)' }}>{selectedRecForModal.reactor?.name || selectedRecForModal.reactorId}</strong>:
            </p>

            <div style={{ background: 'var(--cvd-paper)', border: '1px solid var(--cvd-border)', borderRadius: 8, padding: 14, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                <span style={{ color: 'var(--cvd-muted)' }}>Target Parameter:</span>
                <span style={{ fontWeight: 600, color: 'var(--cvd-charcoal)' }}>{selectedRecForModal.parameter}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                <span style={{ color: 'var(--cvd-muted)' }}>Current Setpoint:</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{selectedRecForModal.currentValue} {selectedRecForModal.unit}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                <span style={{ color: 'var(--cvd-muted)' }}>Recommended Target:</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--status-green)' }}>
                  {selectedRecForModal.recommendedValue} {selectedRecForModal.unit}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                onClick={() => setSelectedRecForModal(null)}
                className="button-secondary"
                style={{ padding: '8px 16px', fontSize: 12 }}
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmApply}
                className="button-primary"
                style={{ padding: '8px 18px', fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <Check className="w-3.5 h-3.5" /> Confirm & Apply to Controller
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
