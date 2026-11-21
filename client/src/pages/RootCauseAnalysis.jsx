import { useState } from 'react';
import { AlertTriangle, ChevronDown, ChevronUp, Search, Cpu } from 'lucide-react';
import { RCA_INCIDENTS } from '../data/sampleData';

const SEV = { HIGH:'var(--status-red)', MEDIUM:'var(--status-amber)', LOW:'var(--status-green)', CRITICAL:'var(--status-red)' };
const SEV_BG = { HIGH:'rgba(176,64,64,0.06)', MEDIUM:'rgba(196,154,78,0.06)', CRITICAL:'rgba(176,64,64,0.06)' };
const SEV_BD = { HIGH:'rgba(176,64,64,0.15)', MEDIUM:'rgba(196,154,78,0.15)', CRITICAL:'rgba(176,64,64,0.15)' };

function IncidentCard({ inc }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="panel" style={{ overflow:'hidden', borderLeft:`3px solid ${SEV[inc.severity]}` }}>
      <div style={{ padding:'18px 20px', cursor:'pointer', display:'flex', gap:14, alignItems:'flex-start' }} onClick={() => setOpen(o => !o)}>
        <AlertTriangle style={{ width:16, height:16, color:SEV[inc.severity], flexShrink:0, marginTop:2 }} strokeWidth={1.8} />
        <div style={{ flex:1 }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:5, flexWrap:'wrap' }}>
            <span style={{ fontSize:10, fontFamily:'var(--font-mono)', fontWeight:700, color:'var(--cvd-muted)' }}>{inc.id}</span>
            <span style={{ padding:'1px 7px', borderRadius:3, fontSize:9, fontWeight:700, textTransform:'uppercase', color:SEV[inc.severity], background:SEV_BG[inc.severity], border:`1px solid ${SEV_BD[inc.severity]}` }}>{inc.severity}</span>
            <span style={{ padding:'1px 7px', borderRadius:3, fontSize:9, fontWeight:600, background:'var(--cvd-paper)', color:'var(--cvd-muted)', border:'1px solid var(--cvd-border)' }}>{inc.reactor}</span>
            <span style={{ padding:'1px 7px', borderRadius:3, fontSize:9, background:'var(--cvd-paper)', color:'var(--cvd-muted)', border:'1px solid var(--cvd-border)' }}>{inc.type}</span>
            <span style={{ fontSize:11, color:'var(--cvd-muted)', marginLeft:'auto' }}>{inc.date}</span>
          </div>
          <p style={{ fontSize:13, color:'var(--cvd-charcoal)', lineHeight:1.5, margin:0 }}>{inc.detected}</p>
        </div>
        <div style={{ color:'var(--cvd-muted)', flexShrink:0 }}>
          {open ? <ChevronUp style={{ width:14, height:14 }} /> : <ChevronDown style={{ width:14, height:14 }} />}
        </div>
      </div>

      {open && (
        <div style={{ borderTop:'1px solid var(--cvd-border)', background:'var(--cvd-paper)' }}>
          {/* AI Root Cause */}
          <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--cvd-border)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:10 }}>
              <div style={{ width:22, height:22, borderRadius:5, background:'var(--cvd-charcoal)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Cpu style={{ width:12, height:12, color:'var(--cvd-gold)' }} strokeWidth={1.5} />
              </div>
              <span style={{ fontSize:10, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', color:'var(--cvd-muted)' }}>AI Root Cause Analysis</span>
            </div>
            <p style={{ fontSize:13, color:'var(--cvd-charcoal)', lineHeight:1.6, margin:0, padding:'12px 14px', background:'var(--cvd-bg)', borderRadius:8, border:'1px solid var(--cvd-border)' }}>
              {inc.rootCause}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-0" style={{ borderBottom:'1px solid var(--cvd-border)' }}>
            {/* Contributing factors */}
            <div style={{ padding:'14px 18px', borderRight:'1px solid var(--cvd-border)' }} className="border-b sm:border-b-0">
              <div style={{ fontSize:9.5, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', color:'var(--cvd-muted)', marginBottom:10 }}>Contributing Factors</div>
              {inc.factors.map((f, i) => (
                <div key={i} style={{ display:'flex', gap:8, marginBottom:6, alignItems:'flex-start' }}>
                  <span style={{ width:5, height:5, borderRadius:'50%', background:SEV[inc.severity], flexShrink:0, marginTop:5 }} />
                  <span style={{ fontSize:12, color:'var(--cvd-charcoal)', lineHeight:1.4 }}>{f}</span>
                </div>
              ))}
            </div>

            {/* Resolution */}
            <div style={{ padding:'14px 18px', borderRight:'1px solid var(--cvd-border)' }} className="border-b sm:border-b-0">
              <div style={{ fontSize:9.5, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', color:'var(--cvd-muted)', marginBottom:10 }}>Recommended Resolution</div>
              <p style={{ fontSize:12, color:'var(--cvd-charcoal)', lineHeight:1.5, margin:0 }}>{inc.resolution}</p>
            </div>

            {/* Impact */}
            <div style={{ padding:'14px 18px' }}>
              <div style={{ fontSize:9.5, fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', color:'var(--cvd-muted)', marginBottom:10 }}>Business Impact</div>
              <p style={{ fontSize:12, color:SEV[inc.severity], fontWeight:600, lineHeight:1.5, margin:0 }}>{inc.impact}</p>
            </div>
          </div>

          <div style={{ padding:'12px 16px', display:'flex', gap:10, flexWrap:'wrap' }}>
            <button className="button-primary w-full sm:w-auto" style={{ fontSize:11 }}>Mark Resolved</button>
            <button className="button-secondary w-full sm:w-auto" style={{ fontSize:11 }}>Create Maintenance Task</button>
            <button className="button-secondary w-full sm:w-auto" style={{ fontSize:11 }}>Export Report</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function RootCauseAnalysis() {
  const [query, setQuery] = useState('');

  return (
    <div className="page min-w-0">
      <header className="page-header">
        <div>
          <p className="eyebrow">AI incident investigation</p>
          <h2 className="page-title" style={{ marginTop:8 }}>Root Cause Analysis</h2>
          <p className="page-description">AI-powered explanation of operational problems — energy spikes, quality degradation, production losses, and failure patterns across all reactors.</p>
        </div>
      </header>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label:'Total Incidents',    value:RCA_INCIDENTS.length,                                      color:'var(--cvd-charcoal)' },
          { label:'High/Critical',      value:RCA_INCIDENTS.filter(i => i.severity !== 'MEDIUM').length, color:'var(--status-red)'   },
          { label:'Total Impact',       value:'₹26,520',                                                  color:'var(--status-amber)' },
        ].map(k => (
          <div key={k.label} className="metric" style={{ padding:'16px 20px' }}>
            <div className="metric-label">{k.label}</div>
            <div className="metric-value" style={{ fontSize:26, color:k.color }}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div style={{ marginBottom:16, display:'flex', alignItems:'center', gap:10, padding:'9px 14px', background:'var(--cvd-bg)', border:'1px solid var(--cvd-border)', borderRadius:9, maxWidth:480 }}>
        <Search style={{ width:14, height:14, color:'var(--cvd-muted)', flexShrink:0 }} />
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search incidents by reactor, type, or description…"
          style={{ flex:1, border:'none', background:'transparent', outline:'none', fontSize:13, color:'var(--cvd-charcoal)' }} />
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
        {RCA_INCIDENTS.filter(i =>
          !query || i.reactor.toLowerCase().includes(query.toLowerCase()) ||
          i.type.toLowerCase().includes(query.toLowerCase()) ||
          i.detected.toLowerCase().includes(query.toLowerCase())
        ).map(inc => <IncidentCard key={inc.id} inc={inc} />)}
      </div>
    </div>
  );
}
