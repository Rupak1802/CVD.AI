import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain, AlertTriangle, ShieldCheck, Flame, Zap, DollarSign,
  ArrowRight, CheckCircle2, XCircle, Sliders, Layers
} from 'lucide-react';
import {
  BATCH_DECISION_PATHWAYS, EARLY_TERMINATION_TRIGGER_DATA,
  AI_RECOMMENDATIONS_LIST
} from '../data/cvdAiData';

export default function BatchDecisionCenter() {
  const [activePathway, setActivePathway] = useState('ALL');
  const [terminationApproved, setTerminationApproved] = useState(false);

  const term = EARLY_TERMINATION_TRIGGER_DATA.activeTrigger;

  return (
    <div className="space-y-6 animate-fade-in p-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--cvd-border)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono tracking-wider font-semibold uppercase bg-indigo-500/10 text-indigo-600 border border-indigo-500/20">
              Module 6 & 7 • CVD.AI & L-05
            </span>
            <span className="text-xs text-[var(--cvd-muted)] font-mono">Four Decision Pathways & Termination Governance</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--cvd-charcoal)] mt-1">
            Batch Decisions & Early Termination Engine
          </h1>
          <p className="text-sm text-[var(--cvd-muted)] mt-0.5">
            Four governed operational pathways: Continue, Monitor, Intervene, or Terminate, with automated quality-versus-energy cost calculations.
          </p>
        </div>

        {/* Safety Boundary Tag (Module 7 Requirement) */}
        <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-amber-700 max-w-sm">
          <strong>Safety Boundary:</strong> CVD.AI recommends and explains. AI does not autonomously abort runs or alter PLC registers without human sign-off.
        </div>
      </div>

      {/* Four Decision Pathways Strip (Module 7 Requirement) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {BATCH_DECISION_PATHWAYS.map((p) => (
          <motion.div
            key={p.pathway}
            whileHover={{ y: -2 }}
            className={`panel p-4 border-t-4 cursor-pointer transition-all ${
              p.pathway === 'TERMINATE'
                ? 'border-t-red-500'
                : p.pathway === 'INTERVENE'
                ? 'border-t-amber-500'
                : p.pathway === 'MONITOR'
                ? 'border-t-blue-500'
                : 'border-t-emerald-500'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-[var(--cvd-charcoal)] uppercase">{p.pathway}</span>
              <span className="px-2 py-0.5 rounded bg-[var(--cvd-ivory)] font-bold">{p.count} Batches</span>
            </div>
            <p className="text-xs text-[var(--cvd-muted)] font-mono mt-2 leading-relaxed">
              {p.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Early Termination Trigger Focus Card (L-05 Core Feature) */}
      <div className="panel p-6 border-l-4 border-l-red-500 space-y-5 bg-gradient-to-r from-red-500/5 via-transparent to-transparent">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--cvd-border)] pb-3">
          <div>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-red-500 text-white">
              Critical Action Required (L-05)
            </span>
            <h3 className="text-lg font-bold font-mono text-[var(--cvd-charcoal)] mt-1">
              Early Termination Trigger: {term.reactorId} ({term.runId})
            </h3>
            <span className="text-xs font-mono text-[var(--cvd-muted)]">
              Current Run Progress: Hour {term.elapsedHours} of {term.scheduledHours} ({term.remainingHours}h remaining)
            </span>
          </div>

          <div className="text-right">
            <span className="text-xs font-mono text-[var(--cvd-muted)]">Net Financial Savings of Abort:</span>
            <div className="text-xl font-bold font-mono text-emerald-600">
              ₹{term.netFinancialBenefitOfTerminationINR.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Trade-off Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] space-y-1">
            <span className="text-[var(--cvd-muted)]">Remaining Utility Spend</span>
            <div className="text-lg font-bold text-red-500 font-mono">
              ₹{term.totalRemainingCostINR.toLocaleString()}
            </div>
            <p className="text-[11px] text-[var(--cvd-muted)]">
              Power: ₹{term.remainingEnergyCostINR.toLocaleString()} • Gas: ₹{term.remainingGasCostINR.toLocaleString()}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] space-y-1">
            <span className="text-[var(--cvd-muted)]">Projected Crystal Salvage Value</span>
            <div className="text-lg font-bold text-amber-500 font-mono">
              ₹{term.projectedStoneValuePostHpht.toLocaleString()}
            </div>
            <p className="text-[11px] text-[var(--cvd-muted)]">
              Downgraded brown output even after ₹{term.hphtTreatmentCostINR} HPHT fee
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] space-y-1">
            <span className="text-[var(--cvd-muted)]">Decision Rationale</span>
            <p className="text-[11px] text-[var(--cvd-charcoal)] leading-relaxed font-semibold">
              Remaining utility expenditure exceeds stone salvage value by 7.4x. Terminating preserves seed plates for re-polishing.
            </p>
          </div>
        </div>

        {/* Approval Form */}
        <div className="flex items-center justify-between pt-3 border-t border-[var(--cvd-border)]">
          <span className="text-xs font-mono text-[var(--cvd-muted)]">
            Requires Lead Process Engineer Sign-off (Audited in Module 16)
          </span>

          {terminationApproved ? (
            <span className="px-4 py-2 rounded-lg bg-emerald-500/10 text-emerald-600 font-mono font-bold text-xs flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Controlled Cool-down Dispatched to PLC
            </span>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={() => setTerminationApproved(true)}
                className="px-4 py-2 rounded-lg text-xs font-mono font-bold bg-red-600 text-white hover:bg-red-700 transition-colors shadow-sm"
              >
                Approve Early Termination
              </button>
            </div>
          )}
        </div>
      </div>

      {/* AI Recommendations Queue (Module 6 Requirement) */}
      <div className="panel p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[var(--cvd-border)] pb-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-2">
            <Brain className="w-4 h-4 text-[var(--cvd-gold)]" />
            Active AI Parameter Guidance & Evidence-Based Recommendations
          </h3>
          <span className="text-xs font-mono text-[var(--cvd-muted)]">3 Recommendations</span>
        </div>

        <div className="space-y-3">
          {AI_RECOMMENDATIONS_LIST.map((rec) => (
            <div key={rec.id} className="p-4 rounded-xl bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] space-y-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-[var(--cvd-gold)] text-white">
                    {rec.priority}
                  </span>
                  <span className="font-mono font-bold text-sm text-[var(--cvd-charcoal)]">{rec.reactorId}</span>
                  <span className="text-xs font-mono text-[var(--cvd-muted)]">({rec.id})</span>
                </div>
                <span className="text-xs font-mono font-semibold text-emerald-600">{rec.expectedSavings}</span>
              </div>

              <div className="text-xs font-bold text-[var(--cvd-charcoal)] font-mono">{rec.title}</div>
              <p className="text-xs text-[var(--cvd-muted)] font-mono leading-relaxed">{rec.rationale}</p>

              <div className="p-2.5 rounded bg-white/70 dark:bg-black/20 border border-[var(--cvd-border)] text-xs font-mono space-y-1">
                <div>Bounds: <strong className="text-[var(--cvd-charcoal)]">{rec.bounds}</strong></div>
                <div>Action: <span className="text-indigo-600 font-semibold">{rec.actionSuggested}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
