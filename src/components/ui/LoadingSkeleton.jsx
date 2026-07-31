import React from 'react';

export default function LoadingSkeleton({ type = 'card', count = 1 }) {
  const skeletons = Array.from({ length: count });

  if (type === 'metric') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {skeletons.map((_, i) => (
          <div key={i} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse">
            <div className="flex items-center justify-between mb-4">
              <div className="w-24 h-4 bg-slate-800 rounded-md" />
              <div className="w-16 h-5 bg-slate-800 rounded-full" />
            </div>
            <div className="w-32 h-8 bg-slate-800 rounded-lg mb-2" />
            <div className="w-40 h-3 bg-slate-800/60 rounded-md" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse">
        <div className="w-48 h-5 bg-slate-800 rounded-md mb-2" />
        <div className="w-64 h-3 bg-slate-800/60 rounded-md mb-6" />
        <div className="w-full h-64 bg-slate-800/40 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {skeletons.map((_, i) => (
        <div key={i} className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse space-y-3">
          <div className="w-1/3 h-5 bg-slate-800 rounded" />
          <div className="w-3/4 h-4 bg-slate-800/60 rounded" />
          <div className="w-1/2 h-4 bg-slate-800/40 rounded" />
        </div>
      ))}
    </div>
  );
}
