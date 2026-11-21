import { Cpu, TrendingUp, AlertTriangle, DollarSign, Leaf, Wrench, BarChart2, Zap } from 'lucide-react';
import { AI_DECISIONS } from '../data/sampleData';

const CATEGORY_CFG = {
  Energy:      { icon:Zap,          color:'var(--cvd-gold)',      bg:'rgba(184,147,90,0.08)',  border:'rgba(184,147,90,0.15)'  },
  Maintenance: { icon:Wrench,       color:'var(--status-red)',    bg:'rgba(176,64,64,0.06)',   border:'rgba(176,64,64,0.12)'   },
  Production:  { icon:BarChart2,    color:'var(--status-green)',  bg:'rgba(58,112,85,0.06)',   border:'rgba(58,112,85,0.12)'   },
  Quality:     { icon:TrendingUp,   color:'var(--cvd-gold)',      bg:'rgba(184,147,90,0.06)',  border:'rgba(184,147,90,0.12)'  },
  Cost:        { icon:DollarSign,   color:'var(--status-green)',  bg:'rgba(58,112,85,0.06)',   border:'rgba(58,112,85,0.12)'   },
};

const RISK_COLOR = { LOW:'var(--status-green)', MEDIUM:'var(--status-amber)', HIGH:'var(--status-red)', CRITICAL:'var(--status-red)' };

const INSIGHTS = [
  { module:'Energy Analytics',           insight:'Fleet consuming avg 60.4 kW. PL1-SEC1-CVD03 & PL1-SEC1-CVD04 account for 35% of excess energy consumption.',    trend:'up'   },
  { module:'Production Intelligence',    insight:'Daily output: 102 carats across fleet. PL1-SEC1-CVD07 leads at 19.8 ct with 96% utilisation.',    trend:'up'   },
  { module:'Quality Intelligence',       insight:'Fleet avg quality: 84.2%. PL1-SEC1-CVD03 at 76% — below 80% threshold. Immediate parameter review needed.', trend:'down' },
  { module:'Predictive Maintenance',     insight:'PL1-SEC1-CVD06 at 38% health. 62% failure probability within 8 days without intervention.',            trend:'down' },
  { module:'Cost Intelligence',          insight:'Fleet avg cost/carat: ₹541. ₹125/carat saving potential identified across 3 optimisations.', trend:'up'   },
  { module:'Sustainability',             insight:'CO₂ reduced 18% vs baseline since AI deployment. Renewable mix at 55% and improving.',       trend:'up'   },
];

