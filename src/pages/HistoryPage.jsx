import React, { useEffect, useState } from 'react';
import { networkService } from '../services/networkService';
import DataTable from '../components/ui/DataTable';
import StatusBadge from '../components/ui/StatusBadge';
import { formatDate } from '../utils/formatters';
import { Download, Upload, Calendar, Filter, FileSpreadsheet, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HistoryPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    networkService.getTestHistory().then((res) => setHistory(res.data));
  }, []);

  const columns = [
    {
      header: 'Date & Time',
      key: 'date',
      render: (val) => <span className="font-medium text-slate-200 text-xs">{formatDate(val)}</span>
    },
    {
      header: 'ISP',
      key: 'isp',
      render: (val) => <span className="font-bold text-white text-xs">{val}</span>
    },
    {
      header: 'Connection',
      key: 'connection',
      render: (val) => <span className="text-slate-400 text-xs font-mono-code">{val}</span>
    },
    {
      header: 'Download',
      key: 'download',
      render: (val) => <span className="font-bold text-emerald-400 text-xs font-mono-code">{val} Mbps</span>
    },
    {
      header: 'Upload',
      key: 'upload',
      render: (val) => <span className="font-bold text-blue-400 text-xs font-mono-code">{val} Mbps</span>
    },
    {
      header: 'Ping',
      key: 'ping',
      render: (val) => <span className="font-semibold text-indigo-400 text-xs font-mono-code">{val} ms</span>
    },
    {
      header: 'Loss',
      key: 'packetLoss',
      render: (val) => <span className="text-amber-400 text-xs font-mono-code">{val}%</span>
    },
    {
      header: 'Score',
      key: 'score',
      render: (val) => (
        <span className="font-black text-white bg-slate-800 px-2 py-0.5 rounded text-xs border border-slate-700 font-mono-code">
          {val}/100
        </span>
      )
    },
    {
      header: 'Location',
      key: 'location',
      render: (val) => <span className="text-slate-300 text-xs">{val}</span>
    },
    {
      header: 'Status',
      key: 'status',
      render: (val) => <StatusBadge status={val} size="sm" />
    }
  ];

  const exportCSV = () => {
    alert('Exporting historical network logs to CSV file...');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 shadow-xl">
        <div>
          <h2 className="text-2xl font-extrabold text-white">Historical Test Records</h2>
          <p className="text-xs text-slate-400 mt-1">
            Complete archive of your diagnostic tests and room location benchmarks
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition-all"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => navigate('/speed-test')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Run New Test</span>
          </button>
        </div>
      </div>

      {/* Main Data Table */}
      <DataTable
        columns={columns}
        data={history}
        searchPlaceholder="Search by ISP, location, connection..."
        itemsPerPage={6}
      />
    </div>
  );
}
