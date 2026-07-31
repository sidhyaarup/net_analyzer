import React from 'react';
import { RECOMMENDATIONS } from '../data/mockData';
import StatusBadge from '../components/ui/StatusBadge';
import { Lightbulb, CheckCircle2, AlertTriangle, Info, Zap, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function RecommendationsPage() {
  const navigate = useNavigate();

  const getIcon = (type) => {
    switch (type) {
      case 'positive':
        return { icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' };
      case 'warning':
        return { icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20' };
      case 'opportunity':
        return { icon: Zap, color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' };
      default:
        return { icon: Info, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20' };
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="p-6 rounded-3xl glass-panel border border-slate-800 bg-slate-900/80 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-semibold mb-2">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>AI Diagnostic Engine</span>
          </div>
          <h2 className="text-2xl font-extrabold text-white">Network Recommendations</h2>
          <p className="text-xs text-slate-400 mt-1">
            Actionable optimizations derived directly from your empirical test measurements
          </p>
        </div>

        <button
          onClick={() => navigate('/speed-test')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all"
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>Run Fresh Test</span>
        </button>
      </div>

      <div className="space-y-4">
        {RECOMMENDATIONS.map((rec) => {
          const style = getIcon(rec.type);
          const Icon = style.icon;

          return (
            <div
              key={rec.id}
              className="p-6 rounded-3xl glass-card border border-slate-800 bg-slate-900/70 hover:border-slate-700 transition-all flex flex-col sm:flex-row items-start gap-5 shadow-xl"
            >
              <div className={`p-3 rounded-2xl ${style.bg} ${style.color} border ${style.border} shrink-0`}>
                <Icon className="w-6 h-6" />
              </div>

              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-slate-100">{rec.title}</h3>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                    {rec.category}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">{rec.description}</p>

                <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700/60 text-xs text-slate-200 flex items-center justify-between mt-3">
                  <span className="font-semibold text-indigo-300">Suggested Action: {rec.actionable}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