export default function AIDecisionCenter() {
  return (
    <div className="page min-w-0">
      <header className="page-header">
        <div>
          <p className="eyebrow">Central intelligence layer</p>
          <h2 className="page-title" style={{ marginTop:8 }}>AI Decision Center</h2>
          <p className="page-description">Unified business intelligence combining energy, production, quality, maintenance, cost, and sustainability insights into prioritised executive actions.</p>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:7 }}>
          <div style={{ width:8, height:8, borderRadius:'50%', background:'var(--cvd-gold)' }} />
          <span style={{ fontSize:12, color:'var(--cvd-muted)' }}>AI synthesis active</span>
        </div>
      </header>

      {/* Priority actions */}
      <div style={{ marginBottom:24 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:14 }}>
          <div style={{ width:26, height:26, borderRadius:6, background:'var(--cvd-charcoal)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Cpu style={{ width:13, height:13, color:'var(--cvd-gold)' }} strokeWidth={1.5} />
          </div>
          <h3 style={{ fontSize:13, fontWeight:700, color:'var(--cvd-charcoal)', textTransform:'uppercase', letterSpacing:'0.08em' }}>Priority Actions · {AI_DECISIONS.length} identified</h3>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {AI_DECISIONS.map((d, i) => {
            const cfg = CATEGORY_CFG[d.category] || CATEGORY_CFG.Cost;
            const Icon = cfg.icon;
            return (
              <div key={i} className="panel" style={{ borderLeft:`3px solid ${cfg.color}`, overflow:'hidden' }}>
                <div style={{ padding:'18px 20px', display:'flex', gap:14, alignItems:'flex-start', flexWrap:'wrap' }}>
                  {/* Priority + icon */}
                  <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:6, flexShrink:0 }}>
                    <div style={{ width:32, height:32, borderRadius:8, background:cfg.bg, display:'flex', alignItems:'center', justifyContent:'center', border:`1px solid ${cfg.border}` }}>
                      <Icon style={{ width:14, height:14, color:cfg.color }} strokeWidth={1.5} />
                    </div>
                    <div style={{ fontSize:10, fontWeight:700, color:cfg.color, textAlign:'center' }}>P{d.priority}</div>
                  </div>

                  {/* Content */}
                  <div style={{ flex:1, minWidth:220 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6, flexWrap:'wrap' }}>
                      <span style={{ fontSize:9.5, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', color:cfg.color, background:cfg.bg, border:`1px solid ${cfg.border}`, borderRadius:3, padding:'1px 7px' }}>{d.category}</span>
                      <span style={{ fontSize:9.5, fontWeight:600, background:'var(--cvd-paper)', color:'var(--cvd-muted)', border:'1px solid var(--cvd-border)', borderRadius:3, padding:'1px 7px' }}>{d.reactor}</span>
                      <span style={{ fontSize:9.5, fontWeight:600, background:'var(--cvd-paper)', color:'var(--cvd-muted)', border:'1px solid var(--cvd-border)', borderRadius:3, padding:'1px 7px' }}>⏱ {d.urgency}</span>
                    </div>
                    <h4 style={{ fontSize:14, fontWeight:600, color:'var(--cvd-charcoal)', marginBottom:6, letterSpacing:'-0.015em' }}>{d.title}</h4>
                    <p style={{ fontSize:12.5, color:'var(--cvd-muted)', lineHeight:1.55, margin:0 }}>{d.description}</p>
                  </div>

                  {/* Impact summary */}
                  <div style={{ flexShrink:0, width:'100%', maxWidth:240, background:'var(--cvd-paper)', border:'1px solid var(--cvd-border)', borderRadius:10, padding:'12px 14px' }} className="w-full sm:w-auto">
                    <div style={{ fontSize:9, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', color:'var(--cvd-muted)', marginBottom:8 }}>Expected Impact</div>
                    {Object.entries(d.expectedImpact).filter(([k]) => k !== 'risk').map(([key, val]) => (
                      <div key={key} style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                        <span style={{ fontSize:11, color:'var(--cvd-muted)', textTransform:'capitalize' }}>{key}</span>
                        <span style={{ fontSize:11, fontWeight:600, color: val.includes('↓') || val.includes('−') || val.startsWith('↑') ? 'var(--status-green)' : val.includes('Prevent') ? 'var(--status-amber)' : 'var(--cvd-charcoal)' }}>{val}</span>
                      </div>
                    ))}
                    <div style={{ marginTop:8, paddingTop:8, borderTop:'1px solid var(--cvd-border)', display:'flex', justifyContent:'space-between' }}>
                      <span style={{ fontSize:10, color:'var(--cvd-muted)' }}>Risk</span>
                      <span style={{ fontSize:10, fontWeight:700, color:RISK_COLOR[d.expectedImpact.risk] }}>{d.expectedImpact.risk}</span>
                    </div>
                  </div>
                </div>
                <div style={{ padding:'10px 18px 12px', borderTop:'1px solid var(--cvd-border)', display:'flex', gap:8, background:'var(--cvd-paper)', flexWrap:'wrap' }}>
                  <button className="button-primary w-full sm:w-auto" style={{ fontSize:11 }}>Take Action</button>
                  <button className="button-secondary w-full sm:w-auto" style={{ fontSize:11 }}>View Analysis</button>
                  <button className="button-secondary w-full sm:w-auto" style={{ fontSize:11 }}>Defer</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Module insights grid */}
      <div style={{ marginBottom:14 }}>
        <h3 style={{ fontSize:11, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', color:'var(--cvd-muted)', marginBottom:14 }}>Live Intelligence Feed</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {INSIGHTS.map((ins, i) => (
            <div key={i} className="panel" style={{ padding:'16px 18px' }}>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:8 }}>
                <span style={{ fontSize:10, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.08em', color:'var(--cvd-muted)' }}>{ins.module}</span>
                <span style={{ fontSize:12, color: ins.trend === 'up' ? 'var(--status-green)' : 'var(--status-amber)' }}>
                  {ins.trend === 'up' ? '↑' : '↓'}
                </span>
              </div>
              <p style={{ fontSize:12.5, color:'var(--cvd-charcoal)', lineHeight:1.5, margin:0 }}>{ins.insight}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
