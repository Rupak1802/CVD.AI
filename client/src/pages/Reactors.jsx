import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Activity, Gauge, Wind, Zap, Flame, ShieldAlert,
  ArrowRight, CheckCircle2, Clock, Cpu, RefreshCw, AlertTriangle
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { FLEET_REACTORS, LIVE_TELEMETRY_FEEDS } from '../data/cvdAiData';

const LIVE_TRACE = Array.from({ length: 24 }, (_, i) => ({
  time: `${String(10 + Math.floor(i / 2)).padStart(2, '0')}:${(i % 2) * 30}:00`,
  temp: 915 + Math.sin(i / 2) * 4,
  pressure: 140.2 + Math.cos(i / 3) * 1.5,
  power: 5.82 + Math.sin(i / 4) * 0.08,
  ratio: 0.050 + Math.sin(i / 2) * 0.001,
  oesRatio: 0.658 + Math.cos(i / 3) * 0.02,
}));

export default function LiveMonitoring() {
  const [selectedReactor, setSelectedReactor] = useState('CVD-01');

  // Fallback if reactor isn't populated
  const defaultTele = {
    temperature: 915.0,
    chamberPressure: 140.0,
    microwavePower: 5.80,
    reflectedPower: 0.12,
    ch4Flow: 15.0,
    h2Flow: 300.0,
    gasRatio: 0.050,
    oesChEmission: 430.0,
    oesHalphaEmission: 656.0,
    oesRatio: 0.655,
    plasmaImpedance: 48.0,
    pipelineHealth: 'Optimal (100 Hz cadence)',
    sensorHealth: 'All Normal',
    inWindowCompliance: 98.5,
    edgeBuffered: false,
  };

  const telemetry = LIVE_TELEMETRY_FEEDS[selectedReactor] || defaultTele;
  const currentReactorMeta = FLEET_REACTORS.find(r => r.id === selectedReactor) || FLEET_REACTORS[0];

  return (
    <div className="space-y-6 animate-fade-in p-6">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--cvd-border)] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded text-[11px] font-mono tracking-wider font-semibold uppercase bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
              Module 2 • CVD.AI & L-05
            </span>
            <span className="text-xs text-[var(--cvd-muted)] font-mono">Live Telemetry & OES Spectrometry</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--cvd-charcoal)] mt-1">
            Real-Time Reactor Live Monitoring
          </h1>
          <p className="text-sm text-[var(--cvd-muted)] mt-0.5">
            Measured physical telemetry: temperature, chamber pressure, gas stoichiometry, microwave power, and OES $CH/H_\alpha$ emission ratios.
          </p>
        </div>

        {/* Reactor Selector */}
        <div className="flex items-center gap-1.5 bg-[var(--cvd-ivory)] p-1.5 rounded-xl border border-[var(--cvd-border)] flex-wrap">
          <span className="text-xs font-mono text-[var(--cvd-muted)] px-2">Select Reactor:</span>
          {FLEET_REACTORS.slice(0, 6).map(r => (
            <button
              key={r.id}
              onClick={() => setSelectedReactor(r.id)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all ${
                selectedReactor === r.id
                  ? 'bg-[var(--cvd-gold)] text-white shadow-sm'
                  : 'text-[var(--cvd-charcoal)] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              {r.id}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Measured Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Pyrometer Temp */}
        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15 }} className="panel p-4">
          <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
            <span>Substrate Temp (T_sub)</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 text-[var(--cvd-charcoal)]">
            {telemetry.temperature}°C
          </div>
          <div className="text-[11px] text-[var(--cvd-muted)] mt-1 font-mono">
            Tolerance: 900–930°C
          </div>
        </motion.div>

        {/* Pressure */}
        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15 }} className="panel p-4">
          <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
            <span>Chamber Pressure</span>
            <Gauge className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 text-[var(--cvd-charcoal)]">
            {telemetry.chamberPressure} <span className="text-sm font-normal text-[var(--cvd-muted)]">Torr</span>
          </div>
          <div className="text-[11px] text-[var(--cvd-muted)] mt-1 font-mono">
            Baratron Capacitance
          </div>
        </motion.div>

        {/* Microwave Power */}
        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15 }} className="panel p-4">
          <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
            <span>Microwave Power (P_mw)</span>
            <Zap className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 text-[var(--cvd-charcoal)]">
            {telemetry.microwavePower} <span className="text-sm font-normal text-[var(--cvd-muted)]">kW</span>
          </div>
          <div className="text-[11px] text-amber-600 mt-1 font-mono">
            Reflected P_ref: {telemetry.reflectedPower} kW
          </div>
        </motion.div>

        {/* Gas Ratio */}
        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15 }} className="panel p-4">
          <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
            <span>CH4 / H2 Ratio</span>
            <Wind className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 text-[var(--cvd-charcoal)]">
            {telemetry.gasRatio}
          </div>
          <div className="text-[11px] text-[var(--cvd-muted)] mt-1 font-mono">
            {telemetry.ch4Flow} / {telemetry.h2Flow} sccm
          </div>
        </motion.div>

        {/* OES Ratio (L-05) */}
        <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.15 }} className="panel p-4">
          <div className="flex items-center justify-between text-xs text-[var(--cvd-muted)] font-mono">
            <span>OES CH/Hα (L-05)</span>
            <Activity className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold font-mono mt-1 text-indigo-600">
            {telemetry.oesRatio}
          </div>
          <div className="text-[11px] text-[var(--cvd-muted)] mt-1 font-mono">
            Spectrometer 431/656nm
          </div>
        </motion.div>
      </div>

      {/* Live & Historical Trace Viewer */}
      <div className="panel p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--cvd-border)] pb-3">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--cvd-charcoal)] font-mono flex items-center gap-2">
              <Activity className="w-4 h-4 text-[var(--cvd-gold)]" />
              Live Sensor & Spectrometry Traces ({selectedReactor} • {currentReactorMeta.runId || 'Idle'})
            </h3>
            <span className="text-xs text-[var(--cvd-muted)] font-mono">
              Pipeline Health: {telemetry.pipelineHealth} • Sensor Health: {telemetry.sensorHealth}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[var(--cvd-muted)]">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>100 Hz Ingestion Stream Active</span>
          </div>
        </div>

        <div style={{ height: 280, width: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={LIVE_TRACE} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="liveTempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#b8935a" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#b8935a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--cvd-border)" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--cvd-muted)' }} />
              <YAxis domain={[900, 930]} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--cvd-muted)' }} unit="°C" />
              <Tooltip
                contentStyle={{
                  background: 'var(--cvd-bg)',
                  border: '1px solid var(--cvd-border)',
                  borderRadius: 8,
                  fontSize: 12,
                  fontFamily: 'var(--font-mono)'
                }}
              />
              <Area type="monotone" dataKey="temp" name="Pyrometer Substrate Temp (°C)" stroke="#b8935a" strokeWidth={2} fill="url(#liveTempGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Growth Window Compliance Strip */}
        <div className="p-4 rounded-xl bg-[var(--cvd-ivory)] border border-[var(--cvd-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span className="text-[var(--cvd-charcoal)] font-semibold">Growth Window Compliance: {telemetry.inWindowCompliance}%</span>
            <span className="text-[var(--cvd-muted)]">(Excursion tolerance &lt; 2%)</span>
          </div>
          <div className="text-[var(--cvd-muted)]">
            Edge Buffering: <strong className={telemetry.edgeBuffered ? 'text-amber-500' : 'text-emerald-500'}>{telemetry.edgeBuffered ? 'SYNCHRONIZING' : 'ONLINE (CONNECTED)'}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
