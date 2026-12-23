import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-[#F8FAF7] ag-grid-bg p-6 text-center">
      <div className="max-w-md w-full ag-card rounded-3xl p-8 shadow-xl">
        <div className="w-16 h-16 bg-gradient-to-br from-[#EEF8F0] to-[#DDF2E1] border border-[#C5E6CC] text-[#1B5E20] rounded-2xl flex items-center justify-center mx-auto mb-4 font-black text-2xl">
          404
        </div>
        <h2 className="text-2xl font-extrabold text-[#142018] mb-2">Route Not Found</h2>
        <p className="text-sm text-[#526158] mb-6 leading-relaxed">
          The requested page or resource could not be found. Please check the URL or return to home.
        </p>
        <Link
          to="/"
          className="w-full py-3 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white font-bold text-xs rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-sm"
        >
          <Home className="w-4 h-4" /> Return to Home
        </Link>
      </div>
    </div>
  );
};
