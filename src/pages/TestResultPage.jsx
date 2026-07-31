import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, AlertTriangle, ArrowLeft, Download, Upload, Activity, Radio, Wifi, Server, Calendar, Share2, Printer } from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import { networkService } from '../services/networkService';
import { formatDate } from '../utils/formatters';

export default function TestResultPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);

  useEffect(() => {
    networkService.getTestById(id || 'test-latest').then((res) => setTest(res.data));
  }, [id]);

  if (!test) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Previous View</span>
      </button>

      {/* Top Banner Result */}
      <div className="p-8 rounded-3xl glass-panel border border-slate-800 bg-slate-900/90 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Test Report Details</span>
          <h2 className="text-3xl font-extrabold text-white">Your Network Result</h2>
          <div className="flex items-center gap-3">
            <StatusBadge status={test.status} size="lg" />
            <span className="text-sm font-semibold text-slate-300">ISP: {test.isp || "Jio Fiber"}</span>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-800/80 border border-slate-700/60 text-center min-w-[140px]">
          <span className="text-4xl font-black text-white font-mono-code">{test.healthScore}</span>
          <span className="text-xs text-slate-400 font-bold block mt-1">/100 HEALTH</span>
        </div>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 text-center">
          <Download className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
          <span className="text-xs text-slate-400 block">Download</span>
          <span className="text-lg font-bold text-slate-100 font-mono-code">{test.download} Mbps</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 text-center">
          <Upload className="w-5 h-5 text-blue-400 mx-auto mb-1" />
          <span className="text-xs text-slate-400 block">Upload</span>
          <span className="text-lg font-bold text-slate-100 font-mono-code">{test.upload} Mbps</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 text-center">
          <Activity className="w-5 h-5 text-indigo-400 mx-auto mb-1" />
          <span className="text-xs text-slate-400 block">Ping</span>
          <span className="text-lg font-bold text-slate-100 font-mono-code">{test.ping} ms</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 text-center">
          <Radio className="w-5 h-5 text-slate-400 mx-auto mb-1" />
          <span className="text-xs text-slate-400 block">Jitter</span>
          <span className="text-lg font-bold text-slate-100 font-mono-code">{test.jitter} ms</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 text-center">
          <Wifi className="w-5 h-5 text-amber-400 mx-auto mb-1" />
          <span className="text-xs text-slate-400 block">Packet Loss</span>
          <span className="text-lg font-bold text-amber-400 font-mono-code">{test.packetLoss}%</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 text-center">
          <Wifi className="w-5 h-5 text-emerald-400 mx-auto mb-1" />
          <span className="text-xs text-slate-400 block">Signal</span>
          <span className="text-lg font-bold text-slate-100 font-mono-code">{test.signalStrength || -58} dBm</span>
        </div>
      </div>

      {/* Metadata Row */}
      <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-4">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-slate-500" />
          <span>Server: <strong className="text-slate-200">{test.server || "Mumbai #4"}</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <Wifi className="w-4 h-4 text-slate-500" />
          <span>Type: <strong className="text-slate-200">{test.connection || "Wi-Fi 6"}</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-slate-500" />
          <span>Timestamp: <strong className="text-slate-200">{formatDate(test.timestamp)}</strong></span>
        </div>
      </div>

      {/* Analysis Sections: "What does this mean?" & "What can I do?" */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section: What does this mean? */}
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/70 space-y-4">
          <h3 className="text-base font-bold text-slate-100 border-b border-slate-800 pb-3">
            What does this mean?
          </h3>
          <ul className="space-y-3 text-xs">
            <li className="flex items-start gap-2.5 text-emerald-400">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
              <span className="text-slate-200">
                <strong>Excellent download performance (82.4 Mbps):</strong> High bandwidth allows multiple simultaneous 4K streams and rapid file downloads.
              </span>
            </li>
            <li className="flex items-start gap-2.5 text-emerald-400">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
              <span className="text-slate-200">
                <strong>Low response latency (19 ms):</strong> Fast reaction time ensures crisp audio/video sync during video calls and smooth gaming.
              </span>
            </li>
            <li className="flex items-start gap-2.5 text-emerald-400">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
              <span className="text-slate-200">
                <strong>Stable ping jitter (3.2 ms):</strong> Highly consistent packet delivery with minimal latency spikes.
              </span>
            </li>
            <li className="flex items-start gap-2.5 text-amber-400">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              <span className="text-slate-200">
                <strong>Minor packet loss detected (1.0%):</strong> Occasional dropped packet may cause minor stutter during competitive multiplayer games.
              </span>
            </li>
          </ul>
        </div>

        {/* Section: What can I do? */}
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/70 space-y-4">
          <h3 className="text-base font-bold text-slate-100 border-b border-slate-800 pb-3">
            What can I do?
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Your connection is in overall <strong>Excellent health</strong> and fully suitable for HD/4K video streaming, high-definition Zoom calls, and large file transfers.
          </p>
          <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-slate-300 space-y-2">
            <h4 className="font-bold text-indigo-400">Optimization Tip:</h4>
            <p>
              If packet loss persists during gaming sessions, try connecting via Cat6 Ethernet cable or switching your router to the 5GHz Wi-Fi band to bypass 2.4GHz microwave interference.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="flex items-center justify-between pt-4">
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Export PDF</span>
        </button>

        <button
          onClick={() => alert('Share link copied to clipboard!')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all"
        >
          <Share2 className="w-4 h-4" />
          <span>Share Diagnostic Report</span>
        </button>
      </div>
    </div>
  );
}
