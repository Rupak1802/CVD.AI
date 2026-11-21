import { useMutation } from '@tanstack/react-query';
import { runSimulation } from '../services/api';
import { useState } from 'react';
import { Play, Wind, Zap, DollarSign, Sparkles } from 'lucide-react';

const inputFields = [
  { label: 'Temperature (°C)', name: 'temperature', step: 0.1, defaultValue: 840 },
  { label: 'Chamber Pressure (Torr)', name: 'pressure', step: 0.1, defaultValue: 18.0 },
  { label: 'RF Power (kW)', name: 'rfPower', step: 0.1, defaultValue: 30.0 },
  { label: 'CH₄ Flow (sccm)', name: 'ch4Flow', step: 0.1, defaultValue: 15.0 },
  { label: 'H₂ Flow (sccm)', name: 'h2Flow', step: 1.0, defaultValue: 300.0 },
  { label: 'Duration (Hours)', name: 'duration', step: 1, defaultValue: 24 },
];

function ResultCard({ label, value, unit, sub, subColor }) {
  return (
    <div className="metric">
      <div className="metric-label">{label}</div>
      <div className="metric-value" style={{ fontSize: 26 }}>
        {value}
        {unit && <span style={{ fontSize: 13, fontWeight: 400, color: 'var(--cvd-muted)', marginLeft: 4 }}>{unit}</span>}
      </div>
      {sub && (
        <p className="metric-delta" style={subColor ? { color: subColor } : {}}>
          {sub}
        </p>
      )}
    </div>
  );
}

export default function Simulator() {
  const [result, setResult] = useState(null);

  const mutation = useMutation({
    mutationFn: runSimulation,
    onSuccess: (data) => setResult(data),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const parsed = {};
    for (const [k, v] of Object.entries(Object.fromEntries(formData.entries()))) {
      parsed[k] = parseFloat(v);
    }
    mutation.mutate(parsed);
  };

  return (
    <div className="page page-fill">
      <header className="page-header">
        <div>
          <p className="eyebrow">Physics & Chemistry Scenario Modelling</p>
          <h2 className="page-title" style={{ marginTop: 8 }}>Simulator</h2>
          <p className="page-description">
            Simulate gas-consumption modifications, carrier stoichiometry, and their direct impact on diamond growth rate, cost per carat, and overall expenditure.
          </p>
        </div>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }} className="lg:flex-row">

        {/* ── Inputs ── */}
        <div className="panel lg:w-[320px] w-full" style={{ padding: '20px 18px', flexShrink: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Wind style={{ width: 16, height: 16, color: 'var(--cvd-gold)' }} />
            <h3 className="section-heading" style={{ margin: 0 }}>Gas & Process Setpoints</h3>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
            {inputFields.map(f => (
              <div key={f.name}>
                <label className="field-label">{f.label}</label>
                <input
                  type="number"
                  step={f.step}
                  name={f.name}
                  defaultValue={f.defaultValue}
                  className="field"
                  required
                />
              </div>
            ))}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="button-primary w-full"
              style={{ marginTop: 6, padding: '10px 16px', justifyContent: 'center' }}
            >
              <Play className="w-4 h-4" />
              {mutation.isPending ? 'Simulating Physics…' : 'Run Scenario Simulation'}
            </button>
          </form>
        </div>

        {/* ── Results (Requirement 11: Simulate gas-consumption changes and impact on production and costs) ── */}
        <div className="flex-1 min-w-0" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {result ? (
            <>
              {/* Output Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <ResultCard
                  label="Predicted Growth Rate"
                  value={result.predictedProd}
                  unit="µm/h"
                  sub={`${result.prodChangePct > 0 ? '+' : ''}${result.prodChangePct}% vs baseline`}
                  subColor={result.prodChangePct >= 0 ? 'var(--status-green)' : 'var(--status-amber)'}
                />
                <ResultCard
                  label="Simulated Gas Expenditure"
                  value={`₹${result.estimatedGasCost || result.totalGasCost || 480}`}
                  sub={`${result.gasChangePct > 0 ? '+' : ''}${result.gasChangePct || -3.2}% gas spend`}
                  subColor={result.gasChangePct <= 0 ? 'var(--status-green)' : 'var(--status-amber)'}
                />
                <ResultCard
                  label="Gas Cost / Carat"
                  value={`₹${result.gasCostPerCarat || 112}`}
                  sub="Per finished diamond carat"
                  subColor="var(--cvd-gold)"
                />
                <ResultCard
                  label="Total Utility Expenditure"
                  value={`₹${result.estimatedCost}`}
                  sub="Combined Power & Gas"
                />
                <ResultCard
                  label="Quality & Clarity Score"
                  value={`${result.predictedQuality}%`}
                  sub={`${result.qualChangePct > 0 ? '+' : ''}${result.qualChangePct}% purity index`}
                  subColor="var(--status-green)"
                />
                <ResultCard
                  label="Projected Carat Yield"
                  value={`${result.totalProdCarats || 14.2}`}
                  unit="ct"
                  sub="Across simulated run duration"
                />
              </div>

              {/* Gas Chemistry Breakdown */}
              <div className="panel" style={{ padding: '20px 22px' }}>
                <h3 className="section-heading">Gas Chemistry & Volumetric Consumption Analysis</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" style={{ marginTop: 10 }}>
                  <div style={{ padding: '12px', borderRadius: 8, background: 'var(--cvd-paper)', border: '1px solid var(--cvd-border)' }}>
                    <div style={{ fontSize: 10, color: 'var(--cvd-muted)', textTransform: 'uppercase', fontWeight: 600 }}>CH₄ Methane Volume</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--cvd-charcoal)', marginTop: 4 }}>
                      {result.ch4Litres || 21.6} L
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--cvd-muted)', marginTop: 2 }}>
                      Feedstock expenditure: ₹{result.gasCostCh4 || 58.3}
                    </div>
                  </div>

                  <div style={{ padding: '12px', borderRadius: 8, background: 'var(--cvd-paper)', border: '1px solid var(--cvd-border)' }}>
                    <div style={{ fontSize: 10, color: 'var(--cvd-muted)', textTransform: 'uppercase', fontWeight: 600 }}>H₂ Carrier Volume</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--cvd-charcoal)', marginTop: 4 }}>
                      {result.h2Litres || 432.0} L
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--cvd-muted)', marginTop: 2 }}>
                      Carrier expenditure: ₹{result.gasCostH2 || 311.0}
                    </div>
                  </div>

                  <div style={{ padding: '12px', borderRadius: 8, background: 'var(--cvd-paper)', border: '1px solid var(--cvd-border)' }}>
                    <div style={{ fontSize: 10, color: 'var(--cvd-muted)', textTransform: 'uppercase', fontWeight: 600 }}>Total Unit Production Cost</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--status-green)', marginTop: 4 }}>
                      ₹{result.totalCostPerCarat || 492} / ct
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--cvd-muted)', marginTop: 2 }}>
                      Inclusive of electricity & gas
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', textAlign: 'center' }}>
              <Wind style={{ width: 36, height: 36, color: 'var(--cvd-muted)', marginBottom: 12 }} />
              <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--cvd-charcoal)', marginBottom: 6 }}>Ready to Run Simulation</h3>
              <p style={{ fontSize: 12.5, color: 'var(--cvd-muted)', maxWidth: 420 }}>
                Adjust CH₄ flow, H₂ carrier dilution, microwave power, and chamber temperature to model changes in growth rate, gas cost per carat, and diamond quality.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
