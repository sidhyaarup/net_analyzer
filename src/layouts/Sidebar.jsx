import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Gauge,
  Wifi,
  BarChart3,
  Home,
  MapPin,
  History,
  FileText,
  Settings,
  HelpCircle,
  Activity,
  Zap,
  Lightbulb
} from 'lucide-react';

export default function Sidebar({ connected = true, user }) {
  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Speed Test', path: '/speed-test', icon: Gauge },
    { label: 'My Network', path: '/my-network', icon: Wifi },
    { label: 'ISP Comparison', path: '/isp-compare', icon: BarChart3 },
    { label: 'Home Analysis', path: '/home-analysis', icon: Home },
    { label: 'Area Analysis', path: '/area-analysis', icon: MapPin },
    { label: 'History', path: '/history', icon: History },
    { label: 'Analytics', path: '/analytics', icon: Activity },
    { label: 'Recommendations', path: '/recommendations', icon: Lightbulb },
    { label: 'Reports', path: '/reports', icon: FileText },
    { label: 'Settings', path: '/settings', icon: Settings }
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-slate-800/80 bg-slate-950/90 text-slate-300 min-h-screen sticky top-0 backdrop-blur-md z-30">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
        <NavLink to="/dashboard" className="flex items-center gap-2.5 group">
          <div className="p-2 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 text-white shadow-lg shadow-indigo-600/30 group-hover:scale-105 transition-transform">
            <Zap className="w-5 h-5 fill-current" />
          </div>
          <div>
            <span className="text-lg font-black tracking-tight text-white flex items-center gap-1">
              NetSense <span className="text-xs px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-bold border border-indigo-500/30">AI</span>
            </span>
            <span className="text-[10px] text-slate-400 font-medium block">Network Intelligence</span>
          </div>
        </NavLink>
      </div>

      {/* Connection Indicator Bar */}
      <div className="px-4 py-3 mx-4 mt-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className={`relative flex h-2.5 w-2.5`}>
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${connected ? 'bg-emerald-400' : 'bg-rose-400'}`} />
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${connected ? 'bg-emerald-500' : 'bg-rose-500'}`} />
          </span>
          <span className="font-semibold text-slate-200">{connected ? 'Connected' : 'Offline'}</span>
        </div>
        <span className="text-[10px] text-slate-400 font-mono-code">19 ms</span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? 'bg-indigo-600/90 text-white shadow-md shadow-indigo-600/20 border border-indigo-500/40'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/60'
                }`
              }
            >
              <Icon className="w-4.5 h-4.5" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer User Profile & Help */}
      <div className="p-4 border-t border-slate-800/80 space-y-3 bg-slate-950/60">
        <button
          onClick={() => alert('NetSense AI Knowledgebase & Support')}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 transition-colors"
        >
          <HelpCircle className="w-4 h-4 text-slate-400" />
          <span>Help & Documentation</span>
        </button>

        <div className="flex items-center gap-3 pt-2 border-t border-slate-800/60">
          <img
            src={user?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"}
            alt={user?.name || "User"}
            className="w-8 h-8 rounded-full border border-indigo-500/40 object-cover"
          />
          <div className="overflow-hidden">
            <h4 className="text-xs font-bold text-slate-200 truncate">{user?.name || "Alex Morgan"}</h4>
            <span className="text-[10px] text-slate-400 truncate block">{user?.email || "alex@example.com"}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
