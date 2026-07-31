import React, { useState } from 'react';
import { FileText, Printer, Download, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';
import { INITIAL_NETWORK_STATE, USER_PROFILE } from '../data/mockData';
import ConfidenceBadge from '../components/ui/ConfidenceBadge';
import StatusBadge from '../components/ui/StatusBadge';

export default function ReportsPage() {
  const [generating, setGenerating] = useState(false);

  const latest = INITIAL_NETWORK_STATE.latestTest;

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      window.print();
    }, 600);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 shadow-xl">
        <div>
          <h2 className="text-2xl font-extrabold text-white">Network Diagnostic Report</h2>
          <p className="text-xs text-slate-400 mt-1">
            Generate and export official executive summary reports of your ISP performance
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleGenerate}
            disabled={generating}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50"
          >
            <Printer className="w-4 h-4" />
            <span>{generating ? 'Preparing Document...' : 'Generate & Export PDF'}</span>
          </button>
        </div>
      </div>

      {/* Printable Executive Report Preview Card */}
      <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-slate-800 space-y-8 shadow-2xl text-slate-200 printable-area">
        {/* Document Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-5 h-5 text-indigo-400 fill-current" />
              <span className="text-xl font-black text-white">NetSense AI</span>
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Official Network Intelligence Diagnostic Certificate
            </span>
          </div>

          <div className="text-right text-xs text-slate-400">
            <span className="block font-semibold text-slate-200">{USER_PROFILE.name}</span>
            <span className="block">{USER_PROFILE.location}</span>
            <span className="block mt-1 font-mono-code text-[11px]">Report ID: REP-2026-0731</span>
          </div>
        </div>

        {/* Section 1: Executive Summary */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400">1. Executive Network Summary</h3>
          <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-400 block">Measured Provider</span>
              <strong className="text-base text-white">{INITIAL_NETWORK_STATE.isp} ({INITIAL_NETWORK_STATE.connectionType})</strong>
            </div>
            <div>
              <span className="text-slate-400 block">Composite Score</span>
              <strong className="text-xl font-black text-emerald-400 font-mono-code">{latest.healthScore}/100</strong>
            </div>
            <ConfidenceBadge confidence="High" testCount={247} />
          </div>
        </div>

        {/* Section 2: Core Metrics */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400">2. Key Performance Indicators</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-center">
            <div className="p-4 rounded-2xl bg-slate-800/30 border border-slate-800">
              <span className="text-slate-400 block mb-1">Download Bandwidth</span>
              <strong className="text-xl font-black text-emerald-400 font-mono-code">{latest.download} Mbps</strong>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/30 border border-slate-800">
              <span className="text-slate-400 block mb-1">Upload Bandwidth</span>
              <strong className="text-xl font-black text-blue-400 font-mono-code">{latest.upload} Mbps</strong>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/30 border border-slate-800">
              <span className="text-slate-400 block mb-1">Round-trip Latency</span>
              <strong className="text-xl font-black text-indigo-400 font-mono-code">{latest.ping} ms</strong>
            </div>
            <div className="p-4 rounded-2xl bg-slate-800/30 border border-slate-800">
              <span className="text-slate-400 block mb-1">Packet Drop Rate</span>
              <strong className="text-xl font-black text-amber-400 font-mono-code">{latest.packetLoss}%</strong>
            </div>
          </div>
        </div>

        {/* Section 3: Diagnostic Findings */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-400">3. Diagnostic Findings & Suitability</h3>
          <ul className="space-y-2 text-xs text-slate-300">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Download throughput meets 4K HDR streaming requirements.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Latency (19 ms) remains within optimal thresholds for VoIP and video conferencing.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>Minor 1.0% packet drop detected in Bedroom Wi-Fi tests.</span>
            </li>
          </ul>
        </div>

        {/* Footer Signature */}
        <div className="pt-6 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
          <span>Generated by NetSense AI Engine v2.4</span>
          <span>Verification Hash: 8f9a2b4e7c1d0e5f</span>
        </div>
      </div>
    </div>
  );
}
