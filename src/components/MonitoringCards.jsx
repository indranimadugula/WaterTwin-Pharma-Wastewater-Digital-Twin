import React from 'react';
import { 
  Activity, 
  Droplets, 
  Wind, 
  Zap, 
  ArrowUpRight, 
  ArrowDownRight, 
  Gauge, 
  ShieldCheck, 
  AlertTriangle,
  Waves,
  CheckCircle2
} from 'lucide-react';

export default function MonitoringCards({ 
  currentCOD = 729.77, 
  codUnit = 'mg/L',
  bod = 365.0, 
  ammonia = 27.0, 
  totalNitrogen = 60.38, 
  inflow = 2.59, 
  outflow = 2.94,
  alertThreshold = 500
}) {

  // Dynamic Treatment Status determination
  const getTreatmentStatus = () => {
    if (currentCOD > alertThreshold) {
      return {
        label: 'Organic Shock Load',
        subtext: 'High Organic Buffer Activated',
        statusColor: 'text-amber-400',
        borderColor: 'border-amber-500/50',
        bgColor: 'bg-amber-950/40',
        badge: 'Warning Load',
        icon: AlertTriangle
      };
    }
    if (currentCOD < 300) {
      return {
        label: 'High Purification',
        subtext: 'Low Organic Residuals',
        statusColor: 'text-emerald-400',
        borderColor: 'border-emerald-500/50',
        bgColor: 'bg-emerald-950/40',
        badge: 'Optimal Quality',
        icon: ShieldCheck
      };
    }
    return {
      label: 'Optimal Operation',
      subtext: 'Active Aerobic Bio-Oxidation',
      statusColor: 'text-cyan-400',
      borderColor: 'border-cyan-500/50',
      bgColor: 'bg-cyan-950/40',
      badge: 'Steady State',
      icon: CheckCircle2
    };
  };

  const treatmentStatus = getTreatmentStatus();
  const StatusIcon = treatmentStatus.icon;

  const cards = [
    {
      title: 'Predicted COD',
      value: typeof currentCOD === 'number' ? currentCOD.toFixed(1) : currentCOD,
      unit: codUnit,
      subtext: 'ML Target Estimation',
      status: currentCOD > alertThreshold ? 'High Alert' : 'Monitored',
      statusColor: currentCOD > alertThreshold ? 'text-rose-400 bg-rose-950/60 border-rose-800' : 'text-cyan-400 bg-cyan-950/60 border-cyan-800',
      icon: Activity,
      delta: '-12.4% vs Influent',
      isPositive: true,
      accentBorder: 'hover:border-cyan-400/60'
    },
    {
      title: 'Biological O₂ Demand (BOD)',
      value: bod,
      unit: 'mg/L',
      subtext: 'Biodegradable fraction',
      status: bod > 400 ? 'High' : 'Controlled',
      statusColor: bod > 400 ? 'text-amber-400 bg-amber-950/60 border-amber-800' : 'text-emerald-400 bg-emerald-950/60 border-emerald-800',
      icon: Droplets,
      delta: 'Active Aeration Feed',
      isPositive: true,
      accentBorder: 'hover:border-teal-400/60'
    },
    {
      title: 'Ammonia (NH₃-N)',
      value: ammonia,
      unit: 'mg/L',
      subtext: 'Inorganic nitrogen pool',
      status: ammonia > 35 ? 'Elevated' : 'Stable',
      statusColor: ammonia > 35 ? 'text-amber-400 bg-amber-950/60 border-amber-800' : 'text-cyan-400 bg-cyan-950/60 border-cyan-800',
      icon: Wind,
      delta: 'Nitrification Stage',
      isPositive: true,
      accentBorder: 'hover:border-blue-400/60'
    },
    {
      title: 'Total Nitrogen (TN)',
      value: totalNitrogen,
      unit: 'mg/L',
      subtext: 'Nitrate + Nitrite + Organic N',
      status: totalNitrogen > 65 ? 'Elevated' : 'Nominal',
      statusColor: totalNitrogen > 65 ? 'text-amber-400 bg-amber-950/60 border-amber-800' : 'text-emerald-400 bg-emerald-950/60 border-emerald-800',
      icon: Zap,
      delta: 'Denitrification Balance',
      isPositive: true,
      accentBorder: 'hover:border-indigo-400/60'
    },
    {
      title: 'Average Inflow',
      value: inflow,
      unit: 'm³/unit',
      subtext: 'Influent hydraulic rate',
      status: 'Continuous',
      statusColor: 'text-sky-400 bg-sky-950/60 border-sky-800',
      icon: Waves,
      delta: '+2.1% hourly',
      isPositive: false,
      accentBorder: 'hover:border-sky-400/60'
    },
    {
      title: 'Average Outflow',
      value: outflow,
      unit: 'm³/unit',
      subtext: 'Discharge hydraulic rate',
      status: 'Steady',
      statusColor: 'text-emerald-400 bg-emerald-950/60 border-emerald-800',
      icon: Gauge,
      delta: 'Hydraulic Balance OK',
      isPositive: true,
      accentBorder: 'hover:border-emerald-400/60'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3.5">
      {/* 6 Standard Metric Cards */}
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div 
            key={idx}
            className={`glass-panel rounded-xl p-3.5 border border-twin-border transition-all duration-200 ${card.accentBorder} flex flex-col justify-between`}
          >
            <div>
              {/* Header: Title + Icon */}
              <div className="flex items-start justify-between gap-1.5 mb-2">
                <span className="text-xs font-semibold text-slate-300 line-clamp-1">
                  {card.title}
                </span>
                <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 flex-shrink-0">
                  <Icon className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Metric Value */}
              <div className="flex items-baseline space-x-1.5 mb-1">
                <span className="text-xl sm:text-2xl font-extrabold font-mono tracking-tight text-white">
                  {card.value}
                </span>
                <span className="text-xs font-mono text-twin-textMuted font-medium">
                  {card.unit}
                </span>
              </div>

              {/* Subtext */}
              <p className="text-[11px] text-slate-400 truncate">
                {card.subtext}
              </p>
            </div>

            {/* Bottom Status & Trend */}
            <div className="pt-2.5 mt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
              <span className={`px-2 py-0.5 rounded font-mono font-medium border ${card.statusColor}`}>
                {card.status}
              </span>
              <span className="text-slate-400 font-mono flex items-center">
                {card.delta}
              </span>
            </div>
          </div>
        );
      })}

      {/* 7th Card: Treatment Status Special Card */}
      <div 
        className={`glass-panel rounded-xl p-3.5 border ${treatmentStatus.borderColor} ${treatmentStatus.bgColor} flex flex-col justify-between sm:col-span-2 lg:col-span-2 xl:col-span-1`}
      >
        <div>
          <div className="flex items-start justify-between mb-2">
            <span className="text-xs font-semibold text-white">
              Treatment Status
            </span>
            <div className="p-1.5 rounded-lg bg-slate-900/80 border border-slate-700/60 text-cyan-400">
              <StatusIcon className={`w-3.5 h-3.5 ${treatmentStatus.statusColor}`} />
            </div>
          </div>

          <div className={`text-base sm:text-lg font-bold tracking-tight ${treatmentStatus.statusColor}`}>
            {treatmentStatus.label}
          </div>

          <p className="text-[11px] text-slate-300 mt-0.5">
            {treatmentStatus.subtext}
          </p>
        </div>

        <div className="pt-2.5 mt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px]">
          <span className="font-mono text-slate-400">Process State:</span>
          <span className={`font-mono font-semibold px-2 py-0.5 rounded bg-slate-900/80 border border-slate-700 ${treatmentStatus.statusColor}`}>
            {treatmentStatus.badge}
          </span>
        </div>
      </div>
    </div>
  );
}
