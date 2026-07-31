import React from 'react';
import { ShieldCheck, ShieldAlert, ShieldX } from 'lucide-react';
import Tooltip from './Tooltip';
import { getConfidenceBadge } from '../../utils/formatters';

export default function ConfidenceBadge({ confidence = 'High', testCount = 0, showDetails = false }) {
  const badgeInfo = getConfidenceBadge(confidence, testCount);
  
  let Icon = ShieldCheck;
  if (badgeInfo.level === 'Medium') Icon = ShieldAlert;
  if (badgeInfo.level === 'Low') Icon = ShieldX;

  const content = (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold ${badgeInfo.bg} ${badgeInfo.text} ${badgeInfo.border}`}>
      <Icon className="w-3.5 h-3.5" />
      <span>Confidence: {badgeInfo.level}</span>
    </div>
  );

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <Tooltip text={badgeInfo.countText} title={`Confidence Score (${badgeInfo.level})`}>
        {content}
      </Tooltip>
      
      {showDetails && badgeInfo.level === 'Low' && (
        <p className="text-[11px] text-amber-400/90 font-normal mt-0.5">
          ⚠️ Only {testCount} tests available. More measurements recommended before making a final choice.
        </p>
      )}
    </div>
  );
}
