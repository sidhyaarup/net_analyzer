// Formatters and helper utilities for NetSense AI

export function formatSpeed(value) {
  if (value === undefined || value === null) return '0 Mbps';
  return `${value.toFixed(1)} Mbps`;
}

export function formatPing(value) {
  if (value === undefined || value === null) return '0 ms';
  return `${Math.round(value)} ms`;
}

export function formatPercent(value) {
  if (value === undefined || value === null) return '0%';
  return `${value.toFixed(1)}%`;
}

export function formatSignal(value) {
  if (value === undefined || value === null) return '- dBm';
  return `${value} dBm`;
}

export function getHealthCategory(score) {
  if (score >= 85) return { label: 'Excellent', color: 'emerald', bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/30' };
  if (score >= 70) return { label: 'Good', color: 'blue', bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30' };
  if (score >= 50) return { label: 'Fair', color: 'amber', bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' };
  return { label: 'Poor', color: 'rose', bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/30' };
}

export function getConfidenceBadge(confidence, testCount) {
  switch (confidence?.toLowerCase()) {
    case 'high':
      return { label: 'High Confidence', level: 'High', color: 'emerald', text: 'text-emerald-400', bg: 'bg-emerald-500/15', border: 'border-emerald-500/30', countText: `Based on ${testCount} recent tests` };
    case 'medium':
      return { label: 'Medium Confidence', level: 'Medium', color: 'amber', text: 'text-amber-400', bg: 'bg-amber-500/15', border: 'border-amber-500/30', countText: `Based on ${testCount} recent tests` };
    case 'low':
    default:
      return { label: 'Low Confidence', level: 'Low', color: 'rose', text: 'text-rose-400', bg: 'bg-rose-500/15', border: 'border-rose-500/30', countText: `Only ${testCount} tests available. More measurements recommended.` };
  }
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

export const METRIC_TOOLTIPS = {
  download: "Download speed measures how fast data travels from the internet to your device. Higher is better for streaming 4K video, downloading large files, and loading websites quickly.",
  upload: "Upload speed measures how fast data travels from your device to the internet. Important for video calls, cloud backups, live streaming, and sending attachments.",
  ping: "Ping (latency) measures the reaction time of your connection—how quickly your device gets a response from a server. Lower is better for online gaming and smooth video calls.",
  jitter: "Jitter measures the variation in ping over time. High jitter causes lag spikes, choppy video calls, and stuttering during gaming. Lower is better.",
  packetLoss: "Packet loss represents the percentage of test data packets that failed to reach their destination. High packet loss causes disconnections and frozen video calls. 0% is ideal.",
  signalStrength: "Signal strength indicates your Wi-Fi or cellular signal power measured in dBm. Closer to -30 dBm is maximum strength, while below -75 dBm indicates weak coverage."
};
