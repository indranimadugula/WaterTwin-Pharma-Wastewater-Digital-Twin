import React, { useState, useEffect } from 'react';
import { 
  GitFork, 
  RotateCcw, 
  Play, 
  ArrowRight, 
  TrendingUp, 
  TrendingDown, 
  Sliders, 
  Zap, 
  Activity,
  Layers,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { DEFAULT_INPUT_PARAMETERS } from '../data/mockData';
import { predictCOD } from '../services/api';

export default function WhatIfSimulation({ currentCOD = 729.77, baseParams = DEFAULT_INPUT_PARAMETERS }) {
  // 5 What-If levers: BOD, Ammonia, Total Nitrogen, Inflow, Temperature
  const [simParams, setSimParams] = useState({
    bod: baseParams.bod || 365.0,
    ammonia: baseParams.ammonia || 27.0,
    total_nitrogen: baseParams.total_nitrogen || 60.38,
    average_inflow: baseParams.average_inflow || 2.59,
    average_temperature: baseParams.average_temperature || 19.3
  });

  const [simulatedCOD, setSimulatedCOD] = useState(currentCOD);
  const [isSimulating, setIsSimulating] = useState(false);
  const [lastExecutedParams, setLastExecutedParams] = useState({ ...simParams });

  // Update levers when baseParams changes
  useEffect(() => {
    setSimParams({
      bod: baseParams.bod || 365.0,
      ammonia: baseParams.ammonia || 27.0,
      total_nitrogen: baseParams.total_nitrogen || 60.38,
      average_inflow: baseParams.average_inflow || 2.59,
      average_temperature: baseParams.average_temperature || 19.3
    });
  }, [baseParams]);

  const handleSliderChange = (key, value) => {
    setSimParams((prev) => ({
      ...prev,
      [key]: parseFloat(value)
    }));
  };

  const runSimulation = async () => {
    setIsSimulating(true);

    // Merge baseline with the 5 simulated parameters
    const fullSimPayload = {
      ...baseParams,
      bod: simParams.bod,
      ammonia: simParams.ammonia,
      total_nitrogen: simParams.total_nitrogen,
      average_inflow: simParams.average_inflow,
      average_temperature: simParams.average_temperature
    };

    try {
      const response = await predictCOD(fullSimPayload);
      setSimulatedCOD(response.predicted_cod);
      setLastExecutedParams({ ...simParams });
    } catch (err) {
      console.error('What-If simulation prediction failed:', err);
    } finally {
      setIsSimulating(false);
    }
  };

  const handleResetToCurrent = () => {
    const reset = {
      bod: baseParams.bod || 365.0,
      ammonia: baseParams.ammonia || 27.0,
      total_nitrogen: baseParams.total_nitrogen || 60.38,
      average_inflow: baseParams.average_inflow || 2.59,
      average_temperature: baseParams.average_temperature || 19.3
    };
    setSimParams(reset);
    setSimulatedCOD(currentCOD);
  };

  // Delta calculations
  const deltaCOD = simulatedCOD - currentCOD;
  const pctChange = currentCOD > 0 ? ((deltaCOD / currentCOD) * 100).toFixed(1) : '0.0';
  const isImproved = deltaCOD < 0; // Lower COD in wastewater is generally better

  return (
    <section className="glass-panel rounded-2xl p-5 lg:p-6 border border-twin-border relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-twin-border/70 gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <GitFork className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
              What-If Simulation
            </h2>
            <p className="text-xs text-twin-textMuted">
              Counterfactual operational scenario testing via FastAPI prediction endpoint
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <button
            type="button"
            onClick={handleResetToCurrent}
            className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Levers</span>
          </button>
          <button
            type="button"
            onClick={runSimulation}
            disabled={isSimulating}
            className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-bold hover:brightness-110 flex items-center gap-1.5 transition-all shadow-glow-cyan"
          >
            {isSimulating ? (
              <>
                <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                <span>Simulating...</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Execute Simulation</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Comparison Scoreboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        
        {/* Card 1: Current Predicted COD */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
          <span className="text-xs text-twin-textMuted font-mono uppercase tracking-wider">
            Current Predicted COD
          </span>
          <div className="my-2">
            <span className="text-3xl font-extrabold font-mono text-white tracking-tight">
              {typeof currentCOD === 'number' ? currentCOD.toFixed(2) : currentCOD}
            </span>
            <span className="text-xs font-mono text-slate-400 ml-1.5">mg/L</span>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">
            Plant Baseline State
          </span>
        </div>

        {/* Card 2: Simulated Predicted COD */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-cyan-500/50 flex flex-col justify-between shadow-glow-cyan">
          <div className="flex items-center justify-between">
            <span className="text-xs text-cyan-400 font-mono uppercase tracking-wider font-semibold">
              Simulated Predicted COD
            </span>
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="my-2">
            <span className="text-3xl font-extrabold font-mono text-cyan-300 tracking-tight">
              {typeof simulatedCOD === 'number' ? simulatedCOD.toFixed(2) : simulatedCOD}
            </span>
            <span className="text-xs font-mono text-cyan-400 ml-1.5">mg/L</span>
          </div>
          <span className="text-[11px] text-cyan-400/80 font-mono">
            FastAPI Endpoint Computed
          </span>
        </div>

        {/* Card 3: Delta Impact Analysis */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between">
          <span className="text-xs text-twin-textMuted font-mono uppercase tracking-wider">
            Predicted Variance (Δ)
          </span>
          <div className="my-2 flex items-baseline space-x-2">
            <span className={`text-3xl font-extrabold font-mono ${isImproved ? 'text-emerald-400' : deltaCOD > 0 ? 'text-rose-400' : 'text-slate-200'}`}>
              {deltaCOD > 0 ? `+${deltaCOD.toFixed(2)}` : deltaCOD.toFixed(2)}
            </span>
            <span className={`text-xs font-mono font-semibold ${isImproved ? 'text-emerald-400' : 'text-rose-400'}`}>
              ({deltaCOD > 0 ? `+${pctChange}%` : `${pctChange}%`})
            </span>
          </div>
          <div className="flex items-center text-[11px] font-mono">
            {isImproved ? (
              <span className="text-emerald-400 flex items-center gap-1">
                <TrendingDown className="w-3.5 h-3.5" />
                Pollutant Load Reduced
              </span>
            ) : deltaCOD > 0 ? (
              <span className="text-rose-400 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                Higher Organic Burden
              </span>
            ) : (
              <span className="text-slate-400">Identical to Baseline</span>
            )}
          </div>
        </div>

      </div>

      {/* 5 Modifiable Sliders */}
      <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-300 uppercase tracking-wider font-mono">
          <Sliders className="w-3.5 h-3.5 text-cyan-400" />
          <span>Interactive Scenario Levers (5 Target Variables)</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Lever 1: BOD */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-medium">BOD (Biological Oxygen Demand)</span>
              <span className="font-mono text-cyan-300 font-bold">{simParams.bod} mg/L</span>
            </div>
            <input
              type="range"
              min="150"
              max="650"
              step="5"
              value={simParams.bod}
              onChange={(e) => handleSliderChange('bod', e.target.value)}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>150 mg/L (Low)</span>
              <span>650 mg/L (High Shock)</span>
            </div>
          </div>

          {/* Lever 2: Ammonia */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-medium">Ammonia (NH₃-N)</span>
              <span className="font-mono text-teal-300 font-bold">{simParams.ammonia} mg/L</span>
            </div>
            <input
              type="range"
              min="5"
              max="70"
              step="1"
              value={simParams.ammonia}
              onChange={(e) => handleSliderChange('ammonia', e.target.value)}
              className="w-full accent-teal-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>5 mg/L (Polished)</span>
              <span>70 mg/L (Concentrated)</span>
            </div>
          </div>

          {/* Lever 3: Total Nitrogen */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-medium">Total Nitrogen (TN)</span>
              <span className="font-mono text-blue-300 font-bold">{simParams.total_nitrogen} mg/L</span>
            </div>
            <input
              type="range"
              min="20"
              max="110"
              step="1"
              value={simParams.total_nitrogen}
              onChange={(e) => handleSliderChange('total_nitrogen', e.target.value)}
              className="w-full accent-blue-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>20 mg/L</span>
              <span>110 mg/L</span>
            </div>
          </div>

          {/* Lever 4: Inflow */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-medium">Average Inflow Rate</span>
              <span className="font-mono text-indigo-300 font-bold">{simParams.average_inflow} m³/unit</span>
            </div>
            <input
              type="range"
              min="1.0"
              max="5.5"
              step="0.05"
              value={simParams.average_inflow}
              onChange={(e) => handleSliderChange('average_inflow', e.target.value)}
              className="w-full accent-indigo-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>1.0 m³/unit (Downtime)</span>
              <span>5.5 m³/unit (Peak Hydraulic)</span>
            </div>
          </div>

          {/* Lever 5: Temperature */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-300 font-medium">Average Temperature</span>
              <span className="font-mono text-emerald-300 font-bold">{simParams.average_temperature} °C</span>
            </div>
            <input
              type="range"
              min="5"
              max="40"
              step="0.5"
              value={simParams.average_temperature}
              onChange={(e) => handleSliderChange('average_temperature', e.target.value)}
              className="w-full accent-emerald-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>5 °C (Winter kinetics)</span>
              <span>40 °C (Summer peak)</span>
            </div>
          </div>

          {/* Simulation Hint & Trigger */}
          <div className="flex flex-col justify-center p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-xs">
            <div className="flex items-center space-x-2 text-cyan-300 mb-1 font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Real-Time Estimation</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-2">
              Move any slider above and click "Execute Simulation" to evaluate the impact on effluent COD.
            </p>
            <button
              onClick={runSimulation}
              disabled={isSimulating}
              className="w-full py-1.5 rounded bg-cyan-950 hover:bg-cyan-900 border border-cyan-800 text-cyan-300 font-semibold text-xs transition-colors"
            >
              Re-Calculate Predicted COD
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
