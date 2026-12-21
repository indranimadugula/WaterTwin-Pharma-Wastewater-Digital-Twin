import React, { useState } from 'react';
import { TREATMENT_STAGES } from '../data/mockData';
import { 
  ArrowRight, 
  Droplets, 
  Gauge, 
  Wind, 
  Filter, 
  Database, 
  CheckCircle, 
  Info,
  Waves,
  Sparkles
} from 'lucide-react';

const STAGE_ICONS = {
  influent: Droplets,
  equalization: Database,
  neutralization: Gauge,
  aeration: Wind,
  filtration: Filter,
  treated_storage: Database,
  cleaner_water: Waves
};

export default function TreatmentFlow({ activeStageId, onSelectStage }) {
  const [selectedStage, setSelectedStage] = useState(activeStageId || 'aeration');

  const handleSelect = (stage) => {
    setSelectedStage(stage.id);
    if (onSelectStage) onSelectStage(stage.id);
  };

  const currentDetails = TREATMENT_STAGES.find((s) => s.id === selectedStage) || TREATMENT_STAGES[3];

  return (
    <section className="glass-panel rounded-2xl p-5 lg:p-6 relative overflow-hidden">
      {/* Background Subtle Water Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 mb-5 border-b border-twin-border/60 gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping inline-block" />
              Treatment Process Flow
            </h2>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300 border border-slate-700">
              Flow Direction: Raw Influent → Purified Effluent
            </span>
          </div>
          <p className="text-xs text-twin-textMuted mt-1">
            End-to-end multi-barrier pharmaceutical purification train. Click any stage to inspect operational parameters.
          </p>
        </div>

        <div className="flex items-center space-x-2 self-start sm:self-auto text-xs font-mono text-twin-textMuted bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800">
          <Waves className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
          <span>Continuous Hydraulic Flow Active</span>
        </div>
      </div>

      {/* Horizontal Flow Container with Animated Pipes */}
      <div className="relative overflow-x-auto pb-4 pt-2">
        <div className="min-w-[1020px] flex items-center justify-between gap-1">
          {TREATMENT_STAGES.map((stage, index) => {
            const IconComponent = STAGE_ICONS[stage.id] || Droplets;
            const isSelected = selectedStage === stage.id;
            const isLast = index === TREATMENT_STAGES.length - 1;

            return (
              <React.Fragment key={stage.id}>
                {/* Stage Card */}
                <div
                  onClick={() => handleSelect(stage)}
                  className={`group relative flex-1 cursor-pointer transition-all duration-300 rounded-xl p-3.5 border ${
                    isSelected
                      ? 'bg-gradient-to-b from-cyan-950/70 to-slate-900/90 border-cyan-400 shadow-glow-cyan transform -translate-y-1'
                      : 'bg-slate-900/70 border-slate-800 hover:border-cyan-500/50 hover:bg-slate-900/90'
                  }`}
                >
                  {/* Stage Number Badge */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold tracking-wider px-1.5 py-0.5 rounded bg-slate-800/80 text-cyan-300 border border-slate-700/60">
                      {stage.badge}
                    </span>
                    <span 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: stage.accent }} 
                    />
                  </div>

                  {/* Icon & Title */}
                  <div className="flex items-center space-x-2.5 mb-2">
                    <div 
                      className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                        isSelected 
                          ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40' 
                          : 'bg-slate-800 text-slate-400 group-hover:text-cyan-300'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs font-semibold text-white truncate group-hover:text-cyan-200">
                        {stage.title}
                      </h3>
                      <p className="text-[10px] text-twin-textMuted truncate">
                        {stage.subtext}
                      </p>
                    </div>
                  </div>

                  {/* Live Status indicator */}
                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
                    <span className="text-slate-400 truncate">{stage.status}</span>
                    {isSelected && (
                      <span className="text-cyan-400 font-mono text-[9px] animate-pulse">ACTIVE</span>
                    )}
                  </div>
                </div>

                {/* Animated Connecting Pipe / Flow Arrow */}
                {!isLast && (
                  <div className="flex items-center justify-center px-1 flex-shrink-0 relative">
                    <svg width="34" height="20" viewBox="0 0 34 20" className="overflow-visible">
                      {/* Pipe Base Line */}
                      <path
                        d="M 0 10 L 26 10"
                        fill="none"
                        stroke="#1e2d4a"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                      {/* Animated Fluid Stream */}
                      <path
                        d="M 0 10 L 26 10"
                        fill="none"
                        stroke="#06b6d4"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="flow-active"
                      />
                      {/* Arrowhead */}
                      <polygon
                        points="24,6 32,10 24,14"
                        fill="#06b6d4"
                        className="animate-pulse"
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Selected Stage Detail Drawer / Info Panel */}
      {currentDetails && (
        <div className="mt-4 p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start space-x-3 max-w-2xl">
            <div className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 mt-0.5">
              <Info className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h4 className="text-sm font-semibold text-white">
                  Stage Insight: {currentDetails.title}
                </h4>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-900/40 text-cyan-300 border border-cyan-700/40">
                  {currentDetails.subtext}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                {currentDetails.description}
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            {currentDetails.metrics.map((m, i) => (
              <div key={i} className="flex-1 md:flex-initial px-3 py-2 rounded-lg bg-slate-950/70 border border-slate-800 text-center min-w-[130px]">
                <div className="text-[10px] text-twin-textMuted uppercase tracking-wider">{m.label}</div>
                <div className="text-xs font-mono font-bold text-cyan-300 mt-0.5">{m.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
