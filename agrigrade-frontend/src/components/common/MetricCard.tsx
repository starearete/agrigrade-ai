import React from 'react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon: React.ReactNode;
  subtitle?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  icon,
  subtitle,
}) => {
  return (
    <div className="ag-card ag-card-hover rounded-2xl p-5 relative overflow-hidden group">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-[#2E7D32]/60 via-emerald-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="flex items-center justify-between gap-3 mb-3.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#526158]">{title}</span>
        <div className="w-10 h-10 bg-gradient-to-br from-[#EEF8F0] to-[#DDF2E1] text-[#1B5E20] border border-[#C5E6CC]/70 rounded-xl flex items-center justify-center shadow-2xs shrink-0">
          {icon}
        </div>
      </div>
      <div className="text-2xl sm:text-[26px] font-extrabold text-[#142018] tracking-tight tabular-nums leading-tight mb-1.5">{value}</div>
      {(change || subtitle) && (
        <div className="flex items-center gap-2 text-xs font-medium">
          {change && (
            <span
              className={`inline-flex items-center px-1.5 py-0.5 rounded-md text-[11px] font-bold tabular-nums ${
                isPositive ? 'bg-emerald-50 text-[#1B5E20]' : 'bg-red-50 text-[#B3261E]'
              }`}
            >
              {isPositive ? '↑' : '↓'} {change}
            </span>
          )}
          {subtitle && <span className="text-[#526158] truncate">{subtitle}</span>}
        </div>
      )}
    </div>
  );
};
