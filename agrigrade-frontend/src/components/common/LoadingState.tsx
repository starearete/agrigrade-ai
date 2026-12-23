import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
  height?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading agricultural data...',
  height = 'h-64',
}) => {
  return (
    <div className={`w-full ${height} flex flex-col items-center justify-center text-center p-8 ag-card rounded-3xl`}>
      <div className="w-12 h-12 rounded-2xl bg-[#EEF8F0] border border-[#C5E6CC] flex items-center justify-center mb-3.5 shadow-2xs">
        <Loader2 className="w-6 h-6 text-[#2E7D32] animate-spin" />
      </div>
      <p className="text-sm font-semibold text-[#1B5E20]">{message}</p>
      <p className="text-xs text-[#526158] mt-1">Synchronizing live market & quality records</p>
    </div>
  );
};
