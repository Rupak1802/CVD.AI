import { useState } from 'react';
import {
  Server, ShieldAlert, AlertTriangle, ArrowRight,
  DollarSign, CheckCircle2, TrendingDown, Users, Clock, Flame,
  Activity, Sliders, PlayCircle, Eye, Wrench, BarChart2, CheckSquare
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  FLEET_REACTORS, ATTENTION_QUEUE_ITEMS, SHIFT_HANDOVER,
  FINANCIAL_IMPACT_METRICS, DEFECT_PREDICTIONS, LIVE_TELEMETRY_FEEDS
} from '../data/cvdAiData';

export default function CVDDashboard() {
  const [role, setRole] = useState('ALL'); // ALL, OPERATOR, ENGINEER, MANAGER
  const [acknowledgedItems, setAcknowledgedItems] = useState({});

  const toggleAck = (id) => {
    setAcknowledgedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const activeCount = FLEET_REACTORS.filter(r => r.status === 'ACTIVE').length;
  const criticalCount = FLEET_REACTORS.filter(r => r.status === 'CRITICAL').length;
  const warningCount = FLEET_REACTORS.filter(r => r.status === 'WARNING').length;

  return (
    <div className="space-y-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--cvd-border)] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
              Module 1 • CVD.AI & L-05
            </span>
            <span className="text-xs text-[var(--cvd-muted)] font-mono">Operations Dashboard</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[var(--cvd-charcoal)] mt-0.5">
            CVD Reactor Fleet Operations
          </h1>
        </div>

        {/* Role Toggle */}
        <div className="flex items-center gap-1 bg-[var(--cvd-ivory)] p-1 rounded-md border border-[var(--cvd-border)] text-xs font-mono">
          <span className="px-2 text-[var(--cvd-muted)] flex items-center gap-1">
            <Users className="w-3.5 h-3.5" /> View:
          </span>
          {['ALL', 'OPERATOR', 'ENGINEER', 'MANAGER'].map(r => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`px-2.5 py-1 rounded text-xs transition-all font-mono ${
                role === r
                  ? 'bg-[var(--cvd-gold)] text-white font-semibold shadow-sm'
                  : 'text-[var(--cvd-charcoal)] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Role Context Notification Banner */}
      {role !== 'ALL' && (
        <div className="flex items-center justify-between px-3 py-1.5 rounded bg-[var(--cvd-gold)]/10 border border-[var(--cvd-gold)]/30 text-xs font-mono">
          <div className="flex items-center gap-2 text-[var(--cvd-charcoal)]">
            <span className="font-bold text-[var(--cvd-gold)] uppercase">Active Role: {role}</span>
            <span className="text-[var(--cvd-muted)]">
              {role === 'OPERATOR' && 'Tailored for real-time chamber alarms, quick alert acknowledgement, and live growth recipe stages.'}
              {role === 'ENGINEER' && 'Tailored for Defect Risk Scores (0–100), OES radicals, parameter drift forensics, and recipe tuning.'}
              {role === 'MANAGER' && 'Tailored for fleet throughput, as-grown brown rates, avoided HPHT spend, and financial loss baselines.'}
            </span>
          </div>
          <button 
            onClick={() => setRole('ALL')} 
            className="text-[11px] underline text-[var(--cvd-gold)] hover:text-amber-500"
          >
            Reset to All
          </button>
        </div>
      )}

      {/* =========================================================================
          VIEW 1: OPERATOR VIEW
          Focus: Active reactor alarms, quick alert acknowledgment, physical telemetry, shift handover
         ========================================================================= */}
      {role === 'OPERATOR' && (
        <div className="space-y-4">
          {/* Operator KPI strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Active Chambers</span>
                <Server className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-emerald-600">
                {activeCount} <span className="text-xs font-normal text-[var(--cvd-muted)]">Online</span>
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                {FLEET_REACTORS.length - activeCount} Idle / Maint
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Critical Alarms</span>
                <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-red-600">
                {criticalCount} Critical
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                Immediate intervention
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Warnings</span>
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-amber-600">
                {warningCount} Warning
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                Monitor growth drift
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Current Shift</span>
                <Clock className="w-3.5 h-3.5 text-[var(--cvd-gold)]" />
              </div>
              <div className="text-sm font-bold font-mono mt-0.5 text-[var(--cvd-charcoal)]">
                {SHIFT_HANDOVER.shift.split(' ')[0]} {SHIFT_HANDOVER.shift.split(' ')[1]}
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                Sup: {SHIFT_HANDOVER.supervisor}
              </div>
            </div>
          </div>

          {/* Shift Handover Banner */}
          <div className="p-3 rounded-lg bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-[var(--cvd-gold)] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[var(--cvd-charcoal)]">Handover: {SHIFT_HANDOVER.shift} → {SHIFT_HANDOVER.handoverTo}</strong>
                <span className="text-[var(--cvd-muted)] ml-2">{SHIFT_HANDOVER.summary}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-700 dark:text-red-400 font-bold">
                {SHIFT_HANDOVER.pendingApprovalsCount} Action Required
              </span>
            </div>
          </div>

          {/* Operator Grid: Immediate Chamber Alarms & Actionable Tasks */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Operator Live Dispatch Queue */}
            <div className="lg:col-span-6 panel p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--cvd-border)] pb-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                  Operator Chamber Action Queue
                </h3>
                <span className="text-xs font-mono text-[var(--cvd-muted)]">{ATTENTION_QUEUE_ITEMS.length} Tasks</span>
              </div>

              <div className="space-y-2.5">
                {ATTENTION_QUEUE_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3 rounded-lg border transition-all ${
                      acknowledgedItems[item.id]
                        ? 'opacity-60 bg-emerald-500/5 border-emerald-500/20'
                        : item.urgency === 'CRITICAL'
                        ? 'bg-red-500/5 border-red-500/30'
                        : 'bg-[var(--cvd-card-bg)] border-[var(--cvd-border)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 rounded ${
                            item.urgency === 'CRITICAL' ? 'bg-red-600 text-white' : item.urgency === 'HIGH' ? 'bg-amber-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                          }`}>
                            {item.urgency}
                          </span>
                          <strong className="text-xs font-mono text-[var(--cvd-charcoal)]">{item.reactorId}</strong>
                          <span className="text-[10px] font-mono text-[var(--cvd-muted)]">{item.time}</span>
                        </div>
                        <div className="text-xs font-bold text-[var(--cvd-charcoal)] mt-1">{item.title}</div>
                      </div>
                      <span className="text-[10px] font-mono font-semibold text-[var(--cvd-gold)] uppercase">{item.pathway}</span>
                    </div>

                    <p className="text-xs text-[var(--cvd-muted)] font-mono mt-1">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between pt-2 mt-2 border-t border-[var(--cvd-border)] text-xs font-mono">
                      <span className="text-[var(--cvd-muted)] text-[11px]">Assigned: {item.owner}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleAck(item.id)}
                          className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold transition-all ${
                            acknowledgedItems[item.id]
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] text-[var(--cvd-charcoal)] hover:border-emerald-500'
                          }`}
                        >
                          {acknowledgedItems[item.id] ? '✓ Acknowledged' : 'Acknowledge'}
                        </button>
                        <Link
                          to="/live-monitoring"
                          className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-[var(--cvd-gold)] text-white hover:opacity-90"
                        >
                          View Chamber
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Operator Active Chamber Runs */}
            <div className="lg:col-span-6 panel p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--cvd-border)] pb-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-1.5">
                  <PlayCircle className="w-3.5 h-3.5 text-emerald-600" />
                  Active Growth Stages & Bay Assignment
                </h3>
                <Link to="/live-monitoring" className="text-xs font-mono text-[var(--cvd-gold)] hover:underline flex items-center gap-1">
                  Chamber Telemetry <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="data-table whitespace-nowrap">
                  <thead>
                    <tr>
                      <th>Chamber / Bay</th>
                      <th>Status</th>
                      <th>Stage Progress</th>
                      <th>Assigned Operator</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FLEET_REACTORS.filter(r => r.status === 'ACTIVE' || r.status === 'CRITICAL' || r.status === 'WARNING').map((r) => (
                      <tr key={r.id}>
                        <td>
                          <div className="font-mono font-bold text-[var(--cvd-charcoal)]">{r.id}</div>
                          <div className="text-[10px] text-[var(--cvd-muted)]">{r.bay}</div>
                        </td>
                        <td>
                          <span className={`badge ${
                            r.status === 'CRITICAL'
                              ? 'bg-red-500/10 text-red-700 dark:text-red-400 border border-red-500/20'
                              : r.status === 'WARNING'
                              ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20'
                              : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20'
                          }`}>
                            {r.status}
                          </span>
                        </td>
                        <td className="text-xs font-mono text-[var(--cvd-charcoal)]">{r.stage}</td>
                        <td className="text-xs font-mono text-[var(--cvd-muted)]">{r.operator}</td>
                        <td>
                          <Link
                            to="/live-monitoring"
                            className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--cvd-gold)] text-white hover:opacity-90"
                          >
                            Live
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          VIEW 2: ENGINEER VIEW
          Focus: Defect Risk Scores (0–100), OES radical metrics, parameter drift, AI intervention
         ========================================================================= */}
      {role === 'ENGINEER' && (
        <div className="space-y-4">
          {/* Engineering KPI strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Highest Defect Risk</span>
                <ShieldAlert className="w-3.5 h-3.5 text-red-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-red-600">
                Score: 92 <span className="text-xs font-normal text-[var(--cvd-muted)]">(CVD-06)</span>
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                Band: Critical • Plastic Shear
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>OES Radical Outliers</span>
                <Activity className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-amber-600">
                CH/Hα: 1.088
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                CVD-03 • Baseline threshold: 0.65
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Dislocation Propagation</span>
                <Flame className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-amber-600">
                48% Elevated
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                CVD-03 Pocket #3 & #7
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Active Interventions</span>
                <Wrench className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-blue-600">
                2 Pending
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                MFC-1 throttle & optical purge
              </div>
            </div>
          </div>

          {/* Defect Risk Deep-Dive Table (Ranked by Risk Score) */}
          <div className="panel p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[var(--cvd-border)] pb-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-[var(--cvd-gold)]" />
                Defect Risk Scores & Physical Mechanism Breakdown (Ranked)
              </h3>
              <Link to="/defect-prediction" className="text-xs font-mono text-[var(--cvd-gold)] hover:underline flex items-center gap-1">
                Full Defect Models <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="data-table whitespace-nowrap">
                <thead>
                  <tr>
                    <th>Reactor</th>
                    <th>Model / Bay</th>
                    <th>Risk Score (0–100)</th>
                    <th>Predicted Defect Mechanism</th>
                    <th>OES CH/Hα Status</th>
                    <th>Engineering Recommendation</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {[...FLEET_REACTORS].sort((a, b) => b.riskScore - a.riskScore).map((r) => (
                    <tr key={r.id}>
                      <td>
                        <div className="font-mono font-bold text-[var(--cvd-charcoal)]">{r.id}</div>
                        <div className="text-[10px] text-[var(--cvd-muted)] font-mono">{r.runId || 'IDLE'}</div>
                      </td>
                      <td>
                        <div className="text-xs">{r.model.split(' ')[0]}</div>
                        <div className="text-[10px] text-[var(--cvd-muted)]">{r.bay}</div>
                      </td>
                      <td>
                        {r.riskScore > 0 ? (
                          <div className="flex items-center gap-1.5">
                            <span className={`font-mono font-bold text-xs ${
                              r.riskScore > 75 ? 'text-red-600' : r.riskScore > 40 ? 'text-amber-600' : 'text-emerald-600'
                            }`}>
                              {r.riskScore}
                            </span>
                            <span className={`badge text-[9px] ${
                              r.riskScore > 75 ? 'bg-red-500/10 text-red-700' : r.riskScore > 40 ? 'bg-amber-500/10 text-amber-700' : 'bg-emerald-500/10 text-emerald-700'
                            }`}>
                              {r.riskBand}
                            </span>
                          </div>
                        ) : (
                          <span className="font-mono text-xs text-[var(--cvd-muted)]">—</span>
                        )}
                      </td>
                      <td className="text-xs font-mono text-[var(--cvd-charcoal)]">
                        {r.id === 'CVD-06' && 'Irreversible Plastic Shear & Vacancy Clusters'}
                        {r.id === 'CVD-03' && 'Methane Excess → Dislocation Threading'}
                        {r.id === 'CVD-09' && 'H-alpha Depletion → Graphitic Sp2 Inclusions'}
                        {r.id === 'CVD-08' && 'Nucleation Edge Stress'}
                        {r.id === 'CVD-02' && 'Seed Pocket Micro-Scratch Propagation'}
                        {r.id === 'CVD-01' && 'Nominal Step-Flow Homoepitaxy'}
                        {r.id === 'CVD-07' && 'Nominal Step-Flow Homoepitaxy'}
                        {r.id === 'CVD-04' && 'Controlled Cooldown Regime'}
                        {(r.id === 'CVD-05' || r.id === 'CVD-10') && 'Chamber Offline / Maintenance'}
                      </td>
                      <td className="text-xs font-mono">
                        {LIVE_TELEMETRY_FEEDS[r.id] ? (
                          <span className={LIVE_TELEMETRY_FEEDS[r.id].oesRatio > 0.8 ? 'text-red-600 font-bold' : 'text-emerald-600'}>
                            {LIVE_TELEMETRY_FEEDS[r.id].oesRatio.toFixed(3)}
                          </span>
                        ) : (
                          <span className="text-[var(--cvd-muted)]">—</span>
                        )}
                      </td>
                      <td className="text-xs font-mono text-[var(--cvd-muted)]">
                        {r.id === 'CVD-06' && 'Early Termination (Salvage seed substrate)'}
                        {r.id === 'CVD-03' && 'Throttle CH4 from 17.65 to 14.85 sccm'}
                        {r.id === 'CVD-09' && 'Inspect optical port purge window'}
                        {r.id === 'CVD-02' && 'Continue standard recipe monitoring'}
                        {r.riskScore <= 25 && r.riskScore > 0 && 'Maintain baseline parameters'}
                        {r.riskScore === 0 && 'Awaiting batch loading'}
                      </td>
                      <td>
                        <Link
                          to={r.id === 'CVD-06' ? '/batch-decisions' : '/ai-recommendations'}
                          className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] text-[var(--cvd-charcoal)] hover:border-[var(--cvd-gold)]"
                        >
                          Tuning
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          VIEW 3: MANAGER VIEW
          Focus: Fleet throughput, India baseline losses, brown rates, avoided HPHT spend, ROI
         ========================================================================= */}
      {role === 'MANAGER' && (
        <div className="space-y-4">
          {/* Manager Financial & Operational Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Addressable Loss (India)</span>
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-amber-600">
                {FINANCIAL_IMPACT_METRICS.addressableAnnualLossIndia}
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                ₹590–₹1,230 Cr Industry Baseline
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Avoided HPHT Spend (MTD)</span>
                <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-emerald-600">
                ₹{(FINANCIAL_IMPACT_METRICS.hphtAvoidedMonthlyINR / 100000).toFixed(2)} Lakh
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                87 Stones Diverted from HPHT
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>As-Grown Brown Rate</span>
                <Flame className="w-3.5 h-3.5 text-red-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-red-600">
                {FINANCIAL_IMPACT_METRICS.asGrownBrownRatePercent}%
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                Target: &lt;15% Type IIa
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Plant Monthly Defect Cost</span>
                <TrendingDown className="w-3.5 h-3.5 text-red-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-red-600">
                ₹{(FINANCIAL_IMPACT_METRICS.plantMonthlyLossINR / 100000).toFixed(2)} Lakh
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                Power, gas & seed waste
              </div>
            </div>
          </div>

          {/* Executive Executive Summary Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Early Termination & Energy Salvage Ledger */}
            <div className="lg:col-span-7 panel p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--cvd-border)] pb-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                  Early Abort Cost Benefit & Energy Salvage Ledger
                </h3>
                <Link to="/financial-impact" className="text-xs font-mono text-[var(--cvd-gold)] hover:underline flex items-center gap-1">
                  Financial Models <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="space-y-3">
                <div className="p-3 rounded bg-red-500/5 border border-red-500/20 text-xs font-mono space-y-1">
                  <div className="flex justify-between font-bold text-red-600">
                    <span>Active Run At-Risk: CVD-06 (RUN-2026-105)</span>
                    <span>Elapsed: 19h / 72h</span>
                  </div>
                  <p className="text-[var(--cvd-muted)] text-[11px]">
                    Critical vacancy collapse predicted. Remaining growth cycle (53 hours) will consume ₹1,48,000 in microwave power and gas for zero-yield stone.
                  </p>
                  <div className="flex justify-between items-center pt-2 mt-1 border-t border-red-500/10">
                    <span className="font-semibold text-emerald-600">Net Early Abort Savings: ₹1,48,000</span>
                    <Link to="/batch-decisions" className="px-2.5 py-1 rounded bg-red-600 text-white font-bold text-[11px] hover:bg-red-700">
                      Authorize Early Termination
                    </Link>
                  </div>
                </div>

                <div className="p-3 rounded bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] text-xs font-mono space-y-1">
                  <div className="flex justify-between font-bold text-[var(--cvd-charcoal)]">
                    <span>HPHT Annealing Avoidance Program</span>
                    <span className="text-emerald-600">Active</span>
                  </div>
                  <p className="text-[var(--cvd-muted)] text-[11px]">
                    By in-situ correction of methane/hydrogen stoichiometry on CVD-03, stones remain Type IIa high-purity, eliminating ₹12,500/ct third-party HPHT autoclave costs.
                  </p>
                </div>
              </div>
            </div>

            {/* Fleet Capacity & Utilization Overview */}
            <div className="lg:col-span-5 panel p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--cvd-border)] pb-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-1.5">
                  <BarChart2 className="w-3.5 h-3.5 text-[var(--cvd-gold)]" />
                  Fleet Production Capacity
                </h3>
                <span className="text-xs font-mono text-[var(--cvd-muted)]">10 Total Units</span>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[var(--cvd-muted)]">Active Production Utilization</span>
                    <span className="font-bold text-[var(--cvd-charcoal)]">{((activeCount / FLEET_REACTORS.length) * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-[var(--cvd-border)] h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-600 h-full" style={{ width: `${(activeCount / FLEET_REACTORS.length) * 100}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[var(--cvd-muted)]">Chambers At-Risk (Critical + Warning)</span>
                    <span className="font-bold text-amber-600">{(((criticalCount + warningCount) / FLEET_REACTORS.length) * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-[var(--cvd-border)] h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-600 h-full" style={{ width: `${((criticalCount + warningCount) / FLEET_REACTORS.length) * 100}%` }}></div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[var(--cvd-border)] flex justify-between text-xs">
                  <span className="text-[var(--cvd-muted)]">Sites Active:</span>
                  <span className="font-bold text-[var(--cvd-charcoal)]">Surat Plant 1, Navsari Plant 2</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          VIEW 4: ALL (EXECUTIVE OVERVIEW)
          The default unified command view
         ========================================================================= */}
      {role === 'ALL' && (
        <div className="space-y-4">
          {/* KPI Overview Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Fleet Active Status</span>
                <Server className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-[var(--cvd-charcoal)]">
                {activeCount} / {FLEET_REACTORS.length} <span className="text-xs font-normal text-[var(--cvd-muted)]">Active</span>
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                {warningCount} Warning • {criticalCount} Critical
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Addressable Defect Loss (India)</span>
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-amber-600">
                {FINANCIAL_IMPACT_METRICS.addressableAnnualLossIndia}
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                L-05 Industry Baseline
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>As-Grown Brown Rate</span>
                <Flame className="w-3.5 h-3.5 text-red-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-red-600">
                {FINANCIAL_IMPACT_METRICS.asGrownBrownRatePercent}%
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                Target: &lt;15% Type IIa
              </div>
            </div>

            <div className="panel p-3">
              <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
                <span>Avoided HPHT Spend (MTD)</span>
                <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div className="text-xl font-bold font-mono mt-0.5 text-emerald-600">
                ₹{(FINANCIAL_IMPACT_METRICS.hphtAvoidedMonthlyINR / 100000).toFixed(2)} Lakh
              </div>
              <div className="text-[11px] text-[var(--cvd-muted)] font-mono mt-0.5">
                Via In-Situ Prevention
              </div>
            </div>
          </div>

          {/* Shift Handover Summary */}
          <div className="p-3 rounded-lg bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] flex flex-col md:flex-row md:items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-[var(--cvd-gold)] flex-shrink-0 mt-0.5" />
              <div>
                <strong className="text-[var(--cvd-charcoal)]">Shift Handover: {SHIFT_HANDOVER.shift} → {SHIFT_HANDOVER.handoverTo}</strong>
                <span className="text-[var(--cvd-muted)] ml-2">{SHIFT_HANDOVER.summary}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-700 dark:text-amber-400 font-bold">
                {SHIFT_HANDOVER.openAlertsCount} Open Warnings
              </span>
              <span className="px-2 py-0.5 rounded bg-red-500/10 text-red-700 dark:text-red-400 font-bold">
                {SHIFT_HANDOVER.pendingApprovalsCount} Action Required
              </span>
            </div>
          </div>

          {/* Main Grid: Fleet Status & Attention Queue */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Fleet Table (Col 7) */}
            <div className="lg:col-span-7 panel p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--cvd-border)] pb-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-[var(--cvd-gold)]" />
                  Reactor Fleet Registry & Defect Risk Score (0–100)
                </h3>
                <Link to="/live-monitoring" className="text-xs font-mono text-[var(--cvd-gold)] hover:underline flex items-center gap-1">
                  Live Traces <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="data-table whitespace-nowrap">
                  <thead>
                    <tr>
                      <th>Reactor ID</th>
                      <th>Model / Bay</th>
                      <th>Status</th>
                      <th>Growth Stage</th>
                      <th style={{ textAlign: 'right' }}>Risk (0–100)</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FLEET_REACTORS.map((r) => (
                      <tr key={r.id}>
                        <td>
                          <div className="font-mono font-bold text-[var(--cvd-charcoal)]">{r.id}</div>
                          <div className="text-[10px] text-[var(--cvd-muted)] font-mono">{r.runId || 'IDLE'}</div>
                        </td>
                        <td>
                          <div className="text-xs">{r.model.split(' ')[0]}</div>
                          <div className="text-[10px] text-[var(--cvd-muted)]">{r.bay}</div>
                        </td>
                        <td>
                          <span className={`badge ${
                            r.status === 'CRITICAL'
                              ? 'bg-red-500/10 text-red-700 dark:text-red-400 border border-red-500/20'
                              : r.status === 'WARNING'
                              ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20'
                              : r.status === 'ACTIVE'
                              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                          }`}>
                            {r.status}
                          </span>
                        </td>
                        <td className="text-xs font-mono text-[var(--cvd-muted)]">{r.stage}</td>
                        <td style={{ textAlign: 'right' }}>
                          {r.riskScore > 0 ? (
                            <span className={`font-mono font-bold text-xs ${
                              r.riskScore > 75 ? 'text-red-600' : r.riskScore > 40 ? 'text-amber-600' : 'text-emerald-600'
                            }`}>
                              {r.riskScore}
                            </span>
                          ) : (
                            <span className="font-mono text-xs text-[var(--cvd-muted)]">—</span>
                          )}
                        </td>
                        <td>
                          <Link
                            to="/defect-prediction"
                            className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] text-[var(--cvd-charcoal)] hover:border-[var(--cvd-gold)]"
                          >
                            Inspect
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Attention Queue (Col 5) */}
            <div className="lg:col-span-5 panel p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--cvd-border)] pb-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  Prioritized Attention Queue
                </h3>
                <span className="text-xs font-mono text-[var(--cvd-muted)]">{ATTENTION_QUEUE_ITEMS.length} Unresolved</span>
              </div>

              <div className="space-y-2.5">
                {ATTENTION_QUEUE_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3 rounded-lg border space-y-1.5 ${
                      item.urgency === 'CRITICAL'
                        ? 'bg-red-500/5 border-red-500/30'
                        : item.urgency === 'HIGH'
                        ? 'bg-amber-500/5 border-amber-500/30'
                        : 'bg-[var(--cvd-card-bg)] border-[var(--cvd-border)]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.2 rounded ${
                            item.urgency === 'CRITICAL' ? 'bg-red-600 text-white' : item.urgency === 'HIGH' ? 'bg-amber-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                          }`}>
                            {item.urgency}
                          </span>
                          <strong className="text-xs font-mono text-[var(--cvd-charcoal)]">{item.reactorId}</strong>
                          <span className="text-[10px] font-mono text-[var(--cvd-muted)]">{item.time}</span>
                        </div>
                        <div className="text-xs font-bold text-[var(--cvd-charcoal)] mt-0.5">{item.title}</div>
                      </div>
                      <span className="text-[10px] font-mono font-semibold text-[var(--cvd-gold)] uppercase">{item.pathway}</span>
                    </div>

                    <p className="text-xs text-[var(--cvd-muted)] font-mono leading-normal">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between pt-1.5 border-t border-[var(--cvd-border)] text-xs font-mono">
                      <span className="text-[var(--cvd-muted)] text-[11px]">Owner: {item.owner}</span>
                      <Link
                        to="/batch-decisions"
                        className="text-[11px] font-bold text-[var(--cvd-gold)] hover:underline flex items-center gap-1"
                      >
                        {item.action} <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
