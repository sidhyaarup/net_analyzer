import React, { useEffect, useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip as RechartsTooltip, CartesianGrid } from 'recharts';
import ChartCard from '../components/ui/ChartCard';
import StatusBadge from '../components/ui/StatusBadge';
import Tooltip from '../components/ui/Tooltip';
import { networkService } from '../services/networkService';
import { Wifi, ShieldCheck, Activity, Radio, Lock, Server, ArrowUpRight } from 'lucide-react';

export default function MyNetworkPage() {
  const [networkInfo, setNetworkInfo] = useState(null);
  const [trendData, setTrendData] = useState([]);
  const [activeRange, setActiveRange] = useState('7 Days');

  useEffect(() => {
    networkService.getCurrentNetwork().then((res) => setNetworkInfo(res.data));
    networkService.getTrendSeries().then((res) => setTrendData(res.data));
  }, []);

  if (!networkInfo) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Current Connection Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Connection Details Card */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-indigo-600/10 text-indigo-400 border border-indigo-500/20">
                <Wifi className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{networkInfo.isp}</h3>
                <span className="text-xs text-slate-400">{networkInfo.networkName}</span>
              </div>
            </div>
            <StatusBadge status="Connected" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800">
              <span className="text-slate-400 block mb-1">Connection Protocol</span>
              <strong className="text-slate-100 text-sm block font-mono-code">{networkInfo.connectionType}</strong>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800">
              <span className="text-slate-400 block mb-1">Signal Strength</span>
              <strong className="text-emerald-400 text-sm block font-mono-code">{networkInfo.signalStrength} dBm (92%)</strong>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800">
              <span className="text-slate-400 block mb-1">IPv4 / IPv6</span>
              <strong className="text-slate-100 text-sm block font-mono-code">{networkInfo.ipv4} / {networkInfo.ipv6}</strong>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800">
              <span className="text-slate-400 block mb-1">Public IP</span>
              <strong className="text-slate-100 text-sm block font-mono-code">157.34.***.48</strong>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800">
              <span className="text-slate-400 block mb-1">Test Server</span>
              <strong className="text-slate-100 text-sm block truncate">{networkInfo.server}</strong>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800">
              <span className="text-slate-400 block mb-1">Frequency Band</span>
              <strong className="text-indigo-400 text-sm block font-mono-code">5 GHz (80MHz)</strong>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/30 border border-slate-800 flex items-center gap-2 text-xs text-slate-400">
            <Lock className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>Privacy Note: Public IP address is partially masked to preserve personal security.</span>
          </div>
        </div>

        {/* Network Stability Card */}
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 flex flex-col justify-between shadow-xl">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-400" />
                <span>Stability Index</span>
              </h3>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                94/100
              </span>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Average Latency:</span>
                <span className="font-bold text-slate-200 font-mono-code">19 ms</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Average Packet Loss:</span>
                <span className="font-bold text-slate-200 font-mono-code">0.8%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Speed Variation:</span>
                <span className="font-bold text-emerald-400 font-mono-code">± 4.2% (Low)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Connection Uptime:</span>
                <span className="font-bold text-slate-200 font-mono-code">99.8%</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-300 mt-6">
            ✨ Highly consistent line stability across all peak gaming & work hours.
          </div>
        </div>
      </div>

      {/* Performance Trend Charts */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-white">Performance Trends Over Time</h3>
            <p className="text-xs text-slate-400">Track bandwidth and latency changes across multiple testing windows</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Download & Upload Bandwidth Graph */}
          <ChartCard
            title="Download & Upload Bandwidth (Mbps)"
            subtitle="Higher is better"
            tooltipText="Shows historical download and upload speeds recorded during tests."
            onRangeChange={(range) => setActiveRange(range)}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="downloadGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="uploadGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="download" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#downloadGrad)" name="Download (Mbps)" />
                <Area type="monotone" dataKey="upload" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#uploadGrad)" name="Upload (Mbps)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Latency & Packet Loss Graph */}
          <ChartCard
            title="Ping Latency (ms) & Packet Loss (%)"
            subtitle="Lower is better"
            tooltipText="Monitors reaction delay and dropped data percentages."
            onRangeChange={(range) => setActiveRange(range)}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="pingGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <RechartsTooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="ping" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#pingGrad)" name="Ping (ms)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </div>
  );
}
