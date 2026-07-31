import React from 'react';
import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import Tooltip from './Tooltip';
import StatusBadge from './StatusBadge';
import { METRIC_TOOLTIPS } from '../../utils/formatters';

export default function MetricCard({
  title,
  metricKey,
  value,
  unit,
  status = 'Excellent',
  trend,
  explanation,
  icon: Icon,
  glowColor = 'blue'
}) {
  const tooltipText = METRIC_TOOLTIPS[metricKey] || explanation || `${title} performance metric.`;

  return (
    <div className={`relative p-5 rounded-2xl glass-card transition-all duration-200 hover:-translate-y-0.5 border border-slate-800/80 bg-slate-900/60 shadow-lg glow-${glowColor}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {Icon && (
            <div className="p-2 rounded-xl bg-slate-800/80 text-indigo-400 border border-slate-700/50">
              <Icon className="w-4 h-4" />
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</span>
            <Tooltip text={tooltipText} title={title} />
          </div>
        </div>

        <StatusBadge status={status} size="sm" />
      </div>

      <div className="flex items-baseline justify-between mt-2">
        <div className="flex items-baseline gap-1.5">
          <span className="text-3xl font-extrabold tracking-tight text-white font-mono-code">
            {value}
          </span>
          {unit && <span className="text-sm font-semibold text-slate-400">{unit}</span>}
        </div>

        {trend !== undefined && trend !== null && (
          <div className={`flex items-center gap-0.5 text-xs font-medium ${trend > 0 ? 'text-emerald-400' : trend < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
            {trend > 0 ? <ArrowUpRight className="w-3.5 h-3.5" /> : trend < 0 ? <ArrowDownRight className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
            <span>{Math.abs(trend)}% vs last</span>
          </div>
        )}
      </div>

      {explanation && (
        <p className="text-xs text-slate-400/90 mt-3 pt-2.5 border-t border-slate-800/60 flex items-center justify-between">
          <span>{explanation}</span>
        </p>
      )}
    </div>
  );
}
