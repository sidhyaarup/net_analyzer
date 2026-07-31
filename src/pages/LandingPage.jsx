import React from 'react';
import { Link } from 'react-router-dom';
import {
  Zap,
  Gauge,
  BarChart3,
  Home,
  MapPin,
  ShieldCheck,
  ArrowRight,
  CheckCircle,
  HelpCircle,
  Activity,
  Globe
} from 'lucide-react';

export default function LandingPage() {
  const faqs = [
    {
      q: "How does NetSense AI measure network health?",
      a: "NetSense AI measures download speed, upload bandwidth, latency (ping), jitter, and packet loss simultaneously against dedicated low-latency edge servers."
    },
    {
      q: "How is ISP Comparison different from standard speed tests?",
      a: "Standard speed tests only show your current speed. NetSense AI aggregates field measurements from your location and home to compare ISP performance scientifically with statistical confidence ratings."
    },
    {
      q: "Is my location data private?",
      a: "Yes. NetSense AI uses coarse, approximate neighborhood zones to group regional ISP performance. Exact home addresses are never exposed or shared."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      {/* Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 text-white shadow-lg shadow-indigo-600/30">
              <Zap className="w-5 h-5 fill-current" />
            </div>
            <span className="text-xl font-black tracking-tight text-white">
              NetSense <span className="text-xs px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-bold border border-indigo-500/30">AI</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/login" className="text-xs font-semibold text-slate-300 hover:text-white transition-colors">
              Log In
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-indigo-400 mb-6 animate-pulse">
          <ShieldCheck className="w-4 h-4" />
          <span>Scientific ISP & Network Performance Intelligence</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight">
          Understand Your Network. <br />
          <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Choose Your Best Connection.
          </span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Measure network performance, compare ISP reliability, analyze your home coverage, and make data-driven connectivity decisions.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/speed-test"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 transition-all active:scale-95"
          >
            <Gauge className="w-5 h-5" />
            <span>Run Network Test</span>
          </Link>
          <Link
            to="/isp-compare"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-sm transition-all"
          >
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            <span>Explore ISP Performance</span>
          </Link>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center mb-14">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Beyond a Simple Speed Test</h2>
          <p className="text-sm text-slate-400 mt-2">Comprehensive network metrics decoded into plain English</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/60">
            <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 w-max mb-4">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Scientific ISP Comparison</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Compare actual measured download, upload, ping, and jitter metrics with confidence scoring based on statistical test counts.
            </p>
          </div>

          <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/60">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-max mb-4">
              <Home className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Home Room Heatmap</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Map signal penetration across your Living Room, Bedrooms, and Study to find router blind spots and optimal ISP signal strength.
            </p>
          </div>

          <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/60">
            <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-400 border border-blue-500/20 w-max mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-100">Area Intelligence Map</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Discover which internet providers deliver the highest bandwidth and stability in your exact neighborhood.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-white">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 text-left">
              <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-indigo-400" />
                <span>{faq.q}</span>
              </h4>
              <p className="text-xs text-slate-400 mt-2 pl-6 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-slate-950 py-8 text-center text-xs text-slate-500">
        <p>© 2026 NetSense AI. All rights reserved. Intelligent ISP & Network Performance Intelligence.</p>
      </footer>
    </div>
  );
}
