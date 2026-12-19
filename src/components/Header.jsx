
import React, { useState, useEffect } from 'react';
import {
  Activity,
  Cpu,
  RefreshCw,
  Radio,
  Sparkles,
  Layers,
  Sun,
  Moon
} from 'lucide-react';

export default function Header({
  currentCOD,
  isLiveAPI,
  onRefreshStatus,
  isDarkMode,
  onToggleTheme
}) {
  const [clock, setClock] = useState(
    new Date().toLocaleTimeString()
  );
  const [backendChecking, setBackendChecking] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handlePing = async () => {
    setBackendChecking(true);

    try {
      if (onRefreshStatus) {
        await onRefreshStatus();
      }
    } finally {
      setTimeout(() => setBackendChecking(false), 600);
    }
  };

  return (
    <header className="glass-panel border-b border-twin-border/80 sticky top-0 z-50 backdrop-blur-xl">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          {/* Project Title and Branding */}
          <div className="flex items-start sm:items-center space-x-3.5">

            <div className="relative flex-shrink-0">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500 via-teal-600 to-blue-700 flex items-center justify-center shadow-lg shadow-cyan-500/20 border border-cyan-400/30">
                <Layers className="w-6 h-6 text-white" />
              </div>

              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-900 animate-pulse" />
            </div>

            <div>
              <div className="flex items-center space-x-2 flex-wrap">

                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  Pharmaceutical Wastewater Digital Twin
                </h1>

                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-mono font-semibold bg-cyan-950/80 text-cyan-300 border border-cyan-800/60">
                  v2.4-PROD
                </span>

              </div>

              <p className="text-xs sm:text-sm text-twin-textMuted tracking-wide flex items-center gap-1.5 mt-0.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                AI-Based Treatment Monitoring & Visualization System
              </p>
            </div>

          </div>

          {/* SCADA Status Indicators */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs">

            {/* System Online */}
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-800/50 text-emerald-300 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold tracking-wide">
                System Online
              </span>
            </div>

            {/* ML Model */}
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-800/50 text-cyan-300 shadow-sm">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-semibold">ML Model:</span>
              <span className="font-mono text-cyan-200">
                Tuned Random Forest
              </span>
            </div>

            {/* R2 Score */}
            <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-950/60 border border-indigo-800/50 text-indigo-300 shadow-sm">
              <Activity className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-slate-400">R² Score:</span>
              <span className="font-mono font-bold text-white text-[13px]">
                0.727
              </span>
            </div>

            {/* FastAPI Connection */}
            <button
              onClick={handlePing}
              title="Click to re-ping FastAPI backend"
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border transition-all ${
                isLiveAPI
                  ? 'bg-emerald-950/40 border-emerald-700/60 text-emerald-300 hover:bg-emerald-900/40'
                  : 'bg-amber-950/40 border-amber-700/60 text-amber-300 hover:bg-amber-900/40'
              }`}
            >
              <Radio
                className={`w-3.5 h-3.5 ${
                  backendChecking
                    ? 'animate-spin'
                    : isLiveAPI
                    ? 'text-emerald-400'
                    : 'text-amber-400'
                }`}
              />

              <span className="font-medium">
                {isLiveAPI
                  ? 'FastAPI 8000 Live'
                  : 'Offline (Sim Mode)'}
              </span>

              <RefreshCw
                className={`w-3 h-3 ml-0.5 text-slate-400 ${
                  backendChecking ? 'animate-spin' : ''
                }`}
              />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
              title={`Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode`}
              className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-twin-border bg-slate-900/70 text-cyan-300 hover:border-cyan-400 hover:bg-cyan-950/50 transition-all shadow-sm"
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="font-semibold">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-500" />
                  <span className="font-semibold">Dark Mode</span>
                </>
              )}
            </button>

            {/* Digital Twin Time */}
            <div className="hidden xl:flex items-center px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-400 font-mono text-[11px]">
              {clock}
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}
