/**
 * Mock & Historical Demo Data for Pharmaceutical Wastewater Treatment Digital Twin
 * 
 * Separated cleanly so that these datasets can be seamlessly switched to live
 * backend REST polling, WebSockets, or historical database endpoints later.
 */

// Default baseline inputs representing a real operating day from dataset
export const DEFAULT_INPUT_PARAMETERS = {
  average_outflow: 2.94,
  average_inflow: 2.59,
  energy_consumption: 175856,
  ammonia: 27.0,
  bod: 365.0,
  total_nitrogen: 60.38,
  average_temperature: 19.3,
  maximum_temperature: 25.1,
  minimum_temperature: 12.6,
  atmospheric_pressure: 0.0,
  average_humidity: 56.0,
  total_rainfall: 1.52,
  average_visibility: 10.0,
  average_wind_speed: 26.9,
  maximum_wind_speed: 53.5,
  year: 2014,
  month: 1,
  day: 1
};

// Preset scenarios for rapid testing in AI prediction & What-if simulation
export const PRESET_SCENARIOS = {
  baseline: {
    name: 'Nominal Baseline (Dataset Row 1)',
    description: 'Standard pharmaceutical plant discharge under steady operation',
    data: { ...DEFAULT_INPUT_PARAMETERS }
  },
  highLoad: {
    name: 'High Organic Shock Load',
    description: 'Elevated production batch runoff with high BOD, Ammonia, and TN',
    data: {
      ...DEFAULT_INPUT_PARAMETERS,
      average_inflow: 3.85,
      average_outflow: 3.42,
      energy_consumption: 215000,
      bod: 480.0,
      ammonia: 45.0,
      total_nitrogen: 78.5,
      average_temperature: 24.5
    }
  },
  monsoonDilution: {
    name: 'Monsoon Storm Dilution',
    description: 'High rainfall hydraulic surge with diluted organic concentrations',
    data: {
      ...DEFAULT_INPUT_PARAMETERS,
      average_inflow: 4.20,
      average_outflow: 4.10,
      total_rainfall: 32.5,
      average_humidity: 88.0,
      bod: 210.0,
      ammonia: 14.5,
      total_nitrogen: 34.0,
      average_temperature: 16.0
    }
  },
  energyOptimized: {
    name: 'Low Inflow Dry Weather',
    description: 'Reduced batch flow with lower temperature and energy grid',
    data: {
      ...DEFAULT_INPUT_PARAMETERS,
      average_inflow: 1.95,
      average_outflow: 2.10,
      energy_consumption: 142000,
      bod: 320.0,
      ammonia: 22.0,
      total_nitrogen: 51.0,
      average_temperature: 14.2
    }
  }
};

