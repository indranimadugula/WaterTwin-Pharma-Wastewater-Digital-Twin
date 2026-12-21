import React, { useState } from 'react';
import { 
  AreaChart, 
  Area, 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend, 
  ReferenceLine 
} from 'recharts';
import { 
  TrendingUp, 
  BarChart2, 
  Activity, 
  Droplets, 
  Zap, 
  Waves,
  Database,
  Calendar
} from 'lucide-react';
import { DEMO_CHART_HISTORY } from '../data/mockData';

// Custom dark SCADA tooltip component
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-3 rounded-lg bg-slate-950/95 border border-slate-700/80 shadow-2xl backdrop-blur-md text-xs font-mono">
        <p className="text-white font-bold mb-1.5 border-b border-slate-800 pb-1">{label}</p>
        {payload.map((item, index) => (
          <div key={index} className="flex items-center justify-between gap-4 py-0.5">
            <span className="flex items-center gap-1.5" style={{ color: item.color }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
              <span>{item.name}:</span>
            </span>
            <span className="text-white font-semibold">{item.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function TrendCharts({ activeTab: externalTab }) {
  const [activeTab, setActiveTab] = useState(externalTab || 'cod'); // 'cod' | 'bod' | 'tn' | 'flow' | 'all'

  return (
    <section className="glass-panel rounded-2xl p-5 lg:p-6 border border-twin-border relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-twin-border/70 gap-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400">
            <BarChart2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white tracking-wide flex items-center gap-2">
              Temporal Dynamics & Trend Analytics
            </h2>
            <p className="text-xs text-twin-textMuted">
              Historical trends across 12 monitoring cycles (Modular dataset in <code className="text-cyan-400">src/data/mockData.js</code>)
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('cod')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'cod' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            COD History
          </button>
          <button
            onClick={() => setActiveTab('bod')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'bod' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            BOD Trend
          </button>
          <button
            onClick={() => setActiveTab('tn')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'tn' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Total Nitrogen
          </button>
          <button
            onClick={() => setActiveTab('flow')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'flow' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Inflow vs Outflow
          </button>
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              activeTab === 'all' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            View All 4 Grid
          </button>
        </div>
      </div>

      {/* Grid of Charts or Single Focused View */}
      <div className={`grid gap-6 ${activeTab === 'all' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
        
        {/* CHART 1: COD History */}
        {(activeTab === 'cod' || activeTab === 'all') && (
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-semibold text-white">COD History vs Target Discharge Margin</h3>
              </div>
              <span className="text-[11px] font-mono text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-800">
                Target: 250 mg/L
              </span>
            </div>

            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DEMO_CHART_HISTORY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="codGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[200, 950]} />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine y={250} stroke="#10b981" strokeDasharray="4 4" label={{ value: 'Target 250 mg/L', fill: '#10b981', fontSize: 10, position: 'top' }} />
                  <Area type="monotone" dataKey="cod" name="Predicted COD (mg/L)" stroke="#06b6d4" strokeWidth={2.5} fillOpacity={1} fill="url(#codGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[11px] text-slate-400 mt-2 font-mono">
              Evaluates biological oxidation resilience over cyclic high-load and recovery periods.
            </p>
          </div>
        )}

        {/* CHART 2: BOD Trend */}
        {(activeTab === 'bod' || activeTab === 'all') && (
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Droplets className="w-4 h-4 text-teal-400" />
                <h3 className="text-sm font-semibold text-white">Biological Oxygen Demand (BOD) Trend</h3>
              </div>
              <span className="text-[11px] font-mono text-teal-300 bg-teal-950/80 px-2 py-0.5 rounded border border-teal-800">
                Mean: ~375 mg/L
              </span>
            </div>

            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={DEMO_CHART_HISTORY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="bodGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[300, 460]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="bod" name="BOD (mg/L)" stroke="#14b8a6" strokeWidth={2.5} fillOpacity={1} fill="url(#bodGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[11px] text-slate-400 mt-2 font-mono">
              Indicates biodegradable organic substrate fed to the Aeration Tank microbial biomass.
            </p>
          </div>
        )}

        {/* CHART 3: Total Nitrogen & Ammonia */}
        {(activeTab === 'tn' || activeTab === 'all') && (
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Zap className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-semibold text-white">Total Nitrogen (TN) & Ammonia Dynamics</h3>
              </div>
              <span className="text-[11px] font-mono text-blue-300 bg-blue-950/80 px-2 py-0.5 rounded border border-blue-800">
                Nitrification Stage
              </span>
            </div>

            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={DEMO_CHART_HISTORY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[15, 75]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
                  <Line type="monotone" dataKey="tn" name="Total Nitrogen (mg/L)" stroke="#38bdf8" strokeWidth={2.5} dot={{ r: 3 }} />
                  <Line type="monotone" dataKey="ammonia" name="Ammonia NH₃-N (mg/L)" stroke="#a855f7" strokeWidth={2} strokeDasharray="4 4" dot={{ r: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[11px] text-slate-400 mt-2 font-mono">
              Correlates inorganic nutrient load with cellular growth rates in biological tanks.
            </p>
          </div>
        )}

        {/* CHART 4: Inflow vs Outflow */}
        {(activeTab === 'flow' || activeTab === 'all') && (
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Waves className="w-4 h-4 text-sky-400" />
                <h3 className="text-sm font-semibold text-white">Inflow vs Outflow Hydraulic Equilibrium</h3>
              </div>
              <span className="text-[11px] font-mono text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                Mass Balance OK
              </span>
            </div>

            <div className="h-64 sm:h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEMO_CHART_HISTORY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="day" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={[2.0, 3.8]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 11, paddingTop: 6 }} />
                  <Bar dataKey="inflow" name="Inflow Rate (m³/unit)" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="outflow" name="Outflow Rate (m³/unit)" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[11px] text-slate-400 mt-2 font-mono">
              Ensures Equalization Tank buffering maintains steady discharge throughput without flooding downstream units.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
