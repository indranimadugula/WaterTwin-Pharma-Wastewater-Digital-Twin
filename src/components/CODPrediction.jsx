import React, { useState } from 'react';
import { 
  Cpu, 
  Send, 
  RotateCcw, 
  Sparkles, 
  Sliders, 
  Info, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Activity,
  Layers,
  CloudRain,
  Droplets,
  Calendar
} from 'lucide-react';
import { DEFAULT_INPUT_PARAMETERS, PRESET_SCENARIOS } from '../data/mockData';
import { predictCOD } from '../services/api';

export default function CODPrediction({ onPredictionSuccess }) {
  const [formData, setFormData] = useState({ ...DEFAULT_INPUT_PARAMETERS });
  const [loading, setLoading] = useState(false);
  const [predictionResult, setPredictionResult] = useState({
    predicted_cod: 729.77,
    unit: 'mg/L (dataset COD unit)',
    model: 'Tuned Random Forest',
    isLive: false,
    source: 'Trained Baseline Model'
  });
  const [errorMsg, setErrorMsg] = useState(null);

  // Field change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value === '' ? '' : Number(value)
    }));
  };

  // Preset selector
  const handleApplyPreset = (key) => {
    if (PRESET_SCENARIOS[key]) {
      setFormData({ ...PRESET_SCENARIOS[key].data });
    }
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const result = await predictCOD(formData);
      setPredictionResult(result);
      if (onPredictionSuccess) {
        onPredictionSuccess(result, formData);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to communicate with prediction service.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({ ...DEFAULT_INPUT_PARAMETERS });
  };

  return (
    <section className="glass-panel rounded-2xl p-5 lg:p-6 border border-twin-border relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 mb-5 border-b border-twin-border/70 gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-500/40 text-cyan-300">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
              AI COD Prediction Engine
            </h2>
            <p className="text-xs text-twin-textMuted">
              Tuned Random Forest Regressor (R²: 0.727) estimating Chemical Oxygen Demand without physical latency
            </p>
          </div>
        </div>

        {/* Preset quick actions */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-[11px] text-slate-400 font-mono mr-1">Scenarios:</span>
          {Object.entries(PRESET_SCENARIOS).map(([key, s]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleApplyPreset(key)}
              className="px-2.5 py-1 rounded bg-slate-900 hover:bg-cyan-950 border border-slate-800 hover:border-cyan-700 text-slate-300 hover:text-cyan-200 transition-colors text-[11px]"
            >
              {s.name.split(' (')[0]}
            </button>
          ))}
          <button
            type="button"
            onClick={handleReset}
            className="p-1 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            title="Reset to defaults"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Prominent Returned Prediction Banner */}
      <div className="mb-6 p-4 sm:p-5 rounded-xl bg-gradient-to-r from-slate-950 via-cyan-950/40 to-slate-950 border border-cyan-500/40 shadow-glow-cyan relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-48 h-48 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Latest ML Prediction Output
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded font-mono bg-cyan-950 text-cyan-300 border border-cyan-800">
                {predictionResult.model}
              </span>
            </div>
            <div className="text-xs text-slate-300">
              Target: <span className="text-white font-medium">Chemical Oxygen Demand (COD)</span>
              <span className="mx-2 text-slate-600">•</span>
              Source: <span className="text-cyan-300 font-mono">{predictionResult.source || 'FastAPI Service'}</span>
              {predictionResult.executionTimeMs && (
                <>
                  <span className="mx-2 text-slate-600">•</span>
                  <span className="text-slate-400 font-mono text-[11px]">{predictionResult.executionTimeMs} ms</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-baseline space-x-2 bg-slate-900/90 px-4 py-2.5 rounded-xl border border-cyan-500/50">
            <span className="text-2xl sm:text-4xl font-extrabold font-mono text-white tracking-tight">
              {typeof predictionResult.predicted_cod === 'number'
                ? predictionResult.predicted_cod.toFixed(2)
                : predictionResult.predicted_cod}
            </span>
            <span className="text-xs font-mono text-cyan-300 font-semibold">
              {predictionResult.unit}
            </span>
          </div>
        </div>

        {errorMsg && (
          <div className="mt-3 p-2.5 rounded bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* 18 Inputs Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Group 1: Plant & Hydrodynamic Dynamics (3 inputs) */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
          <div className="flex items-center space-x-2 mb-3 text-xs font-semibold text-cyan-300 uppercase tracking-wider font-mono">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>1. Plant Hydraulics & Energy Grid (3 inputs)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                average_inflow <span className="text-slate-500 font-mono">(m³/unit)</span>
              </label>
              <input
                type="number"
                step="any"
                name="average_inflow"
                value={formData.average_inflow}
                onChange={handleChange}
                required
                className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                average_outflow <span className="text-slate-500 font-mono">(m³/unit)</span>
              </label>
              <input
                type="number"
                step="any"
                name="average_outflow"
                value={formData.average_outflow}
                onChange={handleChange}
                required
                className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                energy_consumption <span className="text-slate-500 font-mono">(grid kWh)</span>
              </label>
              <input
                type="number"
                step="any"
                name="energy_consumption"
                value={formData.energy_consumption}
                onChange={handleChange}
                required
                className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Group 2: Biochemical Water Parameters (3 inputs) */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
          <div className="flex items-center space-x-2 mb-3 text-xs font-semibold text-teal-300 uppercase tracking-wider font-mono">
            <Droplets className="w-3.5 h-3.5 text-teal-400" />
            <span>2. Biochemical Quality Parameters (3 inputs)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                bod <span className="text-slate-500 font-mono">(Biological O₂ Demand)</span>
              </label>
              <input
                type="number"
                step="any"
                name="bod"
                value={formData.bod}
                onChange={handleChange}
                required
                className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                ammonia <span className="text-slate-500 font-mono">(NH₃-N mg/L)</span>
              </label>
              <input
                type="number"
                step="any"
                name="ammonia"
                value={formData.ammonia}
                onChange={handleChange}
                required
                className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                total_nitrogen <span className="text-slate-500 font-mono">(TN mg/L)</span>
              </label>
              <input
                type="number"
                step="any"
                name="total_nitrogen"
                value={formData.total_nitrogen}
                onChange={handleChange}
                required
                className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Group 3: Meteorological & Climate Parameters (9 inputs) */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
          <div className="flex items-center space-x-2 mb-3 text-xs font-semibold text-sky-300 uppercase tracking-wider font-mono">
            <CloudRain className="w-3.5 h-3.5 text-sky-400" />
            <span>3. Meteorological & Ambient Conditions (9 inputs)</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <div>
              <label className="block text-[10px] font-medium text-slate-300 mb-1 truncate" title="average_temperature">
                average_temperature
              </label>
              <input
                type="number"
                step="any"
                name="average_temperature"
                value={formData.average_temperature}
                onChange={handleChange}
                required
                className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium text-slate-300 mb-1 truncate" title="maximum_temperature">
                maximum_temperature
              </label>
              <input
                type="number"
                step="any"
                name="maximum_temperature"
                value={formData.maximum_temperature}
                onChange={handleChange}
                required
                className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium text-slate-300 mb-1 truncate" title="minimum_temperature">
                minimum_temperature
              </label>
              <input
                type="number"
                step="any"
                name="minimum_temperature"
                value={formData.minimum_temperature}
                onChange={handleChange}
                required
                className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium text-slate-300 mb-1 truncate" title="atmospheric_pressure">
                atmospheric_pressure
              </label>
              <input
                type="number"
                step="any"
                name="atmospheric_pressure"
                value={formData.atmospheric_pressure}
                onChange={handleChange}
                required
                className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium text-slate-300 mb-1 truncate" title="average_humidity">
                average_humidity
              </label>
              <input
                type="number"
                step="any"
                name="average_humidity"
                value={formData.average_humidity}
                onChange={handleChange}
                required
                className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium text-slate-300 mb-1 truncate" title="total_rainfall">
                total_rainfall
              </label>
              <input
                type="number"
                step="any"
                name="total_rainfall"
                value={formData.total_rainfall}
                onChange={handleChange}
                required
                className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium text-slate-300 mb-1 truncate" title="average_visibility">
                average_visibility
              </label>
              <input
                type="number"
                step="any"
                name="average_visibility"
                value={formData.average_visibility}
                onChange={handleChange}
                required
                className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium text-slate-300 mb-1 truncate" title="average_wind_speed">
                average_wind_speed
              </label>
              <input
                type="number"
                step="any"
                name="average_wind_speed"
                value={formData.average_wind_speed}
                onChange={handleChange}
                required
                className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-medium text-slate-300 mb-1 truncate" title="maximum_wind_speed">
                maximum_wind_speed
              </label>
              <input
                type="number"
                step="any"
                name="maximum_wind_speed"
                value={formData.maximum_wind_speed}
                onChange={handleChange}
                required
                className="w-full px-2.5 py-1.5 rounded bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Group 4: Operational Timestamp (3 inputs) */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
          <div className="flex items-center space-x-2 mb-3 text-xs font-semibold text-indigo-300 uppercase tracking-wider font-mono">
            <Calendar className="w-3.5 h-3.5 text-indigo-400" />
            <span>4. Timestamp Parameters (3 inputs)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                year <span className="text-slate-500 font-mono">(YYYY)</span>
              </label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                required
                className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                month <span className="text-slate-500 font-mono">(1-12)</span>
              </label>
              <input
                type="number"
                min="1"
                max="12"
                name="month"
                value={formData.month}
                onChange={handleChange}
                required
                className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                day <span className="text-slate-500 font-mono">(1-31)</span>
              </label>
              <input
                type="number"
                min="1"
                max="31"
                name="day"
                value={formData.day}
                onChange={handleChange}
                required
                className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-2 text-xs text-twin-textMuted font-mono">
            <Info className="w-4 h-4 text-cyan-400 flex-shrink-0" />
            <span>Endpoints target: POST http://127.0.0.1:8000/predict-cod (COD is prediction target)</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-glow-cyan flex items-center space-x-2 transition-all disabled:opacity-50"
          >
            {loading ? (
              <>
                <RotateCcw className="w-4 h-4 animate-spin" />
                <span>Predicting COD...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Predict COD</span>
              </>
            )}
          </button>
        </div>

      </form>
    </section>
  );
}
