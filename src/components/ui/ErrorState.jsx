import React from 'react';
import { WifiOff, AlertTriangle, RefreshCw } from 'lucide-react';

export default function ErrorState({
  title = 'NetSense AI services are temporarily unavailable',
  message = 'Your previous test results remain saved locally. Please try reconnecting or try again later.',
  type = 'service', // 'offline', 'test_failed', 'service'
  onRetry
}) {
  let Icon = AlertTriangle;
  if (type === 'offline') Icon = WifiOff;

  return (
    <div className="p-8 rounded-3xl glass-panel border border-rose-500/20 bg-slate-900/90 text-center max-w-md mx-auto shadow-2xl">
      <div className="p-3.5 rounded-2xl bg-rose-500/10 text-rose-400 border border-rose-500/20 w-max mx-auto mb-4">
        <Icon className="w-8 h-8" />
      </div>

      <h3 className="text-lg font-bold text-slate-100">{title}</h3>
      <p className="text-xs text-slate-400 mt-2 mb-6 leading-relaxed">{message}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all active:scale-95"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
