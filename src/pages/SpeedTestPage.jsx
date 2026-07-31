import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, RotateCcw, Save, BarChart3, CheckCircle2, Server, Activity, Download, Upload, Wifi } from 'lucide-react';
import { networkService } from '../services/networkService';
import StatusBadge from '../components/ui/StatusBadge';

export default function SpeedTestPage() {
  const navigate = useNavigate();
  const [testing, setTesting] = useState(false);
  const [currentStage, setCurrentStage] = useState(null);
  const [result, setResult] = useState(null);

  const startTest = () => {
    setTesting(true);
    setResult(null);
    setCurrentStage({ stage: 'connecting', message: 'Connecting to edge server...', progress: 5, ping: 0, download: 0, upload: 0 });

    networkService.runSpeedTest((stageData) => {
      setCurrentStage(stageData);
    }).then((res) => {
      setTesting(false);
      setResult(res.data);
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h2 className="text-2xl font-extrabold text-white">Network Diagnostics Test</h2>
        <p className="text-xs text-slate-400">
          Measures your current download bandwidth, upload capacity, latency (ping), jitter, and packet loss against nearby test nodes.
        </p>
      </div>

      {!testing && !result && (
        <div className="p-12 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 text-center flex flex-col items-center justify-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="w-40 h-40 rounded-full border-4 border-indigo-600/30 flex items-center justify-center p-4 relative group">
            <div className="absolute inset-0 rounded-full bg-indigo-600/10 blur-xl group-hover:bg-indigo-600/20 transition-all" />
            <button
              onClick={startTest}
              className="w-32 h-32 rounded-full bg-gradient-to-tr from-indigo-600 to-blue-500 text-white font-extrabold text-lg shadow-xl shadow-indigo-600/40 hover:scale-105 transition-all duration-300 flex flex-col items-center justify-center gap-1 active:scale-95 z-10"
            >
              <Play className="w-8 h-8 fill-current ml-1" />
              <span>START</span>
            </button>
          </div>

          <div className="space-y-1 text-slate-400 text-xs">
            <p className="font-semibold text-slate-300">Test duration: ~20–30 seconds</p>
            <p>Ensure no heavy downloads are active during the diagnostic test.</p>
          </div>
        </div>
      )}

      {/* Live Testing Animation State */}
      {testing && currentStage && (
        <div className="p-10 rounded-3xl glass-panel border border-indigo-500/30 bg-slate-900/90 text-center space-y-8 shadow-2xl relative overflow-hidden">
          {/* Animated Gauge Ring */}
          <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
            <svg className="w-full h-full rotate-[-90deg]">
              <circle cx="96" cy="96" r="80" stroke="#1e293b" strokeWidth="12" fill="transparent" />
              <circle
                cx="96"
                cy="96"
                r="80"
                stroke="#6366f1"
                strokeWidth="12"
                strokeDasharray={2 * Math.PI * 80}
                strokeDashoffset={2 * Math.PI * 80 * (1 - currentStage.progress / 100)}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-300 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-white font-mono-code">
                {currentStage.download > 0
                  ? currentStage.download.toFixed(1)
                  : currentStage.ping > 0
                  ? currentStage.ping
                  : currentStage.progress}
              </span>
              <span className="text-xs font-bold text-indigo-400 uppercase mt-1">
                {currentStage.download > 0 ? 'Mbps' : currentStage.ping > 0 ? 'ms' : '%'}
              </span>
            </div>
          </div>

          {/* Stage Message */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold">
              <Activity className="w-3.5 h-3.5 animate-spin" />
              <span>{currentStage.message}</span>
            </div>
            <div className="w-full max-w-md mx-auto h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${currentStage.progress}%` }}
              />
            </div>
          </div>

          {/* Live Progress Chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto text-xs">
            <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <span className="text-slate-400 block text-[10px]">Ping</span>
              <span className="font-bold text-slate-200 font-mono-code">{currentStage.ping || '--'} ms</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <span className="text-slate-400 block text-[10px]">Jitter</span>
              <span className="font-bold text-slate-200 font-mono-code">{currentStage.jitter || '--'} ms</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <span className="text-slate-400 block text-[10px]">Download</span>
              <span className="font-bold text-emerald-400 font-mono-code">{currentStage.download || '--'} Mbps</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50">
              <span className="text-slate-400 block text-[10px]">Upload</span>
              <span className="font-bold text-blue-400 font-mono-code">{currentStage.upload || '--'} Mbps</span>
            </div>
          </div>
        </div>
      )}

      {/* Test Complete Summary Result */}
      {result && (
        <div className="p-8 rounded-3xl glass-panel border border-slate-800 bg-slate-900/90 space-y-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Test Complete</h3>
                <p className="text-xs text-slate-400">Measured on Jio Fiber (Wi-Fi 6) • Mumbai Server #4</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <StatusBadge status="Excellent" size="lg" />
              <div className="px-3 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-bold font-mono-code">
                Health: 91/100
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-center">
            <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Download</span>
              <span className="text-2xl font-black text-emerald-400 font-mono-code">{result.download}</span>
              <span className="text-[10px] text-slate-400 block">Mbps</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Upload</span>
              <span className="text-2xl font-black text-blue-400 font-mono-code">{result.upload}</span>
              <span className="text-[10px] text-slate-400 block">Mbps</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Ping</span>
              <span className="text-2xl font-black text-indigo-400 font-mono-code">{result.ping}</span>
              <span className="text-[10px] text-slate-400 block">ms</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800">
              <span className="text-xs text-slate-400 block mb-1">Jitter</span>
              <span className="text-2xl font-black text-slate-200 font-mono-code">{result.jitter}</span>
              <span className="text-[10px] text-slate-400 block">ms</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 col-span-2 sm:col-span-1">
              <span className="text-xs text-slate-400 block mb-1">Packet Loss</span>
              <span className="text-2xl font-black text-amber-400 font-mono-code">{result.packetLoss}%</span>
              <span className="text-[10px] text-slate-400 block">Loss Rate</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
            <button
              onClick={startTest}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Run Again</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={() => alert('Result saved to history!')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Result</span>
              </button>
              <button
                onClick={() => navigate('/test-result/latest')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>View Full Analysis</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
