import React, { useEffect, useState } from 'react';
import { homeService } from '../services/homeService';
import RoomHeatmap from '../components/ui/RoomHeatmap';
import StatusBadge from '../components/ui/StatusBadge';
import Tooltip from '../components/ui/Tooltip';
import { Home, Trophy, Wifi, Sofa, Bed, Laptop, Utensils, Sun, ArrowRight, ShieldCheck } from 'lucide-react';

export default function HomeAnalysisPage() {
  const [data, setData] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);

  useEffect(() => {
    homeService.getHomeAnalysis().then((res) => {
      setData(res.data);
      if (res.data?.rooms?.length > 0) {
        setSelectedRoom(res.data.rooms[0]);
      }
    });
  }, []);

  if (!data) return null;

  const { rooms, overallRecommendation } = data;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Overall Recommendation Banner */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-bold">
            <Trophy className="w-4 h-4" />
            <span>Overall Home ISP Winner</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white flex items-center gap-3">
            <span>🏆 {overallRecommendation.topIsp}</span>
            <span className="text-sm font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-mono-code">
              {overallRecommendation.score}/100
            </span>
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            {overallRecommendation.reason}
          </p>
        </div>

        <button
          onClick={() => alert('Starting Room Diagnostic Test wizard...')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all shrink-0"
        >
          <Home className="w-4 h-4" />
          <span>Add Room Measurement</span>
        </button>
      </div>

      {/* Heatmap Visualizer */}
      <RoomHeatmap rooms={rooms} selectedRoom={selectedRoom} onSelectRoom={(room) => setSelectedRoom(room)} />

      {/* Room Detail Breakdown */}
      {selectedRoom && (
        <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Selected Room Analysis</span>
              <h3 className="text-xl font-extrabold text-white mt-0.5">{selectedRoom.name}</h3>
              <p className="text-xs text-slate-400 mt-1">
                Distance: {selectedRoom.distanceFromRouter} • Signal Strength: <strong className="text-slate-200 font-mono-code">{selectedRoom.signalStrength} dBm</strong>
              </p>
            </div>
            <StatusBadge status={selectedRoom.signalQuality} size="lg" />
          </div>

          {/* Side-by-Side Provider Performance in this Room */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Provider Benchmarks in {selectedRoom.name}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(selectedRoom.results).map(([ispName, metrics]) => (
                <div key={ispName} className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-700/50 pb-2">
                    <span className="text-sm font-bold text-white">{ispName}</span>
                    <span className="text-xs font-bold text-indigo-400 font-mono-code">Score: {metrics.score}/100</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-center">
                    <div className="p-2 rounded-xl bg-slate-900/60">
                      <span className="text-slate-400 text-[10px] block">Download</span>
                      <span className="font-bold text-emerald-400 font-mono-code">{metrics.download} Mbps</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900/60">
                      <span className="text-slate-400 text-[10px] block">Upload</span>
                      <span className="font-bold text-blue-400 font-mono-code">{metrics.upload} Mbps</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900/60">
                      <span className="text-slate-400 text-[10px] block">Ping</span>
                      <span className="font-bold text-slate-200 font-mono-code">{metrics.ping} ms</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900/60">
                      <span className="text-slate-400 text-[10px] block">Loss</span>
                      <span className="font-bold text-amber-400 font-mono-code">{metrics.loss}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/40 border border-slate-800 text-xs text-slate-300 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Room Insight: {selectedRoom.recommendation}</span>
          </div>
        </div>
      )}
    </div>
  );
}
