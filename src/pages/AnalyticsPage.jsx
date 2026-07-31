import React, { useEffect, useState } from 'react';
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, CartesianGrid, Legend } from 'recharts';
import ChartCard from '../components/ui/ChartCard';
import { networkService } from '../services/networkService';
import { Activity, Download, Upload, Radio } from 'lucide-react';

export default function AnalyticsPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    networkService.getTrendSeries().then((res) => setData(res.data));
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 shadow-xl">
        <h2 className="text-2xl font-extrabold text-white">Performance Analytics</h2>
        <p className="text-xs text-slate-400 mt-1">
          Deep-dive analysis comparing metric stability, jitter variance, and bandwidth distributions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bandwidth Performance Over Time */}
        <ChartCard
          title="Download vs Upload Speed (Mbps)"
          subtitle="Measures maximum network throughput"
          tooltipText="Monitors maximum throughput recorded during test cycles."
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              <Line type="monotone" dataKey="download" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} name="Download (Mbps)" />
              <Line type="monotone" dataKey="upload" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} name="Upload (Mbps)" />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Health Score & Packet Loss Distribution */}
        <ChartCard
          title="Overall Health Score Trend (/100)"
          subtitle="Composite network quality metric"
          tooltipText="Calculated from download, latency, jitter, and packet loss."
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
              <YAxis domain={[0, 100]} stroke="#64748b" fontSize={11} />
              <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
              <Bar dataKey="score" fill="#6366f1" radius={[6, 6, 0, 0]} name="Health Score" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
}
