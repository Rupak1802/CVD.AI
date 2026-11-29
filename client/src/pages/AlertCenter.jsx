import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell, AlertTriangle, ShieldAlert, CheckCircle, Volume2,
  Clock, ArrowRight, UserCheck, Filter, ShieldCheck
} from 'lucide-react';
import { EARLY_WARNING_ALERTS } from '../data/cvdAiData';

export default function EarlyWarningCenter() {
  const [alerts, setAlerts] = useState(EARLY_WARNING_ALERTS);
  const [filter, setFilter] = useState('ALL');

  const acknowledgeAlert = (id) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, acknowledgedBy: 'User (Engineer)', trend: 'Under Review' } : a));
  };

  const filtered = alerts.filter(a => filter === 'ALL' || a.severity.toUpperCase() === filter);

  return (
    <div className="space-y-6 animate-fade-in p-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--cvd-border)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono tracking-wider font-semibold uppercase bg-amber-500/10 text-amber-600 border border-amber-500/20">
              Module 4 • CVD.AI & L-05
            </span>
            <span className="text-xs text-[var(--cvd-muted)] font-mono">3–6 Hour Defect Lead-Time Radar</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--cvd-charcoal)] mt-1">
            Early Warning & Tiered Escalation
          </h1>
          <p className="text-sm text-[var(--cvd-muted)] mt-0.5">
            Detects the onset of defect-forming conditions with a 3–6 hour lead-time target, tiered escalation, and alert fatigue suppression.
          </p>
        </div>

        {/* Severity Filter */}
        <div className="flex items-center gap-1 bg-[var(--cvd-ivory)] p-1 rounded-xl border border-[var(--cvd-border)] text-xs font-mono">
          {['ALL', 'CRITICAL', 'WARNING', 'WATCH'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filter === f
                  ? 'bg-[var(--cvd-gold)] text-white font-semibold shadow-sm'
                  : 'text-[var(--cvd-charcoal)] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Target Lead-Time Benchmark Banner (L-05) */}
      <div className="panel p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-gradient-to-r from-amber-500/10 to-transparent border-l-4 border-l-amber-500 text-xs font-mono">
        <div className="flex items-center gap-3">
          <Clock className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <div>
            <strong className="text-sm text-[var(--cvd-charcoal)]">L-05 Early Warning Lead-Time Benchmark: 3–6 Hours Target</strong>
            <p className="text-[var(--cvd-muted)] mt-0.5">
              Identifies developing vacancy and dislocation patterns hours before macroscopic coloration crystallizes, providing window for intervention.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] font-bold text-amber-600">
            Avg Achieved: 4.8 Hours
          </span>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filtered.map((alert) => (
          <motion.div
            key={alert.id}
            whileHover={{ scale: 1.005 }}
            className={`panel p-6 border-l-4 space-y-4 ${
              alert.severity === 'Critical'
                ? 'border-l-red-500'
                : alert.severity === 'Warning'
                ? 'border-l-amber-500'
                : 'border-l-blue-500'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--cvd-border)] pb-3">
              <div className="flex items-center gap-2.5">
                <span className={`px-2.5 py-0.5 rounded text-[11px] font-mono font-bold uppercase ${
                  alert.severity === 'Critical' ? 'bg-red-500 text-white' : alert.severity === 'Warning' ? 'bg-amber-500 text-white' : 'bg-blue-500 text-white'
                }`}>
                  {alert.severity}
                </span>
                <span className="font-mono text-base font-bold text-[var(--cvd-charcoal)]">
                  {alert.reactorId} • {alert.runId}
                </span>
                <span className="text-xs text-[var(--cvd-muted)] font-mono">({alert.id})</span>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="text-amber-600 font-semibold">{alert.achievedLeadTime}</span>
                <span className="text-[var(--cvd-muted)]">{alert.onsetTimestamp}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-8 space-y-2">
                <div className="text-sm font-bold text-[var(--cvd-charcoal)] font-mono">
                  {alert.category}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[var(--cvd-muted)]">
                  <span>Signals Contributing:</span>
                  {alert.signals.map((sig, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] text-[var(--cvd-charcoal)]">
                      {sig}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col justify-between items-end gap-2 text-xs font-mono">
                <div className="text-right">
                  <span className="text-[var(--cvd-muted)]">Status: </span>
                  <strong className={alert.trend === 'Worsening' ? 'text-red-500' : 'text-emerald-500'}>{alert.trend}</strong>
                  {alert.escalated && (
                    <div className="text-[11px] text-red-600 font-semibold mt-0.5">
                      • Escalated to Site Supervisor
                    </div>
                  )}
                </div>

                {alert.acknowledgedBy ? (
                  <span className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 font-semibold flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5" /> Acknowledged by {alert.acknowledgedBy}
                  </span>
                ) : (
                  <button
                    onClick={() => acknowledgeAlert(alert.id)}
                    className="px-4 py-1.5 rounded-lg bg-[var(--cvd-gold)] text-white font-semibold hover:opacity-90 transition-opacity"
                  >
                    Acknowledge Alert
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
