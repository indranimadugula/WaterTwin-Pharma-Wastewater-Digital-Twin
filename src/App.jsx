
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TreatmentFlow from './components/TreatmentFlow';
import DigitalTwinViewer from './components/DigitalTwinViewer';
import MonitoringCards from './components/MonitoringCards';
import CODPrediction from './components/CODPrediction';
import CODAlerts from './components/CODAlerts';
import WhatIfSimulation from './components/WhatIfSimulation';
import TrendCharts from './components/TrendCharts';
import { DEFAULT_INPUT_PARAMETERS } from './data/mockData';
import { checkBackendHealth } from './services/api';
import {
  Activity,
  Box,
  Cpu,
  GitFork,
  BarChart2,
  Bell,
  Layers
} from 'lucide-react';

export default function App() {
  // Theme state: Dark mode is the default
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('pharma-twin-theme');
      return savedTheme !== 'light';
    } catch {
      return true;
    }
  });

  // Save theme and update document styling
  useEffect(() => {
    const theme = isDarkMode ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pharma-twin-theme', theme);
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  // Global Operational State
  const [currentCOD, setCurrentCOD] = useState(729.77);
  const [codUnit, setCodUnit] = useState('mg/L');
  const [currentParams, setCurrentParams] = useState({
    ...DEFAULT_INPUT_PARAMETERS
  });
  const [isLiveAPI, setIsLiveAPI] = useState(false);
  const [activeStage, setActiveStage] = useState('aeration');
  const [alertThresholds, setAlertThresholds] = useState({
    target: 250,
    warning: 500,
    critical: 750
  });
  const [activeNavTab, setActiveNavTab] = useState('all');

  // Backend health check
  const verifyBackend = async () => {
    const isAlive = await checkBackendHealth();
    setIsLiveAPI(isAlive);
    return isAlive;
  };

  useEffect(() => {
    verifyBackend();
    const interval = setInterval(verifyBackend, 15000);
    return () => clearInterval(interval);
  }, []);

  // COD prediction handler
  const handlePredictionSuccess = (result, inputData) => {
    setCurrentCOD(result.predicted_cod);
    if (result.unit) setCodUnit(result.unit);
    setCurrentParams(inputData);
    setIsLiveAPI(result.isLive);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200 ${
        isDarkMode
          ? 'dark bg-[#070b14] text-slate-100'
          : 'light-theme bg-white text-slate-900'
      }`}
    >

      {/* 1. MAIN SCADA HEADER */}
      <Header
        currentCOD={currentCOD}
        isLiveAPI={isLiveAPI}
        onRefreshStatus={verifyBackend}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      {/* SUB-NAV QUICK SCROLL BAR */}
      <div className="sticky top-[69px] z-40 bg-[#070b14]/90 backdrop-blur-md border-b border-twin-border/50 px-4 sm:px-6 lg:px-8 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs overflow-x-auto gap-2">

          <div className="flex items-center space-x-1 sm:space-x-2">

            <button
              onClick={() => scrollToSection('section-twin')}
              className="px-2.5 py-1 rounded-md text-slate-300 hover:text-cyan-300 hover:bg-slate-900 font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <Box className="w-3.5 h-3.5 text-cyan-400" />
              <span>3D Digital Twin</span>
            </button>

            <button
              onClick={() => scrollToSection('section-flow')}
              className="px-2.5 py-1 rounded-md text-slate-300 hover:text-cyan-300 hover:bg-slate-900 font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <Layers className="w-3.5 h-3.5 text-teal-400" />
              <span>Treatment Flow</span>
            </button>

            <button
              onClick={() => scrollToSection('section-monitoring')}
              className="px-2.5 py-1 rounded-md text-slate-300 hover:text-cyan-300 hover:bg-slate-900 font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <Activity className="w-3.5 h-3.5 text-indigo-400" />
              <span>Monitoring Cards</span>
            </button>

            <button
              onClick={() => scrollToSection('section-prediction')}
              className="px-2.5 py-1 rounded-md text-slate-300 hover:text-cyan-300 hover:bg-slate-900 font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>AI COD Prediction</span>
            </button>

            <button
              onClick={() => scrollToSection('section-alerts')}
              className="px-2.5 py-1 rounded-md text-slate-300 hover:text-cyan-300 hover:bg-slate-900 font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <Bell className="w-3.5 h-3.5 text-rose-400" />
              <span>Alerts & Compliance</span>
            </button>

            <button
              onClick={() => scrollToSection('section-whatif')}
              className="px-2.5 py-1 rounded-md text-slate-300 hover:text-cyan-300 hover:bg-slate-900 font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <GitFork className="w-3.5 h-3.5 text-sky-400" />
              <span>What-If Simulation</span>
            </button>

            <button
              onClick={() => scrollToSection('section-charts')}
              className="px-2.5 py-1 rounded-md text-slate-300 hover:text-cyan-300 hover:bg-slate-900 font-medium flex items-center gap-1.5 whitespace-nowrap transition-colors"
            >
              <BarChart2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Trend Analytics</span>
            </button>

          </div>

          <div className="hidden lg:flex items-center space-x-2 font-mono text-[11px] text-slate-400">
            <span>FastAPI:</span>
            <span className={isLiveAPI ? 'text-emerald-400' : 'text-amber-400'}>
              {isLiveAPI
                ? 'http://127.0.0.1:8000 (Active)'
                : 'Standalone Simulator Mode'}
            </span>
          </div>

        </div>
      </div>

      {/* MAIN CONTENT DASHBOARD BODY */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

        {/* 2. DIGITAL TWIN 3D VIEWPORT */}
        <div id="section-twin">
          <DigitalTwinViewer currentCOD={currentCOD} />
        </div>

        {/* 3. TREATMENT PROCESS FLOW */}
        <div id="section-flow">
          <TreatmentFlow
            activeStageId={activeStage}
            onSelectStage={(id) => setActiveStage(id)}
          />
        </div>

        {/* 4. REAL-TIME MONITORING CARDS */}
        <div id="section-monitoring">
          <MonitoringCards
            currentCOD={currentCOD}
            codUnit={codUnit}
            bod={currentParams.bod}
            ammonia={currentParams.ammonia}
            totalNitrogen={currentParams.total_nitrogen}
            inflow={currentParams.average_inflow}
            outflow={currentParams.average_outflow}
            alertThreshold={alertThresholds.warning}
          />
        </div>

        {/* 5. AI COD PREDICTION ENGINE */}
        <div id="section-prediction">
          <CODPrediction
            onPredictionSuccess={handlePredictionSuccess}
          />
        </div>

        {/* 6. COD MONITORING & ALERTS */}
        <div id="section-alerts">
          <CODAlerts
            currentCOD={currentCOD}
            onThresholdChange={(t) => setAlertThresholds(t)}
          />
        </div>

        {/* 7. WHAT-IF SIMULATION */}
        <div id="section-whatif">
          <WhatIfSimulation
            currentCOD={currentCOD}
            baseParams={currentParams}
          />
        </div>

        {/* 8. TREND CHARTS */}
        <div id="section-charts">
          <TrendCharts />
        </div>

      </main>

      
      
{/* PROJECT FOOTER */}
<footer className="border-t border-twin-border/60 bg-[#050811] py-8 mt-12 text-xs text-twin-textMuted">

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="text-center space-y-2">

      <h2 className="text-lg font-bold text-slate-200">
        Pharmaceutical Wastewater Digital Twin
      </h2>

      <p className="text-slate-400">
        AI-Based Treatment Monitoring & Visualization System
      </p>

      <p className="font-semibold text-cyan-400 pt-2">
        Vignan's Institute of Information Technology
      </p>

      <p className="text-slate-400">
        Department of Artificial Intelligence & Data Science
      </p>

    </div>

    <div className="max-w-xl mx-auto mt-6 p-4 rounded-xl border border-slate-700/60 bg-slate-900/40">

      <h3 className="text-center text-sm font-bold text-cyan-400 mb-4">
        PROJECT TEAM – CONTACT DETAILS
      </h3>

      <div className="flex flex-col sm:flex-row justify-center gap-4">

        <a
          href="mailto:indranimadugula13@gmail.com"
          className="flex items-center justify-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors"
        >
          <span>✉</span>
          indranimadugula13@gmail.com
        </a>

        <a
          href="mailto:komalibishoyi@gmail.com"
          className="flex items-center justify-center gap-2 text-slate-300 hover:text-cyan-400 transition-colors"
        >
          <span>✉</span>
          komalibishoyi@gmail.com
        </a>

      </div>

    </div>

    <div className="text-center mt-6 pt-4 border-t border-slate-700/50 text-slate-500 font-mono">

      © {new Date().getFullYear()} Pharmaceutical Wastewater Digital Twin.

      <p className="mt-1">
        All Rights Reserved.
      </p>

    </div>

  </div>
</footer>
</div>
);
}






