import React from 'react';
import { Clock, Calendar, CheckCircle2 } from 'lucide-react';
import { formatRemainingShelfLife } from '../../utils/formatters';

interface ShelfLifeWidgetProps {
  harvestDate: string;
  inspectionDate: string;
  cropAgeDays: number;
  remainingDays: number;
  confidence: number;
}

export const ShelfLifeWidget: React.FC<ShelfLifeWidgetProps> = ({
  harvestDate,
  inspectionDate,
  cropAgeDays,
  remainingDays,
  confidence,
}) => {
  return (
    <div className="ag-card rounded-3xl p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-[#E3EFE6] pb-3.5 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-gradient-to-br from-[#EEF8F0] to-[#D8EEDB] text-[#1B5E20] border border-[#CBEAD1] rounded-xl flex items-center justify-center">
            <Clock className="w-4 h-4 text-[#2E7D32]" />
          </div>
          <div>
            <h4 className="font-extrabold text-sm text-[#142018]">Shelf-Life & Freshness Engine</h4>
            <p className="text-[11px] text-[#526158]">AI Dynamic Predictive Model</p>
          </div>
        </div>
        <span className="px-3 py-1 bg-[#EEF8F0] text-[#1B5E20] border border-[#CBEAD1] text-xs font-bold rounded-full flex items-center gap-1 tabular-nums">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32]" /> {confidence}% Confidence
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-4">
        <div className="p-3.5 bg-[#F8FAF7] border border-[#E3EFE6] rounded-2xl">
          <span className="text-[#526158] block text-[11px]">Harvest Date</span>
          <span className="font-bold text-[#142018] tabular-nums">{harvestDate}</span>
        </div>
        <div className="p-3.5 bg-[#F8FAF7] border border-[#E3EFE6] rounded-2xl">
          <span className="text-[#526158] block text-[11px]">Inspection Date</span>
          <span className="font-bold text-[#142018] tabular-nums">{inspectionDate}</span>
        </div>
        <div className="p-3.5 bg-[#EEF8F0] border border-[#CBEAD1] rounded-2xl">
          <span className="text-[#526158] block text-[11px]">Dynamic Crop Age</span>
          <span className="font-extrabold text-[#1B5E20] tabular-nums">{cropAgeDays} {cropAgeDays === 1 ? 'day' : 'days'}</span>
        </div>
        <div className={`p-3.5 rounded-2xl border ${remainingDays <= 0 ? 'bg-red-50 border-red-200' : 'bg-[#EEF8F0]/60 border-[#CBEAD1]'}`}>
          <span className="text-[#526158] block text-[11px]">Estimated Remaining</span>
          <span className={`font-extrabold tabular-nums ${remainingDays <= 0 ? 'text-red-700' : 'text-[#2E7D32]'}`}>{formatRemainingShelfLife(remainingDays)}</span>
        </div>
      </div>

      {/* Freshness Bar */}
      <div>
        <div className="flex justify-between text-xs font-semibold mb-1.5">
          <span className="text-[#526158]">Freshness Index</span>
          <span className={`tabular-nums ${remainingDays <= 0 ? 'text-red-700 font-extrabold' : 'text-[#1B5E20]'}`}>
            {remainingDays <= 0 ? '0% (Expired / Non-Marketable)' : `${Math.max(10, Math.round(100 - cropAgeDays * 10))}% Optimal`}
          </span>
        </div>
        <div className="w-full h-2.5 bg-[#EEF8F0] rounded-full overflow-hidden border border-[#D4E7D8]">
          <div
            className={`h-full rounded-full transition-all duration-500 ${remainingDays <= 0 ? 'bg-red-500' : 'bg-gradient-to-r from-[#2E7D32] via-emerald-500 to-amber-500'}`}
            style={{ width: `${remainingDays <= 0 ? 100 : Math.max(10, Math.min(100, 100 - cropAgeDays * 10))}%` }}
          />
        </div>
      </div>
    </div>
  );
};
