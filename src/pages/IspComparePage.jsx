import React, { useEffect, useState } from 'react';
import { ispService } from '../services/ispService';
import ConfidenceBadge from '../components/ui/ConfidenceBadge';
import StatusBadge from '../components/ui/StatusBadge';
import Tooltip from '../components/ui/Tooltip';
import { Download, Upload, Activity, Wifi, ShieldAlert, Trophy, Filter, MapPin } from 'lucide-react';

export default function IspComparePage() {
  const [isps, setIsps] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState('Salt Lake, Sector V');
  const [selectedConnection, setSelectedConnection] = useState('All Connections');

  useEffect(() => {
    ispService.getIspComparison().then((res) => setIsps(res.data));
  }, [selectedLocation, selectedConnection]);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 shadow-xl">
        <div>
          <h2 className="text-2xl font-extrabold text-white">ISP Comparison Matrix</h2>
          <p className="text-xs text-slate-400 mt-1">
            Find which provider performs best based on empirical, crowdsourced field measurements.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="pl-8 pr-4 py-2 bg-slate-800 border border-slate-700/80 rounded-xl text-xs font-semibold text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>Salt Lake, Sector V</option>
              <option>Park Street & Camac St</option>
              <option>New Town Action Area I</option>
              <option>All Regional Areas</option>
            </select>
          </div>

          <div className="relative">
            <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              value={selectedConnection}
              onChange={(e) => setSelectedConnection(e.target.value)}
              className="pl-8 pr-4 py-2 bg-slate-800 border border-slate-700/80 rounded-xl text-xs font-semibold text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>All Connections</option>
              <option>Fiber (FTTH)</option>
              <option>5G Mobile Broadband</option>
            </select>
          </div>
        </div>
      </div>

      {/* ISP Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isps.map((isp) => (
          <div
            key={isp.id}
            className={`p-6 rounded-3xl glass-card border transition-all duration-200 flex flex-col justify-between shadow-xl ${
              isp.isCurrent
                ? 'bg-gradient-to-b from-indigo-950/40 via-slate-900 to-slate-900 border-indigo-500/50 ring-1 ring-indigo-500/30'
                : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-2xl p-2.5 rounded-2xl bg-slate-800 border border-slate-700/60 shadow-md">
                    {isp.logo}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-1.5">
                      <span>{isp.name}</span>
                      {isp.isCurrent && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold border border-indigo-500/30">
                          Your ISP
                        </span>
                      )}
                    </h3>
                    <div className="mt-1">
                      <ConfidenceBadge confidence={isp.confidence} testCount={isp.totalTests} />
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-2xl font-black text-white font-mono-code">{isp.score}</span>
                  <span className="text-[10px] text-slate-400 font-bold block">/100 SCORE</span>
                </div>
              </div>

              {/* Badge */}
              <div className="mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs font-semibold text-slate-200">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  <span>{isp.badge}</span>
                </span>
              </div>

              {/* Benchmark Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs mb-4">
                <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 flex items-center gap-1">
                    <Download className="w-3 h-3 text-emerald-400" /> Download
                  </span>
                  <strong className="text-slate-100 text-sm font-mono-code">{isp.avgDownload} Mbps</strong>
                </div>

                <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 flex items-center gap-1">
                    <Upload className="w-3 h-3 text-blue-400" /> Upload
                  </span>
                  <strong className="text-slate-100 text-sm font-mono-code">{isp.avgUpload} Mbps</strong>
                </div>

                <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 flex items-center gap-1">
                    <Activity className="w-3 h-3 text-indigo-400" /> Ping
                  </span>
                  <strong className="text-slate-100 text-sm font-mono-code">{isp.avgPing} ms</strong>
                </div>

                <div className="p-3 rounded-2xl bg-slate-800/40 border border-slate-800">
                  <span className="text-slate-400 block mb-0.5 flex items-center gap-1">
                    <Wifi className="w-3 h-3 text-amber-400" /> Packet Loss
                  </span>
                  <strong className="text-slate-100 text-sm font-mono-code">{isp.avgPacketLoss}%</strong>
                </div>
              </div>
            </div>

            {/* Low Confidence Warning Alert */}
            {isp.confidence === 'Low' && (
              <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[11px] flex items-start gap-2 mt-2">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                <span>
                  Only {isp.totalTests} tests are available in this area. More measurements are recommended before making a final choice.
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
