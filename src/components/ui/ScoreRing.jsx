import React from 'react';
import { getHealthCategory } from '../../utils/formatters';
import { ShieldCheck, Play } from 'lucide-react';

export default function ScoreRing({
  score = 91,
  size = 180,
  strokeWidth = 14,
  onRunTest,
  subtitle = "Based on your latest network test"
}) {
  const category = getHealthCategory(score);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 shadow-2xl relative overflow-hidden group">
      {/* Subtle background ambient glow */}
      <div className={`absolute inset-0 opacity-15 blur-3xl pointer-events-none transition-all duration-500 bg-${category.color}-500`} />

      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="rotate-[-90deg] transition-all duration-1000 ease-out">
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#1e293b"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress stroke */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={score >= 85 ? '#10b981' : score >= 70 ? '#3b82f6' : score >= 50 ? '#f59e0b' : '#ef4444'}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Inner Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-5xl font-black tracking-tight text-white font-mono-code leading-none">
            {score}
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">
            /100
          </span>
        </div>
      </div>

      {/* Label and Status */}
      <div className="mt-4 text-center">
        <div className="inline-flex items-center gap-1.5 mb-1">
          <ShieldCheck className={`w-4 h-4 ${category.text}`} />
          <span className={`text-lg font-bold ${category.text}`}>{category.label}</span>
        </div>
        <h3 className="text-sm font-semibold text-slate-200">Network Health</h3>
        {subtitle && <p className="text-xs text-slate-400 mt-1">{subtitle}</p>}
      </div>

      {/* CTA Button */}
      {onRunTest && (
        <button
          onClick={onRunTest}
          className="mt-5 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/30 transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-slate-900"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Run Speed Test</span>
        </button>
      )}
    </div>
  );
}
