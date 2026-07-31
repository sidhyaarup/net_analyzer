import React, { useEffect, useState } from 'react';
import { areaService } from '../services/areaService';
import ConfidenceBadge from '../components/ui/ConfidenceBadge';
import Modal from '../components/ui/Modal';
import Tooltip from '../components/ui/Tooltip';
import { MapPin, Search, ShieldCheck, Lock, Users, Trophy, ExternalLink } from 'lucide-react';

export default function AreaAnalysisPage() {
  const [areaData, setAreaData] = useState(null);
  const [selectedZone, setSelectedZone] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    areaService.getAreaAnalysis().then((res) => setAreaData(res.data));
  }, []);

  if (!areaData) return null;

  const { currentArea, totalRegionalTests, topIsp, confidence, zones } = areaData;

  const filteredZones = zones.filter((z) =>
    z.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Search Header & Regional Overview Banner */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Regional Area Intelligence</span>
            </div>
            <h2 className="text-2xl font-extrabold text-white">
              ISP Intelligence in {currentArea}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Based on {totalRegionalTests} recent anonymous crowdsourced measurements in this region
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search neighborhood or zip..."
              className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Privacy Notice Banner */}
        <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>
              Approximate neighborhood location is used for area analysis. Exact home locations are never exposed publicly.
            </span>
          </div>
          <ConfidenceBadge confidence={confidence} testCount={totalRegionalTests} />
        </div>
      </div>

      {/* Interactive Spatial Area Map Canvas Simulator */}
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/90 shadow-2xl relative space-y-4 overflow-hidden">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-indigo-400" />
            <span>Area Performance Map (Privacy Protected Zones)</span>
          </h3>
          <span className="text-xs text-slate-400">Click any zone circle to view regional details</span>
        </div>

        {/* Map Grid Canvas Simulation */}
        <div className="relative w-full h-80 bg-slate-950/80 rounded-2xl border border-slate-800/80 overflow-hidden flex items-center justify-center p-4 group">
          {/* Simulated Map Grid Overlay Lines */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-40" />

          {/* Zones Floating Nodes */}
          {filteredZones.map((zone) => (
            <button
              key={zone.id}
              onClick={() => setSelectedZone(zone)}
              style={{ top: `${zone.coordinates.y}%`, left: `${zone.coordinates.x}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group/node cursor-pointer focus:outline-none"
            >
              <div className="relative flex items-center justify-center">
                <span className="animate-ping absolute inline-flex h-10 w-10 rounded-full bg-emerald-400 opacity-20" />
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-600 to-indigo-600 border-2 border-emerald-300 shadow-lg shadow-emerald-500/30 flex items-center justify-center text-white text-xs font-bold font-mono-code group-hover/node:scale-110 transition-transform">
                  {zone.avgScore}
                </div>
              </div>
              <span className="mt-1 px-2 py-0.5 rounded-md bg-slate-900/90 border border-slate-700 text-[10px] font-bold text-slate-200 shadow-md">
                {zone.name}
              </span>
            </button>
          ))}

          <div className="absolute bottom-3 left-3 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-xl text-[11px] text-slate-400 flex items-center gap-3">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> High Performance (&gt;85)</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Good Performance (70-85)</span>
          </div>
        </div>
      </div>

      {/* Regional Zone Leaderboards */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-white">Neighborhood Leaderboards</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredZones.map((zone) => (
            <div
              key={zone.id}
              onClick={() => setSelectedZone(zone)}
              className="p-6 rounded-3xl glass-card border border-slate-800 bg-slate-900/70 hover:border-indigo-500/50 cursor-pointer transition-all space-y-4 shadow-xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h4 className="text-base font-bold text-slate-100">{zone.name}</h4>
                  <span className="text-xs text-slate-400">{zone.totalMeasurements} recent measurements</span>
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-extrabold font-mono-code">
                  Top: {zone.topIsp}
                </div>
              </div>

              <div className="space-y-2">
                {zone.isps.map((isp, idx) => (
                  <div key={isp.name} className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/40 border border-slate-800/80 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-400 font-mono-code">{idx + 1}.</span>
                      <span className="font-semibold text-slate-200">{isp.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-slate-400">{isp.download} Mbps</span>
                      <span className="font-bold text-white font-mono-code bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                        {isp.score}/100
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[11px] text-slate-400 font-medium text-right flex items-center justify-end gap-1">
                <span>"{zone.topIsp} currently shows the strongest measured performance in this area."</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for Zone Detail */}
      <Modal
        isOpen={!!selectedZone}
        onClose={() => setSelectedZone(null)}
        title={selectedZone ? `Area Details: ${selectedZone.name}` : ''}
      >
        {selectedZone && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700 flex items-center justify-between text-xs">
              <div>
                <span className="text-slate-400 block">Total Measurements</span>
                <strong className="text-lg text-white font-mono-code">{selectedZone.totalMeasurements}</strong>
              </div>
              <div>
                <span className="text-slate-400 block">Top Ranked Provider</span>
                <strong className="text-lg text-emerald-400">{selectedZone.topIsp}</strong>
              </div>
              <ConfidenceBadge confidence={selectedZone.confidence} testCount={selectedZone.totalMeasurements} />
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Complete Provider Ranking</h4>
              {selectedZone.isps.map((isp, idx) => (
                <div key={isp.name} className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-slate-800 text-slate-300 font-bold flex items-center justify-center font-mono-code">
                      {idx + 1}
                    </span>
                    <div>
                      <span className="font-bold text-white block">{isp.name}</span>
                      <span className="text-slate-400 text-[10px]">{isp.share} market sample share</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="font-bold text-emerald-400 font-mono-code block">{isp.download} Mbps avg</span>
                    <span className="text-[10px] text-slate-400 font-mono-code">{isp.ping} ms ping</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-400 leading-relaxed italic border-t border-slate-800 pt-3">
              * Note: Data reflects aggregated empirical field tests. Environmental factors like local wiring and router configuration may cause variations in individual results.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}
