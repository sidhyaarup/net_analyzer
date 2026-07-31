import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';

export default function Tooltip({ text, title, children }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-flex items-center">
      {children ? (
        <div 
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-help"
        >
          {children}
        </div>
      ) : (
        <button
          type="button"
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          onClick={() => setIsOpen(!isOpen)}
          className="text-slate-400 hover:text-indigo-400 transition-colors p-0.5 rounded-full focus:outline-none focus:ring-1 focus:ring-indigo-500"
          aria-label="More info"
        >
          <HelpCircle className="w-4 h-4" />
        </button>
      )}

      {isOpen && (
        <div className="absolute z-50 bottom-full mb-2 left-1/2 -translate-x-1/2 w-64 p-3 bg-slate-900/95 border border-slate-700/80 rounded-xl shadow-2xl text-xs text-slate-300 backdrop-blur-md transition-all duration-150 animate-in fade-in zoom-in-95">
          {title && (
            <div className="font-semibold text-slate-100 mb-1 border-b border-slate-800 pb-1">
              {title}
            </div>
          )}
          <p className="leading-relaxed">{text}</p>
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900/95" />
        </div>
      )}
    </div>
  );
}
