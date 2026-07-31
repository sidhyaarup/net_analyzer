import React, { useState } from 'react';
import Tooltip from './Tooltip';

export default function ChartCard({
  title,
  subtitle,
  tooltipText,
  children,
  ranges = ['24 Hours', '7 Days', '30 Days', '90 Days'],
  onRangeChange
}) {
  const [selectedRange, setSelectedRange] = useState(ranges[1]);

  const handleSelect = (range) => {
    setSelectedRange(range);
    if (onRangeChange) onRangeChange(range);
  };

  return (
    <div className="p-5 rounded-2xl glass-card border border-slate-800/80 bg-slate-900/60 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-base font-bold text-slate-100">{title}</h3>
            {tooltipText && <Tooltip text={tooltipText} title={title} />}
          </div>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>

        {ranges && ranges.length > 0 && (
          <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700/50 self-start sm:self-auto">
            {ranges.map((range) => (
              <button
                key={range}
                onClick={() => handleSelect(range)}
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg transition-all ${
                  selectedRange === range
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="w-full h-64 sm:h-72">
        {children}
      </div>
    </div>
  );
}
