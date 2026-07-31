import React from 'react';
import { Inbox, Play } from 'lucide-react';

export default function EmptyState({
  title = 'No Data Available',
  message = 'Run your first network test to start building your performance history.',
  actionLabel = 'Run Speed Test',
  onAction
}) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center border border-dashed border-slate-800 rounded-3xl bg-slate-900/40">
      <div className="p-4 rounded-2xl bg-slate-800/80 text-slate-400 mb-4 border border-slate-700/50">
        <Inbox className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-bold text-slate-100">{title}</h3>
      <p className="text-sm text-slate-400 max-w-sm mt-1 mb-6 leading-relaxed">{message}</p>

      {onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}
