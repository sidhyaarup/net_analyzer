import React, { useState } from 'react';
import { Bell, Wifi, Search, User, Check, AlertCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function Header({ connected = true, user }) {
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);

  const getPageDetails = (path) => {
    switch (path) {
      case '/dashboard':
        return { title: 'Dashboard', desc: 'Monitor and understand your network performance in real-time' };
      case '/speed-test':
        return { title: 'Speed Test', desc: 'Run high-precision download, upload, ping, and jitter diagnostics' };
      case '/my-network':
        return { title: 'My Network', desc: 'Detailed connection status, Wi-Fi health, and latency stability' };
      case '/isp-compare':
        return { title: 'ISP Comparison', desc: 'Scientifically compare provider performance based on measured field data' };
      case '/home-analysis':
        return { title: 'Home Analysis', desc: 'Room-by-room coverage analysis and floorplan signal heatmap' };
      case '/area-analysis':
        return { title: 'Area Intelligence', desc: 'Discover the best-performing ISPs in your neighborhood' };
      case '/history':
        return { title: 'Test History', desc: 'Complete log of past network measurements and location benchmarks' };
      case '/analytics':
        return { title: 'Performance Analytics', desc: 'Multi-metric historical trend graphs and latency distributions' };
      case '/recommendations':
        return { title: 'Recommendation Center', desc: 'Intelligent network optimization fixes derived from your data' };
      case '/reports':
        return { title: 'Report Generator', desc: 'Export professional PDF network diagnostic summary reports' };
      case '/settings':
        return { title: 'Settings & Privacy', desc: 'Manage account, anonymous telemetry sharing, and alert parameters' };
      default:
        return { title: 'NetSense AI', desc: 'Intelligent Network Intelligence Platform' };
    }
  };

  const page = getPageDetails(location.pathname);

  const mockNotifications = [
    { id: 1, title: 'Network Optimization Available', desc: 'Bedroom speed drops detected. Switch to 5GHz band.', time: '10m ago', icon: AlertCircle, color: 'text-amber-400' },
    { id: 2, title: 'Speed Test Completed', desc: 'Measured 82.4 Mbps download (Health 91/100).', time: '1h ago', icon: Check, color: 'text-emerald-400' }
  ];

  return (
    <header className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
      {/* Title & Context */}
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-none">
          {page.title}
        </h1>
        <p className="text-xs text-slate-400 mt-1 hidden sm:block font-medium">
          {page.desc}
        </p>
      </div>

      {/* Right Header Actions */}
      <div className="flex items-center gap-3">
        {/* Network Connection Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold">
          <span className={`w-2 h-2 rounded-full ${connected ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500'}`} />
          <span className="text-slate-200 hidden xs:inline">{connected ? 'Connected' : 'Offline'}</span>
          <span className="text-[10px] text-slate-400 hidden md:inline border-l border-slate-800 pl-2">Jio Fiber</span>
        </div>

        {/* Notifications Popover Trigger */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors relative"
            aria-label="Notifications"
          >
            <Bell className="w-4.5 h-4.5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full ring-2 ring-slate-950" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 mb-3">
                <span className="text-xs font-bold text-slate-100 uppercase tracking-wider">Notifications</span>
                <span className="text-[10px] text-indigo-400 font-semibold cursor-pointer">Mark all as read</span>
              </div>
              <div className="space-y-3">
                {mockNotifications.map((n) => {
                  const Icon = n.icon;
                  return (
                    <div key={n.id} className="flex items-start gap-3 p-2 rounded-xl bg-slate-800/40 border border-slate-800">
                      <Icon className={`w-4 h-4 mt-0.5 ${n.color}`} />
                      <div className="flex-1 text-left">
                        <h5 className="text-xs font-semibold text-slate-200">{n.title}</h5>
                        <p className="text-[11px] text-slate-400 mt-0.5">{n.desc}</p>
                        <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Avatar */}
        <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
          <img
            src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"}
            alt="User Avatar"
            className="w-8 h-8 rounded-full border border-indigo-500/40 object-cover cursor-pointer hover:opacity-90"
          />
        </div>
      </div>
    </header>
  );
}
