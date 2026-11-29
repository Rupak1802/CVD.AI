import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Server, ShieldAlert, AlertTriangle, ArrowRight, Activity,
  DollarSign, CheckCircle2, TrendingDown, Users, Clock, Flame, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  FLEET_REACTORS, ATTENTION_QUEUE_ITEMS, SHIFT_HANDOVER,
  FINANCIAL_IMPACT_METRICS
} from '../data/cvdAiData';

export default function CVDDashboard() {
  const [role, setRole] = useState('ALL'); // ALL, OPERATOR, ENGINEER, MANAGER

  const activeCount = FLEET_REACTORS.filter(r => r.status === 'ACTIVE').length;
  const criticalCount = FLEET_REACTORS.filter(r => r.status === 'CRITICAL').length;
  const warningCount = FLEET_REACTORS.filter(r => r.status === 'WARNING').length;

  return (
    <div className="space-y-6 animate-fade-in p-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--cvd-border)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono tracking-wider font-semibold uppercase bg-amber-500/10 text-amber-600 border border-amber-500/20">
              Module 1 • CVD.AI & L-05
            </span>
            <span className="text-xs text-[var(--cvd-muted)] font-mono">Operations Command Dashboard</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--cvd-charcoal)] mt-1">
            CVD Diamond Growth Fleet Dashboard
          </h1>
          <p className="text-sm text-[var(--cvd-muted)] mt-0.5">
            Operational overview of active reactors, 0–100 Defect Risk Scores, prioritized attention queue, and financial exposure.
          </p>
        </div>

        {/* Role-Based Home Views Toggle (Module 1 Requirement) */}
        <div className="flex items-center gap-1 bg-[var(--cvd-ivory)] p-1 rounded-xl border border-[var(--cvd-border)] text-xs font-mono">
          <span className="px-2 text-[var(--cvd-muted)] flex items-center gap-1">
            <Users className="w-3.5 h-3.5" /> View:
          </span>
          {['ALL', 'OPERATOR', 'ENGINEER', 'MANAGER'].map(r => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`px-2.5 py-1 rounded-lg transition-all ${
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

      {/* KPI Overview Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15 }} className="panel p-4">
          <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
            <span>Fleet Active Status</span>
            <Server className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 text-[var(--cvd-charcoal)]">
            {activeCount} / {FLEET_REACTORS.length} <span className="text-sm font-normal text-[var(--cvd-muted)]">Active</span>
          </div>
          <div className="text-[11px] text-[var(--cvd-muted)] mt-1 font-mono">
            {warningCount} Warning • {criticalCount} Critical
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15 }} className="panel p-4">
          <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
            <span>Addressable Annual Loss (India)</span>
            <ShieldAlert className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 text-amber-600">
            {FINANCIAL_IMPACT_METRICS.addressableAnnualLossIndia}
          </div>
          <div className="text-[11px] text-[var(--cvd-muted)] mt-1 font-mono">
            L-05 Problem Statement Baseline
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15 }} className="panel p-4">
          <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
            <span>Commercial Brown Rate</span>
            <Flame className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 text-red-500">
            {FINANCIAL_IMPACT_METRICS.asGrownBrownRatePercent}%
          </div>
          <div className="text-[11px] text-[var(--cvd-muted)] mt-1 font-mono">
            Avoidable yield loss in commercial CVD
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15 }} className="panel p-4">
          <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
            <span>Avoided HPHT Spend (MTD)</span>
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 text-emerald-600">
            ₹{(FINANCIAL_IMPACT_METRICS.hphtAvoidedMonthlyINR / 100000).toFixed(2)} Lakh
          </div>
          <div className="text-[11px] text-emerald-700 mt-1 font-mono">
            Via in-situ Defect Prevention
          </div>
        </motion.div>
      </div>

      {/* Shift Handover Banner (Module 1 Advanced) */}
      <div className="p-4 rounded-xl bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-start gap-3">
          <Clock className="w-4 h-4 text-[var(--cvd-gold)] flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-[var(--cvd-charcoal)]">Shift Handover Summary: {SHIFT_HANDOVER.shift} → {SHIFT_HANDOVER.handoverTo}</strong>
            <p className="text-[var(--cvd-muted)] mt-0.5">{SHIFT_HANDOVER.summary}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-600 font-bold">
            {SHIFT_HANDOVER.openAlertsCount} Open Warnings
          </span>
          <span className="px-2.5 py-1 rounded bg-red-500/10 text-red-600 font-bold">
            {SHIFT_HANDOVER.pendingApprovalsCount} Action Pending
          </span>
        </div>
      </div>

      {/* Main Grid: Fleet Status & Attention Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Fleet List */}
        <div className="lg:col-span-7 panel p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--cvd-border)] pb-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-2">
              <Server className="w-4 h-4 text-[var(--cvd-gold)]" />
              Reactor Fleet Registry & 0–100 Defect Risk Score (L-05)
            </h3>
            <Link to="/reactors" className="text-xs font-mono text-[var(--cvd-gold)] hover:underline flex items-center gap-1">
              Live Feeds <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="data-table whitespace-nowrap w-full">
              <thead>
                <tr>
                  <th>Reactor ID</th>
                  <th>Model / Site</th>
                  <th>Status</th>
                  <th>Growth Stage</th>
                  <th style={{ textAlign: 'right' }}>Risk Score (0–100)</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {FLEET_REACTORS.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <div className="font-mono font-bold text-[var(--cvd-charcoal)]">{r.id}</div>
                      <div className="text-[10px] text-[var(--cvd-muted)] font-mono">{r.runId || 'Idle'}</div>
                    </td>
                    <td>
                      <div className="text-xs">{r.model.split(' ')[0]}</div>
                      <div className="text-[10px] text-[var(--cvd-muted)]">{r.site}</div>
                    </td>
                    <td>
                      <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${
                        r.status === 'CRITICAL'
                          ? 'bg-red-500/10 text-red-600'
                          : r.status === 'WARNING'
                          ? 'bg-amber-500/10 text-amber-600'
                          : r.status === 'ACTIVE'
                          ? 'bg-emerald-500/10 text-emerald-600'
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="text-xs font-mono text-[var(--cvd-muted)]">{r.stage}</td>
                    <td style={{ textAlign: 'right' }}>
                      {r.riskScore > 0 ? (
                        <span className={`font-mono font-bold text-sm ${
                          r.riskScore > 75 ? 'text-red-500' : r.riskScore > 40 ? 'text-amber-500' : 'text-emerald-500'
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
                        className="text-xs font-mono px-2.5 py-1 rounded bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] text-[var(--cvd-charcoal)] hover:border-[var(--cvd-gold)]"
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

        {/* Right Column: Prioritized Attention Queue (Module 1 Requirement) */}
        <div className="lg:col-span-5 panel p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--cvd-border)] pb-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Prioritized Attention Queue
            </h3>
            <span className="text-xs font-mono text-[var(--cvd-muted)]">{ATTENTION_QUEUE_ITEMS.length} Pending</span>
          </div>

          <div className="space-y-3">
            {ATTENTION_QUEUE_ITEMS.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.01 }}
                className={`p-3.5 rounded-xl border space-y-2 ${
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
                      <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                        item.urgency === 'CRITICAL' ? 'bg-red-500 text-white' : item.urgency === 'HIGH' ? 'bg-amber-500 text-white' : 'bg-gray-200 text-gray-700'
                      }`}>
                        {item.urgency}
                      </span>
                      <strong className="text-xs font-mono text-[var(--cvd-charcoal)]">{item.reactorId}</strong>
                      <span className="text-[11px] font-mono text-[var(--cvd-muted)]">{item.time}</span>
                    </div>
                    <div className="text-xs font-bold text-[var(--cvd-charcoal)] mt-1">{item.title}</div>
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-[var(--cvd-gold)] uppercase">{item.pathway}</span>
                </div>

                <p className="text-xs text-[var(--cvd-muted)] leading-relaxed font-mono">
                  {item.description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-[var(--cvd-border)] text-xs font-mono">
                  <span className="text-[var(--cvd-muted)]">Owner: {item.owner}</span>
                  <Link
                    to="/ai-decision-center"
                    className="text-[11px] font-bold text-[var(--cvd-gold)] hover:underline flex items-center gap-1"
                  >
                    {item.action} <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
