import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain, AlertTriangle, CheckCircle, ShieldAlert, Layers,
  Activity, Sparkles, TrendingUp, HelpCircle, Eye
} from 'lucide-react';
import { DEFECT_PREDICTIONS } from '../data/cvdAiData';

export default function DefectPrediction() {
  const [selectedModel, setSelectedModel] = useState(DEFECT_PREDICTIONS[0]);

  return (
    <div className="space-y-6 animate-fade-in p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--cvd-border)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono tracking-wider font-semibold uppercase bg-purple-500/10 text-purple-600 border border-purple-500/20">
              Module 3 & 5 • CVD.AI & L-05
            </span>
            <span className="text-xs text-[var(--cvd-muted)] font-mono">Predictive Intelligence & Risk Scoring</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--cvd-charcoal)] mt-1">
            Defect Prediction & Risk Intelligence
          </h1>
          <p className="text-sm text-[var(--cvd-muted)] mt-0.5">
            Independent vacancy cluster and dislocation models, configurable 0–100 Defect Risk Score (L-05), and explainable feature contributions.
          </p>
        </div>

        {/* Reactor Batch Selector */}
        <div className="flex items-center gap-2 bg-[var(--cvd-ivory)] p-1.5 rounded-xl border border-[var(--cvd-border)]">
          <span className="text-xs font-mono text-[var(--cvd-muted)] px-2">Active Batch:</span>
          {DEFECT_PREDICTIONS.map(m => (
            <button
              key={m.reactorId}
              onClick={() => setSelectedModel(m)}
              className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                selectedModel.reactorId === m.reactorId
                  ? 'bg-[var(--cvd-gold)] text-white font-bold shadow-sm'
                  : 'text-[var(--cvd-charcoal)] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {m.reactorId} ({m.overallRiskScore})
            </button>
          ))}
        </div>
      </div>

      {/* Main Focus: 0-100 Defect Risk Score & Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Overall Risk Score Card */}
        <div className="lg:col-span-4 panel p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--cvd-border)] pb-3">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--cvd-muted)]">
                L-05 Defect Risk Score
              </span>
              <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold ${
                selectedModel.riskBand === 'Critical'
                  ? 'bg-red-500/10 text-red-600 border border-red-500/20'
                  : selectedModel.riskBand === 'High'
                  ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
                  : 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20'
              }`}>
                {selectedModel.riskBand} Band
              </span>
            </div>

            <div className="my-6 text-center">
              <motion.div
                key={selectedModel.overallRiskScore}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className={`text-6xl font-black font-mono tracking-tight ${
                  selectedModel.overallRiskScore > 75
                    ? 'text-red-500'
                    : selectedModel.overallRiskScore > 40
                    ? 'text-amber-500'
                    : 'text-emerald-500'
                }`}
              >
                {selectedModel.overallRiskScore}
                <span className="text-2xl text-[var(--cvd-muted)] font-normal">/100</span>
              </motion.div>
              <div className="text-xs font-mono text-[var(--cvd-muted)] mt-2">
                Batch: {selectedModel.runId} • {selectedModel.growthStage}
              </div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] space-y-1.5 text-xs font-mono">
            <div className="flex justify-between">
              <span className="text-[var(--cvd-muted)]">Predicted As-Grown Color:</span>
              <strong className="text-[var(--cvd-charcoal)]">{selectedModel.predictedAsGrownColor}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--cvd-muted)]">Quality Projection:</span>
              <strong className="text-indigo-600">{selectedModel.projectedQualityRange}</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--cvd-muted)]">Model Confidence:</span>
              <strong className="text-emerald-600">{selectedModel.modelConfidence}</strong>
            </div>
          </div>
        </div>

        {/* Right: Three Separate Risk Indicators */}
        <div className="lg:col-span-8 panel p-6 space-y-5">
          <div className="border-b border-[var(--cvd-border)] pb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono">
              Separate Defect Risk Indicators (Three Classes Kept Distinct)
            </h3>
            <span className="text-xs font-mono text-[var(--cvd-muted)]">{selectedModel.modelVersion}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Vacancy Risk */}
            <div className="p-4 rounded-xl bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[var(--cvd-muted)]">Vacancy Cluster Risk</span>
                <span className="font-mono text-sm font-bold text-red-500">{selectedModel.vacancyClusterRisk}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-red-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${selectedModel.vacancyClusterRisk}%` }}
                />
              </div>
              <p className="text-[11px] text-[var(--cvd-muted)] font-mono">
                Multivacancy agglomerates driven by temperature gradients and CH4 influx.
              </p>
            </div>

            {/* Dislocation Risk */}
            <div className="p-4 rounded-xl bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[var(--cvd-muted)]">Dislocation Density</span>
                <span className="font-mono text-sm font-bold text-amber-500">{selectedModel.dislocationPropagationRisk}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${selectedModel.dislocationPropagationRisk}%` }}
                />
              </div>
              <p className="text-[11px] text-[var(--cvd-muted)] font-mono">
                Early-stage propagation from seed defects & shear strain bands.
              </p>
            </div>

            {/* Process Instability */}
            <div className="p-4 rounded-xl bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[var(--cvd-muted)]">Process Instability</span>
                <span className="font-mono text-sm font-bold text-blue-500">{selectedModel.processInstabilityRisk}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-blue-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${selectedModel.processInstabilityRisk}%` }}
                />
              </div>
              <p className="text-[11px] text-[var(--cvd-muted)] font-mono">
                Plasma ball reflected power jitter and chamber pressure drift.
              </p>
            </div>
          </div>

          {/* Explainability & Feature Contribution Breakdown */}
          <div className="border border-[var(--cvd-border)] rounded-xl p-4 bg-[var(--cvd-card-bg)] space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-2">
              <Eye className="w-4 h-4 text-purple-500" />
              Evidence Panel & Contributing Process Features (SHAP Decomposition)
            </h4>
            <div className="space-y-2">
              {selectedModel.evidence.map((ev, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--cvd-ivory)] text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[var(--cvd-charcoal)]">{ev.feature || ev.factor}:</span>
                    <span className="text-[var(--cvd-muted)]">{ev.detail}</span>
                  </div>
                  <span className="font-bold text-purple-600">+{ev.contribution}% Risk</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
