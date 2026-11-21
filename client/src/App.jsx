import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, Search, Bell } from 'lucide-react';
import Sidebar from './components/Sidebar';

// ── Existing pages ──────────────────────────────────────────────────────────
import Dashboard            from './pages/Dashboard';
import Reactors             from './pages/Reactors';
import Recommendations      from './pages/Recommendations';
import Forecasting          from './pages/Forecasting';
import Anomalies            from './pages/Anomalies';
import Simulator            from './pages/Simulator';
import Reports              from './pages/Reports';
import Settings             from './pages/Settings';

// ── Phase 1 new pages ───────────────────────────────────────────────────────
import EnergyAnalytics         from './pages/EnergyAnalytics';
import ProductionIntelligence  from './pages/ProductionIntelligence';
import DigitalTwin             from './pages/DigitalTwin';
import PredictiveMaintenance   from './pages/PredictiveMaintenance';
import QualityIntelligence     from './pages/QualityIntelligence';
import CostIntelligence        from './pages/CostIntelligence';
import SustainabilityDashboard from './pages/SustainabilityDashboard';
import AlertCenter             from './pages/AlertCenter';
import AICopilot               from './pages/AICopilot';
import Benchmarking            from './pages/Benchmarking';

// ── Phase 2 new pages ───────────────────────────────────────────────────────
import EnergyOptimizationEngine from './pages/EnergyOptimizationEngine';
import EnergySavingsTracker     from './pages/EnergySavingsTracker';
import MarginIntelligence       from './pages/MarginIntelligence';
import BatchAnalytics           from './pages/BatchAnalytics';
import RootCauseAnalysis        from './pages/RootCauseAnalysis';
import ProcessOptimization      from './pages/ProcessOptimization';
import ProductionScheduling     from './pages/ProductionScheduling';
import AIDecisionCenter         from './pages/AIDecisionCenter';

// Restore saved theme
const saved = localStorage.getItem('theme');
if (saved === 'dark') document.documentElement.classList.add('dark');

function TopBar({ onMenuClick }) {
  return (
    <div className="topbar-shell">
      <button className="md:hidden" onClick={onMenuClick}
        style={{ color: 'var(--cvd-charcoal)', padding: 6, marginRight: 2, background:'none', border:'none', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}
        aria-label="Open navigation">
        <Menu style={{ width: 20, height: 20 }} />
      </button>
      <div className="topbar-input-box">
        <Search style={{ width: 14, height: 14, color: 'var(--cvd-muted)', flexShrink: 0 }} />
        <input type="text" placeholder="Search modules, reactors…" style={{
          flex: 1, border: 'none', background: 'transparent', outline: 'none',
          fontSize: 13, color: 'var(--cvd-charcoal)', letterSpacing: '-0.01em',
          minWidth: 0,
        }} />
      </div>
      <div style={{ flex: 1 }} className="hidden sm:block" />
      <button className="topbar-btn" aria-label="Notifications">
        <Bell style={{ width: 15, height: 15 }} />
        <span style={{
          position: 'absolute', top: 7, right: 7, width: 6, height: 6,
          borderRadius: '50%', background: 'var(--cvd-gold)', border: '1.5px solid var(--cvd-bg)',
        }} />
      </button>
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      {mobileMenuOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 40 }}
          className="md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}
      <div style={{ width: 232, flexShrink: 0 }}
        className={`fixed inset-y-0 left-0 z-50 w-[232px] transform transition-transform duration-200 ease-out md:relative md:translate-x-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar onClose={() => setMobileMenuOpen(false)} />
      </div>
      <main className="workspace relative">
        <TopBar onMenuClick={() => setMobileMenuOpen(true)} />
        <div className="workspace-scroll">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* ── Existing ── */}
            <Route path="/dashboard"                element={<Dashboard />} />
            <Route path="/reactors"                 element={<Reactors />} />
            <Route path="/recommendations"          element={<Recommendations />} />
            <Route path="/forecasting"              element={<Forecasting />} />
            <Route path="/anomalies"                element={<Anomalies />} />
            <Route path="/simulator"                element={<Simulator />} />
            <Route path="/reports"                  element={<Reports />} />
            <Route path="/settings"                 element={<Settings />} />

            {/* ── Phase 1 ── */}
            <Route path="/energy-analytics"         element={<EnergyAnalytics />} />
            <Route path="/production-intelligence"  element={<ProductionIntelligence />} />
            <Route path="/digital-twin"             element={<DigitalTwin />} />
            <Route path="/predictive-maintenance"   element={<PredictiveMaintenance />} />
            <Route path="/quality-intelligence"     element={<QualityIntelligence />} />
            <Route path="/cost-intelligence"        element={<CostIntelligence />} />
            <Route path="/sustainability-dashboard" element={<SustainabilityDashboard />} />
            <Route path="/alert-center"             element={<AlertCenter />} />
            <Route path="/ai-copilot"               element={<AICopilot />} />
            <Route path="/benchmarking"             element={<Benchmarking />} />

            {/* ── Phase 2 ── */}
            <Route path="/energy-optimization"      element={<EnergyOptimizationEngine />} />
            <Route path="/energy-savings"           element={<EnergySavingsTracker />} />
            <Route path="/margin-intelligence"      element={<MarginIntelligence />} />
            <Route path="/batch-analytics"          element={<BatchAnalytics />} />
            <Route path="/root-cause-analysis"      element={<RootCauseAnalysis />} />
            <Route path="/process-optimization"     element={<ProcessOptimization />} />
            <Route path="/production-scheduling"    element={<ProductionScheduling />} />
            <Route path="/ai-decision-center"       element={<AIDecisionCenter />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
