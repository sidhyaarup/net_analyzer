import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info } from 'lucide-react';

export default function StatusBadge({ status = 'Excellent', size = 'md' }) {
  const normalized = status.toLowerCase();

  let styles = {
    bg: 'bg-emerald-500/15',
    text: 'text-emerald-400',
    border: 'border-emerald-500/30',
    icon: CheckCircle2,
    label: status
  };

  if (normalized.includes('good') || normalized.includes('optimal')) {
    styles = {
      bg: 'bg-blue-500/15',
      text: 'text-blue-400',
      border: 'border-blue-500/30',
      icon: CheckCircle2,
      label: status
    };
  } else if (normalized.includes('fair') || normalized.includes('warning') || normalized.includes('variable')) {
    styles = {
      bg: 'bg-amber-500/15',
      text: 'text-amber-400',
      border: 'border-amber-500/30',
      icon: AlertTriangle,
      label: status
    };
  } else if (normalized.includes('poor') || normalized.includes('weak') || normalized.includes('critical')) {
    styles = {
      bg: 'bg-rose-500/15',
      text: 'text-rose-400',
      border: 'border-rose-500/30',
      icon: XCircle,
      label: status
    };
  } else if (normalized.includes('info') || normalized.includes('consistent')) {
    styles = {
      bg: 'bg-indigo-500/15',
      text: 'text-indigo-400',
      border: 'border-indigo-500/30',
      icon: Info,
      label: status
    };
  }

  const Icon = styles.icon;
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs gap-1' : 'px-2.5 py-1 text-xs gap-1.5 font-medium';

  return (
    <span className={`inline-flex items-center rounded-full border ${styles.bg} ${styles.text} ${styles.border} ${sizeClasses}`}>
      <Icon className={size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
      <span>{styles.label}</span>
    </span>
  );
}
