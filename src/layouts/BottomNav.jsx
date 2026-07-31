import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Gauge,
  Wifi,
  BarChart3,
  Menu,
  X,
  Home,
  MapPin,
  History,
  Activity,
  Lightbulb,
  FileText,
  Settings
} from 'lucide-react';

export default function BottomNav() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const primaryItems = [
    { label: 'Dash', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Speed', path: '/speed-test', icon: Gauge },
    { label: 'Network', path: '/my-network', icon: Wifi },
    { label: 'Compare', path: '/isp-compare', icon: BarChart3 }
  ];

  const drawerItems = [
    { label: 'Home Analysis', path: '/home-analysis', icon: Home },
    { label: 'Area Analysis', path: '/area-analysis', icon: MapPin },
    { label: 'History', path: '/history', icon: History },
    { label: 'Analytics', path: '/analytics', icon: Activity },
    { label: 'Recommendations', path: '/recommendations', icon: Lightbulb },
    { label: 'Reports', path: '/reports', icon: FileText },
    { label: 'Settings', path: '/settings', icon: Settings }
  ];

  return (
    <>
      {/* Drawer Overlay */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Slide-out Mobile Menu Drawer */}
      <div
        className={`fixed inset-y-0 right-0 z-50 w-72 bg-slate-900 border-l border-slate-800 p-5 transform transition-transform duration-300 ease-in-out lg:hidden flex flex-col justify-between ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <span className="text-base font-bold text-slate-100">More Features</span>
            <button
              onClick={() => setDrawerOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="space-y-1">
            {drawerItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setDrawerOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      isActive ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Fixed Bottom Nav Bar for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-slate-950/95 border-t border-slate-800/90 backdrop-blur-md lg:hidden px-2 py-1.5 flex items-center justify-around">
        {primaryItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
                  isActive ? 'text-indigo-400 font-bold' : 'text-slate-400 font-medium'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px]">{item.label}</span>
            </NavLink>
          );
        })}

        <button
          onClick={() => setDrawerOpen(!drawerOpen)}
          className="flex flex-col items-center gap-1 py-1 px-3 text-slate-400 font-medium"
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px]">More</span>
        </button>
      </div>
    </>
  );
}
