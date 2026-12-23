import React from 'react';

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const getBadgeStyle = (st: string) => {
    const formatted = st.toUpperCase();
    if (['ACTIVE', 'GRADE_A_PREMIUM', 'COMPLETED', 'ACCEPTED', 'ISSUED', 'VERIFIED', 'AI_VERIFIED'].includes(formatted)) {
      return {
        pill: 'bg-emerald-50/95 text-[#1B5E20] border-emerald-200 font-bold',
        dot: 'bg-emerald-600',
      };
    }
    if (['AI_GRADED', 'GRADE_B_STANDARD', 'LISTED', 'IN_TRANSIT', 'PROCESSING', 'NEGOTIATING', 'READY_FOR_AI'].includes(formatted)) {
      return {
        pill: 'bg-[#EEF8F0] text-[#2E7D32] border-[#C5E6CC] font-bold',
        dot: 'bg-[#2E7D32]',
      };
    }
    if (['PENDING', 'PENDING_AI', 'GRADE_C_COMMERCIAL', 'EXPIRING_SOON', 'UNVERIFIED', 'COUNTERED', 'LOW_CONFIDENCE'].includes(formatted)) {
      return {
        pill: 'bg-amber-50/95 text-amber-800 border-amber-200 font-bold',
        dot: 'bg-amber-500',
      };
    }
    if (['REJECTED', 'EXPIRED', 'CANCELLED', 'CROP_MISMATCH', 'SUSPENDED', 'DEACTIVATED', 'FAILED', 'AI_FAILED'].includes(formatted)) {
      return {
        pill: 'bg-rose-50/95 text-[#B3261E] border-rose-200 font-bold',
        dot: 'bg-rose-600',
      };
    }
    return {
      pill: 'bg-slate-50 text-slate-600 border-slate-200 font-semibold',
      dot: 'bg-slate-400',
    };
  };

  const styles = getBadgeStyle(status);
  const sizeClass = size === 'sm' ? 'px-2.5 py-0.5 text-[10px] gap-1.5' : 'px-3 py-1 text-[11px] gap-1.5';

  return (
    <span className={`inline-flex items-center rounded-full border uppercase tracking-wider shadow-2xs whitespace-nowrap ${sizeClass} ${styles.pill}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${styles.dot}`} />
      {status.replace(/_/g, ' ')}
    </span>
  );
};
