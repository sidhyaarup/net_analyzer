import React, { useState } from 'react';
import { Sofa, Bed, Laptop, Utensils, Sun, Wifi, Info } from 'lucide-react';
import Tooltip from './Tooltip';

export default function RoomHeatmap({ rooms, selectedRoom, onSelectRoom }) {
  const getSignalColor = (signal) => {
    if (signal >= -55) return { text: 'text-emerald-400', bg: 'bg-emerald-500/20', border: 'border-emerald-500/40', badge: '🟢 Excellent' };
    if (signal >= -65) return { text: 'text-blue-400', bg: 'bg-blue-500/20', border: 'border-blue-500/40', badge: '🟢 Good' };
    if (signal >= -75) return { text: 'text-amber-400', bg: 'bg-amber-500/20', border: 'border-amber-500/40', badge: '🟡 Fair' };
    return { text: 'text-rose-400', bg: 'bg-rose-500/20', border: 'border-rose-500/40', badge: '🔴 Weak' };
  };

  const getIcon = (name) => {
    if (name.includes('Living')) return Sofa;
    if (name.includes('Bed')) return Bed;
    if (name.includes('Study') || name.includes('Office')) return Laptop;
    if (name.includes('Kitchen')) return Utensils;
    return Sun;
  };

  return (
    <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-1.5">
            <h3 className="text-lg font-bold text-slate-100">Home Wi-Fi Signal Heatmap</h3>
            <Tooltip text="Interactive room-by-room signal distribution mapping. Select a room to view ISP test comparison details." title="Home Floorplan Heatmap" />
          </div>
          <p className="text-xs text-slate-400 mt-0.5">Click any room node to analyze ISP signal penetration</p>
        </div>

        {/* Legend with text + color */}
        <div className="flex flex-wrap items-center gap-3 bg-slate-800/60 px-3 py-1.5 rounded-xl border border-slate-700/50 text-xs">
          <span className="flex items-center gap-1 text-emerald-400 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Excellent (&gt;-55 dBm)
          </span>
          <span className="flex items-center gap-1 text-blue-400 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Good (&gt;-65 dBm)
          </span>
          <span className="flex items-center gap-1 text-amber-400 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Fair (&gt;-75 dBm)
          </span>
          <span className="flex items-center gap-1 text-rose-400 font-medium">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Weak (&lt;-75 dBm)
          </span>
        </div>
      </div>

      {/* Simulated 2D Floor Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {rooms.map((room) => {
          const Icon = getIcon(room.name);
          const style = getSignalColor(room.signalStrength);
          const isSelected = selectedRoom?.id === room.id;

          return (
            <div
              key={room.id}
              onClick={() => onSelectRoom(room)}
              className={`p-4 rounded-2xl cursor-pointer transition-all duration-200 border relative ${
                isSelected
                  ? 'bg-slate-800/90 border-indigo-500 ring-2 ring-indigo-500/50 shadow-xl'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${style.bg} ${style.text} border ${style.border}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-100">{room.name}</h4>
                    <span className="text-xs text-slate-400">{room.distanceFromRouter}</span>
                  </div>
                </div>

                <div className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${style.bg} ${style.text} ${style.border}`}>
                  {style.badge}
                </div>
              </div>

              {/* Signal details bar */}
              <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-slate-400">
                  <Wifi className="w-3.5 h-3.5" />
                  <span>Signal:</span>
                  <span className="font-semibold text-slate-200 font-mono-code">{room.signalStrength} dBm</span>
                </div>

                <div className="text-[11px] font-medium text-indigo-400">
                  {room.results["Jio Fiber"] ? `${room.results["Jio Fiber"].download} Mbps` : 'Tested'}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