// Process Flow Stages definition
export const TREATMENT_STAGES = [
  {
    id: 'influent',
    title: 'Pharmaceutical Wastewater',
    type: 'source',
    subtext: 'Raw Industrial Influent',
    description: 'Raw effluent from synthesis & formulation lines containing solvent traces, active pharmaceutical residues, and variable organic shock loads.',
    metrics: [
      { label: 'Influent COD Range', value: '700 - 1200 mg/L' },
      { label: 'pH Variance', value: '4.5 - 9.2' }
    ],
    status: 'Active Feed',
    accent: '#f43f5e',
    badge: 'Raw Influent'
  },
  {
    id: 'equalization',
    title: 'Equalization Tank',
    type: 'tank',
    subtext: 'Hydraulic Retention & Mixing',
    description: 'Balances hydraulic flow peaks and dampens severe organic concentration surges to ensure uniform feed to downstream bio-reactors.',
    metrics: [
      { label: 'Holding Capacity', value: '4,800 m³' },
      { label: 'Retention Time', value: '18.4 hrs' }
    ],
    status: 'Nominal Agitation',
    accent: '#38bdf8',
    badge: 'Stage 01'
  },
  {
    id: 'neutralization',
    title: 'Neutralization Tank',
    type: 'tank',
    subtext: 'pH Correction & Dosing',
    description: 'Automated acid/caustic dosing loops bring acidic or basic pharmaceutical batches into the neutral 6.8–7.6 band required by microbial flora.',
    metrics: [
      { label: 'Target pH', value: '7.15' },
      { label: 'Dosing System', value: 'Automated PID' }
    ],
    status: 'Dosing Active',
    accent: '#06b6d4',
    badge: 'Stage 02'
  },
  {
    id: 'aeration',
    title: 'Aeration Tank',
    type: 'tank',
    subtext: 'Biological COD/BOD Degradation',
    description: 'Heart of the biological plant: activated sludge culture with high-rate fine-bubble diffusers oxidizes soluble organics and metabolizes COD.',
    metrics: [
      { label: 'Dissolved O₂ (DO)', value: '2.4 mg/L' },
      { label: 'MLSS', value: '3,850 mg/L' }
    ],
    status: 'Microbial Activity High',
    accent: '#14b8a6',
    badge: 'Stage 03 (Core Bio-Reactor)'
  },
  {
    id: 'filtration',
    title: 'Filtration Unit',
    type: 'unit',
    subtext: 'Multi-Media & Clarification',
    description: 'Secondary clarification, sand filtration, and micro-filtration barriers extract suspended flocs, biomass, and residual particulates.',
    metrics: [
      { label: 'Turbidity', value: '< 2.1 NTU' },
      { label: 'Filter Flux', value: '42 LMH' }
    ],
    status: 'Backwash Cycle Clean',
    accent: '#0ea5e9',
    badge: 'Stage 04'
  },
  {
    id: 'treated_storage',
    title: 'Treated Water Tank',
    type: 'tank',
    subtext: 'Effluent Buffer & Stabilization',
    description: 'Accumulates post-filtration clarified water, stabilizing discharge parameters and supplying internal plant utility recirculation.',
    metrics: [
      { label: 'Buffer Level', value: '78%' },
      { label: 'Residual Chlorine', value: '0.4 mg/L' }
    ],
    status: 'Buffer Stable',
    accent: '#10b981',
    badge: 'Stage 05'
  },
  {
    id: 'cleaner_water',
    title: 'Cleaner Treated Water',
    type: 'output',
    subtext: 'Refined Process Effluent',
    description: 'Significantly polished water characterized by lowered COD and organic burden, meeting downstream utility and environmental criteria.',
    metrics: [
      { label: 'Est. COD Reduction', value: '> 88%' },
      { label: 'Discharge Flow', value: '2.94 m³/unit' }
    ],
    status: 'Refined Stream',
    accent: '#34d399',
    badge: 'Final Stream'
  }
];

// Historical Demo Chart Data
// Day-by-day demonstration tracking
export const DEMO_CHART_HISTORY = [
  { day: 'Day 1', cod: 729.8, targetLimit: 250, bod: 365, tn: 60.4, ammonia: 27.0, inflow: 2.59, outflow: 2.94, temp: 19.3 },
  { day: 'Day 2', cod: 740.0, targetLimit: 250, bod: 370, tn: 60.0, ammonia: 25.0, inflow: 2.96, outflow: 2.94, temp: 17.1 },
  { day: 'Day 3', cod: 765.2, targetLimit: 250, bod: 390, tn: 62.1, ammonia: 31.0, inflow: 3.10, outflow: 2.93, temp: 18.0 },
  { day: 'Day 4', cod: 812.5, targetLimit: 250, bod: 405, tn: 63.8, ammonia: 35.5, inflow: 3.18, outflow: 2.93, temp: 17.5 },
  { day: 'Day 5', cod: 836.0, targetLimit: 250, bod: 418, tn: 64.5, ammonia: 42.0, inflow: 3.23, outflow: 2.93, temp: 16.8 },
  { day: 'Day 6', cod: 850.0, targetLimit: 250, bod: 430, tn: 63.0, ammonia: 36.0, inflow: 3.35, outflow: 2.93, temp: 14.6 },
  { day: 'Day 7', cod: 802.1, targetLimit: 250, bod: 395, tn: 61.2, ammonia: 33.2, inflow: 3.05, outflow: 2.91, temp: 15.8 },
  { day: 'Day 8', cod: 755.4, targetLimit: 250, bod: 372, tn: 58.7, ammonia: 28.4, inflow: 2.82, outflow: 2.90, temp: 18.2 },
  { day: 'Day 9', cod: 710.2, targetLimit: 250, bod: 350, tn: 57.0, ammonia: 24.5, inflow: 2.65, outflow: 2.88, temp: 20.4 },
  { day: 'Day 10', cod: 685.0, targetLimit: 250, bod: 335, tn: 55.2, ammonia: 22.0, inflow: 2.48, outflow: 2.85, temp: 21.0 },
  { day: 'Day 11', cod: 698.3, targetLimit: 250, bod: 342, tn: 56.4, ammonia: 23.8, inflow: 2.55, outflow: 2.87, temp: 20.1 },
  { day: 'Day 12', cod: 729.8, targetLimit: 250, bod: 365, tn: 60.4, ammonia: 27.0, inflow: 2.59, outflow: 2.94, temp: 19.3 }
];
