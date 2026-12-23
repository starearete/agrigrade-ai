import React from 'react';
import { PackageX } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  icon,
}) => {
  return (
    <div className="w-full py-14 px-6 flex flex-col items-center justify-center text-center ag-card rounded-3xl border-dashed border-[#C5E6CC]">
      <div className="w-14 h-14 bg-gradient-to-br from-[#EEF8F0] to-[#DDF2E1] border border-[#C5E6CC] text-[#2E7D32] rounded-2xl flex items-center justify-center mb-4 shadow-2xs">
        {icon || <PackageX className="w-7 h-7" />}
      </div>
      <h3 className="text-base sm:text-lg font-extrabold text-[#142018] mb-1.5">{title}</h3>
      <p className="text-xs sm:text-sm text-[#526158] max-w-md mb-6 leading-relaxed">{description}</p>

      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-5 py-2.5 bg-[#2E7D32] text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-[#1B5E20] transition-all shadow-sm hover:shadow-md"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
