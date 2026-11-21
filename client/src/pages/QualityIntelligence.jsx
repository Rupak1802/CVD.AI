import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Award, TrendingUp, AlertTriangle, Star, Wind, Sparkles } from 'lucide-react';
import { QUALITY_DATA } from '../data/sampleData';

const AI_RECS = [
  { reactor: 'PL1-SEC1-CVD03', action: 'Gas-Quality Correlation: Current CH₄/H₂ ratio of 0.059 is causing graphitic carbon defects (8.3% defect rate). Throttling ratio to 0.049 projects a +13.8 point quality increase to 92.2% with VVS clarity.' },
  { reactor: 'PL1-SEC1-CVD06', action: 'Pressure Fluctuations: Manifold pressure instability (1.62 bar) causes localized non-uniformity. Sealing secondary leak will restore sp3 diamond phase fraction from 89.1% to >98%.' },
  { reactor: 'PL1-SEC1-CVD04', action: 'Stoichiometric Precision: Carrier gas flow stability is at 97.8%. Minor adjustment in substrate stage rotation from 3.0 to 4.5 RPM will maximize facet crystallization uniformity.' },
];

export default function QualityIntelligence() {
  const active = QUALITY_DATA.filter(r => r.qualityScore > 0);
  const avgQ   = (active.reduce((a, r) => a + r.qualityScore, 0) / (active.length || 1)).toFixed(1);
  const avgDef = (active.reduce((a, r) => a + r.defectRate, 0) / (active.length || 1)).toFixed(1);
  const avgSp3 = (active.reduce((a, r) => a + (r.sp3DiamondFraction || 97), 0) / (active.length || 1)).toFixed(1);
  const best   = active.reduce((a, b) => b.qualityScore > a.qualityScore ? b : a, active[0]);

  const barData = active.map(r => ({
    name: r.id,
    score: r.qualityScore,
    defect: r.defectRate,
    ratio: (r.ch4H2Ratio * 100).toFixed(2), // displayed as %
    stability: r.gasFlowStability || 95,
  }));

  return (
    <div className="page min-w-0">
      <header className="page-header">
        <div>
          <p className="eyebrow">Diamond Quality & Gas Correlation Analytics</p>
          <h2 className="page-title" style={{ marginTop: 8 }}>Quality Intelligence</h2>
          <p className="page-description">
            AI-driven quality analysis — correlating historical CH₄/H₂ gas-flow stability with clarity, color, defect rates, and diamond sp3 phase fraction.
          </p>
        </div>
      </header>

      {/* KPI row (Requirement 7: Correlate gas-flow history with diamond quality) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Avg Quality Score', value: `${avgQ}%`, sub: 'Fleet average grade', icon: Award, color: 'var(--cvd-gold)' },
          { label: 'Avg Defect Rate', value: `${avgDef}%`, sub: 'Below 5% is target', icon: AlertTriangle, color: 'var(--status-amber)' },
          { label: 'Sp3 Diamond Fraction', value: `${avgSp3}%`, sub: 'Diamond crystal purity', icon: Sparkles, color: 'var(--status-green)' },
          { label: 'Best Performing Unit', value: best?.id || '—', sub: `Score: ${best?.qualityScore}%`, icon: Star, color: 'var(--status-green)' },
        ].map(k => (
          <div key={k.label} className="metric">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span className="metric-label">{k.label}</span>
              <div className="metric-icon"><k.icon style={{ width: 15, height: 15, color: k.color }} strokeWidth={1.5} /></div>
            </div>
            <div className="metric-value" style={{ fontSize: 26 }}>{k.value}</div>
            <p className="metric-delta">{k.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Quality score by reactor */}
        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">Quality Score vs Gas Stability</h3>
            <span style={{ fontSize: 11, color: 'var(--cvd-muted)' }}>Target: 85%</span>
          </div>
          <div style={{ padding: 20, height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--cvd-border)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--cvd-muted)' }} />
                <YAxis domain={[50, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--cvd-muted)' }} />
                <Tooltip content={({ active, payload, label }) => active && payload?.length ? (
                  <div style={{ background: 'var(--cvd-bg)', border: '1px solid var(--cvd-border)', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
                    <p style={{ fontWeight: 600 }}>{label}: {payload[0].value.toFixed(1)}%</p>
                    <p style={{ fontSize: 11, color: 'var(--cvd-muted)' }}>Gas Stability: {payload[0].payload.stability}%</p>
                  </div>
                ) : null} />
                <Bar dataKey="score" name="Quality" radius={[4, 4, 0, 0]}>
                  {barData.map((d, i) => (
                    <Cell key={i} fill={d.score >= 88 ? 'var(--status-green)' : d.score >= 75 ? 'var(--cvd-gold)' : 'var(--status-amber)'} opacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Defect Rate vs CH4/H2 Ratio */}
        <div className="panel">
          <div className="panel-header">
            <h3 className="panel-title">Defect Rate vs Gas Stoichiometry</h3>
            <span style={{ fontSize: 11, color: 'var(--cvd-muted)' }}>Target: &lt;5%</span>
          </div>
          <div style={{ padding: 20, height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--cvd-border)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--cvd-muted)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--cvd-muted)' }} />
                <Tooltip content={({ active, payload, label }) => active && payload?.length ? (
                  <div style={{ background: 'var(--cvd-bg)', border: '1px solid var(--cvd-border)', borderRadius: 8, padding: '8px 12px', fontSize: 12 }}>
                    <p style={{ fontWeight: 600 }}>{label}</p>
                    <p style={{ color: payload[0].value > 5 ? 'var(--status-red)' : 'var(--status-green)' }}>
                      Defect Rate: {payload[0].value.toFixed(1)}%
                    </p>
                    <p style={{ fontSize: 11, color: 'var(--cvd-muted)' }}>CH₄ Feed %: {payload[0].payload.ratio}%</p>
                  </div>
                ) : null} />
                <Bar dataKey="defect" name="Defect %" radius={[4, 4, 0, 0]}>
                  {barData.map((d, i) => (
                    <Cell key={i} fill={d.defect > 6 ? 'var(--status-red)' : d.defect > 4 ? 'var(--status-amber)' : 'var(--status-green)'} opacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Gas-Quality Correlation Matrix Table */}
      <div className="panel mb-5">
        <div className="panel-header">
          <h3 className="panel-title">Reactor Gas-Flow & Diamond Quality Correlation</h3>
          <span style={{ fontSize: 11, color: 'var(--cvd-muted)' }}>Historical Batch Correlation</span>
        </div>
        <div className="table-responsive">
          <table className="data-table whitespace-nowrap">
            <thead>
              <tr>
                <th>Reactor</th>
                <th style={{ textAlign: 'right' }}>Quality Score</th>
                <th style={{ textAlign: 'right' }}>Color Grade</th>
                <th style={{ textAlign: 'right' }}>Clarity</th>
                <th style={{ textAlign: 'right' }}>CH₄/H₂ Ratio</th>
                <th style={{ textAlign: 'right' }}>Gas Stability</th>
                <th style={{ textAlign: 'right' }}>sp3 Phase Purity</th>
                <th style={{ textAlign: 'right' }}>Defect %</th>
              </tr>
            </thead>
            <tbody>
              {QUALITY_DATA.filter(r => r.qualityScore > 0).map(r => (
                <tr key={r.id}>
                  <td style={{ fontWeight: 600, color: 'var(--cvd-charcoal)' }}>{r.name}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 600, color: r.qualityScore > 85 ? 'var(--status-green)' : 'var(--status-amber)' }}>
                    {r.qualityScore}%
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 600 }}>{r.color}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{r.clarity}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{(r.ch4H2Ratio || 0.05).toFixed(4)}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', color: 'var(--status-green)' }}>{r.gasFlowStability}%</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', color: 'var(--cvd-gold)', fontWeight: 600 }}>{r.sp3DiamondFraction}%</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', color: r.defectRate > 5 ? 'var(--status-red)' : 'var(--cvd-charcoal)' }}>
                    {r.defectRate}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="panel">
        <div className="panel-header">
          <h3 className="panel-title">AI Quality & Gas Recipe Correlations</h3>
        </div>
        <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {AI_RECS.map((rec, i) => (
            <div key={i} style={{
              display: 'flex', gap: 12, alignItems: 'flex-start', padding: '12px 14px', borderRadius: 8,
              background: 'var(--cvd-paper)', border: '1px solid var(--cvd-border)'
            }}>
              <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 4, background: 'var(--cvd-gold)', color: '#fff', flexShrink: 0 }}>
                {rec.reactor}
              </span>
              <p style={{ fontSize: 12, color: 'var(--cvd-charcoal)', margin: 0, lineHeight: 1.5 }}>
                {rec.action}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
