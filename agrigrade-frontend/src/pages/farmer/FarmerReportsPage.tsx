import React from 'react';
import { FileSpreadsheet, Download, TrendingUp, Award, Sprout } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export const FarmerReportsPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142018] tracking-tight">Farm Analytics & Quality Reports</h1>
          <p className="text-xs sm:text-sm text-[#526158] mt-1">
            Download seasonal harvest reports, Mandi price trends, and grade distribution metrics.
          </p>
        </div>

        <button
          onClick={() => alert('Harvest Quality CSV Report exported successfully.')}
          className="px-5 py-2.5 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] text-white font-bold text-xs rounded-xl hover:from-[#1B5E20] hover:to-[#144D19] transition-all shadow-sm flex items-center gap-2"
        >
          <Download className="w-4 h-4" /> Export CSV Report
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="ag-card ag-card-hover rounded-3xl p-5 sm:p-6">
          <span className="text-[11px] font-bold text-[#526158] block uppercase tracking-wider">Grade A Premium Ratio</span>
          <div className="text-3xl font-black text-[#2E7D32] my-1.5 tabular-nums">85.4%</div>
          <p className="text-xs text-[#526158]">Highest price tier ratio</p>
        </div>
        <div className="ag-card ag-card-hover rounded-3xl p-5 sm:p-6">
          <span className="text-[11px] font-bold text-[#526158] block uppercase tracking-wider">Average Net Realization</span>
          <div className="text-3xl font-black text-[#142018] my-1.5 tabular-nums">₹25.80 / KG</div>
          <p className="text-xs text-[#2E7D32] font-semibold">+14% vs un-graded farmgate</p>
        </div>
        <div className="ag-card ag-card-hover rounded-3xl p-5 sm:p-6">
          <span className="text-[11px] font-bold text-[#526158] block uppercase tracking-wider">Total Volume Graded</span>
          <div className="text-3xl font-black text-[#142018] my-1.5 tabular-nums">3,700 KG</div>
          <p className="text-xs text-[#526158]">Banana G9 & Tomato CO-3</p>
        </div>
      </div>

      {/* Detailed Quality Breakdown */}
      <div className="ag-card rounded-3xl p-6 space-y-5">
        <h3 className="font-extrabold text-base text-[#142018]">Quality Grade Distribution Analysis</h3>

        <div className="space-y-4 text-xs">
          <div>
            <div className="flex justify-between font-bold mb-1.5">
              <span className="text-[#142018]">Grade A Premium (Score 90-100)</span>
              <span className="text-[#2E7D32] tabular-nums">85.4% (3,160 KG)</span>
            </div>
            <div className="w-full h-3 bg-[#EEF8F0] rounded-full overflow-hidden border border-[#D4E7D8]">
              <div className="h-full bg-gradient-to-r from-[#2E7D32] to-[#43A047] rounded-full" style={{ width: '85.4%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-bold mb-1.5">
              <span className="text-[#142018]">Grade B Standard (Score 80-89)</span>
              <span className="text-[#2E7D32] tabular-nums">14.6% (540 KG)</span>
            </div>
            <div className="w-full h-3 bg-[#EEF8F0] rounded-full overflow-hidden border border-[#D4E7D8]">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: '14.6%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
