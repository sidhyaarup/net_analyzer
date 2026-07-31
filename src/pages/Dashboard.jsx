import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ScoreRing from '../components/ui/ScoreRing';
import MetricCard from '../components/ui/MetricCard';
import StatusBadge from '../components/ui/StatusBadge';
import LoadingSkeleton from '../components/ui/LoadingSkeleton';
import ErrorState from '../components/ui/ErrorState';
import Tooltip from '../components/ui/Tooltip';
import { networkService } from '../services/networkService';
import { USE_CASE_SUITABILITY } from '../data/mockData';
import {
  Download,
  Upload,
  Activity,
  Wifi,
  Radio,
  Globe,
  Tv,
  Video,
  Gamepad2,
  UploadCloud,
  ChevronRight,
  ShieldCheck,
  Zap
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [networkState, setNetworkState] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    networkService
      .getCurrentNetwork()
      .then((res) => {
        setNetworkState(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <LoadingSkeleton type="card" count={1} />
        <LoadingSkeleton type="metric" count={6} />
      </div>
    );
  }

  if (error || !networkState) {
    return <ErrorState onRetry={() => window.location.reload()} />;
  }

  const latest = networkState.latestTest;

  const useCaseIconMap = {
    Globe,
    Tv,
    Video,
    Gamepad2,
    UploadCloud
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Top Banner: Quick Summary & Quick Action */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Connection Active</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            {networkState.isp} ({networkState.connectionType})
          </h2>
          <p className="text-xs text-slate-400">
            Connected to {networkState.server} • IP: {networkState.ipAddress}
          </p>
        </div>

        <button
          onClick={() => navigate('/speed-test')}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition-all active:scale-95 self-start md:self-auto"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Run Live Speed Test</span>
        </button>
      </div>

      {/* Hero Section: Health Gauge + Key Hero Metric Highlight */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {/* Central Score Card */}
        <div className="lg:col-span-1">
          <ScoreRing
            score={latest.healthScore}
            subtitle="Based on your latest network test"
            onRunTest={() => navigate('/speed-test')}
          />
        </div>

        {/* Quick Insights & High Priority Recommendation Summary */}
        <div className="lg:col-span-2 p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/70 flex flex-col justify-between shadow-xl">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-indigo-400" />
                <span>Instant 5-Second Network Diagnosis</span>
              </h3>
              <StatusBadge status={latest.status} />
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Your connection delivers <strong className="text-white font-mono-code">82.4 Mbps download</strong> speed with a rapid <strong className="text-white font-mono-code">19 ms response latency</strong>.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800">
                <span className="text-xs text-slate-400 block font-medium">Download Velocity</span>
                <span className="text-lg font-bold text-emerald-400 font-mono-code">82.4 Mbps</span>
                <span className="text-[11px] text-slate-400 block mt-0.5">Suitable for 4K streaming</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-800/40 border border-slate-800">
                <span className="text-xs text-slate-400 block font-medium">Latency & Jitter</span>
                <span className="text-lg font-bold text-blue-400 font-mono-code">19 ms / 3.2 ms</span>
                <span className="text-[11px] text-slate-400 block mt-0.5">Ideal for Zoom & gaming</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400">
              💡 Minor 1% packet loss detected in Bedroom location.
            </span>
            <button
              onClick={() => navigate('/recommendations')}
              className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1"
            >
              <span>View Recommendations</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-extrabold text-white">Current Network Metrics</h3>
            <p className="text-xs text-slate-400">Hover over any metric title for plain-English technical explanations</p>
          </div>
          <button
            onClick={() => navigate('/my-network')}
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1"
          >
            <span>Full Network Overview</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetricCard
            title="Download"
            metricKey="download"
            value="82.4"
            unit="Mbps"
            status="Excellent"
            trend={latest.trend.download}
            explanation="Fast file downloads and instant video loading."
            icon={Download}
            glowColor="blue"
          />

          <MetricCard
            title="Upload"
            metricKey="upload"
            value="28.1"
            unit="Mbps"
            status="Excellent"
            trend={latest.trend.upload}
            explanation="Smooth video calls and fast cloud backups."
            icon={Upload}
            glowColor="emerald"
          />

          <MetricCard
            title="Ping (Latency)"
            metricKey="ping"
            value="19"
            unit="ms"
            status="Excellent"
            trend={latest.trend.ping}
            explanation="Ultra-responsive connection delay."
            icon={Activity}
            glowColor="indigo"
          />

          <MetricCard
            title="Jitter"
            metricKey="jitter"
            value="3.2"
            unit="ms"
            status="Excellent"
            explanation="Low ping variation prevents lagging spikes."
            icon={Radio}
            glowColor="blue"
          />

          <MetricCard
            title="Packet Loss"
            metricKey="packetLoss"
            value="1.0"
            unit="%"
            status="Good"
            explanation="Small 1.0% drop detected. Connection stays stable."
            icon={Wifi}
            glowColor="amber"
          />

          <MetricCard
            title="Signal Strength"
            metricKey="signalStrength"
            value="-58"
            unit="dBm"
            status="Excellent"
            explanation="Strong Wi-Fi 6 signal near router."
            icon={Wifi}
            glowColor="emerald"
          />
        </div>
      </div>

      {/* Use-Case Suitability Analysis Grid */}
      <div>
        <div className="mb-4">
          <h3 className="text-lg font-extrabold text-white">Use-Case Suitability Analysis</h3>
          <p className="text-xs text-slate-400">What your current connection is capable of handling right now</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {USE_CASE_SUITABILITY.map((item, idx) => {
            const Icon = useCaseIconMap[item.icon] || Globe;
            return (
              <div key={idx} className="p-4 rounded-2xl glass-card border border-slate-800 bg-slate-900/60 flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-slate-800 text-indigo-400 border border-slate-700/60 mt-0.5">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-bold text-slate-100">{item.title}</h4>
                    <StatusBadge status={item.status} size="sm" />
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
