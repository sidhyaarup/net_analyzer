import React, { useState } from 'react';
import { USER_PROFILE } from '../data/mockData';
import { User, Shield, Bell, Database, Sun, Moon, Lock, Trash2, Download, Save, Check } from 'lucide-react';

export default function SettingsPage() {
  const [profile, setProfile] = useState(USER_PROFILE);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 shadow-xl flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-white">Settings & Privacy</h2>
          <p className="text-xs text-slate-400 mt-1">
            Manage your account details, anonymous telemetry participation, and alert parameters
          </p>
        </div>

        {saved && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Section 1: Profile */}
        <div className="p-6 rounded-3xl glass-card border border-slate-800 bg-slate-900/70 space-y-4 shadow-xl">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
            <User className="w-5 h-5 text-indigo-400" />
            <span>User Profile</span>
          </h3>

          <div className="flex items-center gap-4">
            <img
              src={profile.avatar}
              alt="Avatar"
              className="w-16 h-16 rounded-full border-2 border-indigo-500 object-cover shadow-lg"
            />
            <div>
              <button
                type="button"
                onClick={() => alert('Change profile photo...')}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700"
              >
                Change Avatar
              </button>
              <span className="text-[11px] text-slate-400 block mt-1">JPG or PNG, max 2MB</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Full Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Email Address</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Privacy Controls */}
        <div className="p-6 rounded-3xl glass-card border border-slate-800 bg-slate-900/70 space-y-4 shadow-xl">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
            <Shield className="w-5 h-5 text-indigo-400" />
            <span>Data Privacy & Telemetry</span>
          </h3>

          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800">
              <div>
                <span className="font-bold text-slate-100 block">Contribute Anonymous Network Measurements</span>
                <span className="text-slate-400 text-[11px]">
                  Helps improve community ISP comparison data. Exact home coordinates are never stored.
                </span>
              </div>
              <input
                type="checkbox"
                checked={profile.privacy.anonymousSharing}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    privacy: { ...profile.privacy, anonymousSharing: e.target.checked }
                  })
                }
                className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800">
              <div>
                <span className="font-bold text-slate-100 block">Share Approximate Neighborhood Location</span>
                <span className="text-slate-400 text-[11px]">
                  Used for regional zone leaderboards without exposing exact home address.
                </span>
              </div>
              <input
                type="checkbox"
                checked={profile.privacy.locationSharing}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    privacy: { ...profile.privacy, locationSharing: e.target.checked }
                  })
                }
                className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Notification Preferences */}
        <div className="p-6 rounded-3xl glass-card border border-slate-800 bg-slate-900/70 space-y-4 shadow-xl">
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
            <Bell className="w-5 h-5 text-indigo-400" />
            <span>Notification Alerts</span>
          </h3>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-800/30 border border-slate-800 cursor-pointer">
              <span className="text-slate-200">Alert on network degradation or ping spikes</span>
              <input type="checkbox" defaultChecked className="rounded bg-slate-800 border-slate-700 text-indigo-600" />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-800/30 border border-slate-800 cursor-pointer">
              <span className="text-slate-200">Weekly email performance report summary</span>
              <input type="checkbox" defaultChecked className="rounded bg-slate-800 border-slate-700 text-indigo-600" />
            </label>
          </div>
        </div>

        {/* Action Save Button */}
        <div className="flex items-center justify-between pt-4">
          <button
            type="button"
            onClick={() => alert('Exporting complete account archive...')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-semibold"
          >
            <Download className="w-4 h-4" />
            <span>Export My Data Archive</span>
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
}
