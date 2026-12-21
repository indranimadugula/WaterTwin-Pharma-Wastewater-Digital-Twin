import React, { useState } from 'react';
import { 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  Sliders, 
  Info, 
  ShieldCheck, 
  Bell,
  Scale,
  Flame
} from 'lucide-react';

export default function CODAlerts({ currentCOD = 729.77, onThresholdChange }) {
  // Configurable prototype thresholds
  const [targetGuidance, setTargetGuidance] = useState(250); // Prototype discharge advisory level
  const [warningThreshold, setWarningThreshold] = useState(500); // Early warning threshold
  const [criticalThreshold, setCriticalThreshold] = useState(750); // Critical shock load

  const handleTargetChange = (val) => {
    const num = Number(val);
    setTargetGuidance(num);
    if (onThresholdChange) onThresholdChange({ target: num, warning: warningThreshold, critical: criticalThreshold });
  };

  const handleWarningChange = (val) => {
    const num = Number(val);
    setWarningThreshold(num);
    if (onThresholdChange) onThresholdChange({ target: targetGuidance, warning: num, critical: criticalThreshold });
  };

  const handleCriticalChange = (val) => {
    const num = Number(val);
    setCriticalThreshold(num);
    if (onThresholdChange) onThresholdChange({ target: targetGuidance, warning: warningThreshold, critical: num });
  };

  // Determine alert category
  const getAlertStatus = () => {
    if (currentCOD > criticalThreshold) {
      return {
        level: 'Critical Organic Surge',
        type: 'critical',
        color: 'text-rose-400',
        bgColor: 'bg-rose-950/60',
        borderColor: 'border-rose-700',
        icon: Flame,
        action: 'Recommended Action: Divert effluent to Equalization emergency buffer and increase aeration blower frequency.',
        pct: Math.min(100, Math.round((currentCOD / 1000) * 100))
      };
    }
    if (currentCOD > warningThreshold) {
      return {
        level: 'Elevated Organic Burden',
        type: 'warning',
        color: 'text-amber-400',
        bgColor: 'bg-amber-950/60',
        borderColor: 'border-amber-700',
        icon: AlertTriangle,
        action: 'Recommended Action: Monitor Dissolved Oxygen (DO) in Aeration Tank; inspect upstream antibiotic production discharge.',
        pct: Math.min(100, Math.round((currentCOD / 1000) * 100))
      };
    }
    if (currentCOD > targetGuidance) {
      return {
        level: 'Moderate Treatment Progress',
        type: 'moderate',
        color: 'text-cyan-400',
        bgColor: 'bg-cyan-950/60',
        borderColor: 'border-cyan-700',
        icon: Info,
        action: 'Recommended Action: Biological degradation active. Continue routine multi-barrier clarification.',
        pct: Math.min(100, Math.round((currentCOD / 1000) * 100))
      };
    }
    return {
      level: 'Within Prototype Target Limit',
      type: 'normal',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-950/60',
      borderColor: 'border-emerald-700',
      icon: ShieldCheck,
      action: 'Recommended Action: Organic load effectively reduced. Ready for secondary filtration polishing.',
      pct: Math.min(100, Math.round((currentCOD / 1000) * 100))
    };
  };

  const alert = getAlertStatus();
  const AlertIcon = alert.icon;

  return (
    <section className="glass-panel rounded-2xl p-5 lg:p-6 border border-twin-border relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-twin-border/70 gap-2">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400">
            <Bell className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
              COD Monitoring & Dynamic Threshold Alerts
            </h2>
            <p className="text-xs text-twin-textMuted">
              Configurable operational warning bands for pharmaceutical effluent management
            </p>
          </div>
        </div>

        <div className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 self-start sm:self-auto">
          Current Est. COD: <span className="font-bold text-white">{typeof currentCOD === 'number' ? currentCOD.toFixed(1) : currentCOD} mg/L</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left Column: Live Alert Status Assessment (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className={`p-4 rounded-xl border ${alert.borderColor} ${alert.bgColor} transition-all`}>
            <div className="flex items-start space-x-3">
              <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-700 flex-shrink-0">
                <AlertIcon className={`w-5 h-5 ${alert.color}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className={`text-sm font-bold ${alert.color}`}>
                    {alert.level}
                  </h3>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-900/90 border border-slate-700 text-slate-300">
                    Est. Value: {currentCOD} mg/L
                  </span>
                </div>
                <p className="text-xs text-slate-200 mt-2 leading-relaxed">
                  {alert.action}
                </p>
              </div>
            </div>

            {/* Threshold Visual Progress Bar */}
            <div className="mt-4 pt-3 border-t border-slate-800/80">
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                <span>0 mg/L</span>
                <span className="text-emerald-400">Target ({targetGuidance})</span>
                <span className="text-amber-400">Warning ({warningThreshold})</span>
                <span className="text-rose-400">Critical ({criticalThreshold})</span>
                <span>1000 mg/L</span>
              </div>
              <div className="h-2.5 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800 relative">
                {/* Visual marker zones */}
                <div 
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, (currentCOD / 1000) * 100)}%`,
                    backgroundColor: currentCOD > criticalThreshold ? '#f43f5e' : currentCOD > warningThreshold ? '#f59e0b' : '#06b6d4'
                  }}
                />
              </div>
            </div>
          </div>

          {/* Configurable Prototype Threshold Sliders */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="flex items-center space-x-2 mb-3 text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              <span>Configurable Prototype Thresholds</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Target Guidance:</span>
                  <span className="font-mono text-emerald-400 font-bold">{targetGuidance} mg/L</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="400"
                  step="10"
                  value={targetGuidance}
                  onChange={(e) => handleTargetChange(e.target.value)}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Warning Margin:</span>
                  <span className="font-mono text-amber-400 font-bold">{warningThreshold} mg/L</span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="700"
                  step="25"
                  value={warningThreshold}
                  onChange={(e) => handleWarningChange(e.target.value)}
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-300">Critical Exceedance:</span>
                  <span className="font-mono text-rose-400 font-bold">{criticalThreshold} mg/L</span>
                </div>
                <input
                  type="range"
                  min="600"
                  max="950"
                  step="25"
                  value={criticalThreshold}
                  onChange={(e) => handleCriticalChange(e.target.value)}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: CRITICAL REGULATORY COMPLIANCE ADVISORY (5 cols) */}
        <div className="lg:col-span-5 p-4 rounded-xl bg-slate-950/90 border border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Scale className="w-4 h-4 flex-shrink-0" />
              <span>Digital Twin Advisory & Compliance Notice</span>
            </div>
            
            <p className="text-xs text-slate-300 leading-relaxed">
              This system is an engineering simulation tool. The machine learning model (Tuned Random Forest) estimates 
              <span className="text-white font-medium"> Chemical Oxygen Demand (COD)</span> to assist in continuous monitoring 
              and visualization of treatment dynamics toward cleaner treated water.
            </p>

            <div className="mt-3 p-3 rounded-lg bg-amber-950/30 border border-amber-800/40 text-[11px] text-amber-200/90 leading-normal">
              <strong>Non-Certification Disclaimer:</strong> A predicted COD value does not certify that the treated water 
              is legally safe or compliant for environmental discharge. The ML algorithm monitors physical trends; it does not physically 
              purify water or replace certified regulatory wet-chemistry lab assays.
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-twin-textMuted font-mono">
            <span>Standard: Operational Monitoring Prototype</span>
            <span className="text-slate-400">R² = 0.727</span>
          </div>
        </div>

      </div>
    </section>
  );
}
