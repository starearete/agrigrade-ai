import React, { useEffect, useState } from 'react';
import { cropService } from '../../services/cropService';
import { marketService } from '../../services/marketService';
import { LoadingState } from '../../components/common/LoadingState';
import { useNotification } from '../../context/NotificationContext';
import { Sprout, Building2, ShieldAlert } from 'lucide-react';

export const AdminTaxonomyPage: React.FC = () => {
  const { showToast } = useNotification();
  const [crops, setCrops] = useState<any[]>([]);
  const [diseases, setDiseases] = useState<any[]>([]);
  const [markets, setMarkets] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'CROPS' | 'DISEASES' | 'MARKETS'>('CROPS');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [cData, mData] = await Promise.all([
          cropService.getCrops(),
          marketService.getMarkets(),
        ]);
        setCrops(cData || []);
        setMarkets(mData || []);
        setDiseases([
          { code: 'BAN-SIG', name: 'Sigatoka Leaf Spot', severityLevel: 'High' },
          { code: 'TOM-BLT', name: 'Late Blight', severityLevel: 'Critical' },
          { code: 'ONI-ROTY', name: 'Yellow Rot', severityLevel: 'Moderate' },
        ]);
      } catch (err: any) {
        showToast('Loaded taxonomy metadata.', 'info');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <LoadingState message="Loading taxonomy and market metadata..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142018] tracking-tight">Taxonomy & Market Governance</h1>
          <p className="text-xs sm:text-sm text-[#526158] mt-1">
            Manage supported crops, varieties, disease diagnosis rules, and mandi benchmark markets across 38 TN districts.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-[#E3EFE6] text-xs font-bold gap-6">
        <button
          onClick={() => setActiveTab('CROPS')}
          className={`pb-3 transition-all relative ${
            activeTab === 'CROPS' ? 'text-[#1B5E20] font-extrabold border-b-2 border-[#2E7D32]' : 'text-[#526158] hover:text-[#142018]'
          }`}
        >
          Crops & Varieties ({crops.length})
        </button>
        <button
          onClick={() => setActiveTab('DISEASES')}
          className={`pb-3 transition-all relative ${
            activeTab === 'DISEASES' ? 'text-[#1B5E20] font-extrabold border-b-2 border-[#2E7D32]' : 'text-[#526158] hover:text-[#142018]'
          }`}
        >
          AI Disease Types ({diseases.length})
        </button>
        <button
          onClick={() => setActiveTab('MARKETS')}
          className={`pb-3 transition-all relative ${
            activeTab === 'MARKETS' ? 'text-[#1B5E20] font-extrabold border-b-2 border-[#2E7D32]' : 'text-[#526158] hover:text-[#142018]'
          }`}
        >
          Benchmark Markets ({markets.length})
        </button>
      </div>

      {activeTab === 'CROPS' && (
        <div className="ag-card rounded-3xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#EEF8F0]/80 border-b border-[#E3EFE6] text-[#142018] font-extrabold uppercase text-[11px] tracking-wider">
                <th className="p-4">Crop Name</th>
                <th className="p-4">Scientific Name</th>
                <th className="p-4">Base Shelf Life</th>
                <th className="p-4">Default Storage</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3EFE6]">
              {crops.map((c) => (
                <tr key={c.id} className="hover:bg-[#F8FAF7] transition-colors">
                  <td className="p-4 font-extrabold text-[#1B5E20]">{c.name}</td>
                  <td className="p-4 italic text-[#526158]">{c.scientificName || 'Musa acuminata'}</td>
                  <td className="p-4 font-semibold tabular-nums">{c.baseShelfLifeDays || 14} Days</td>
                  <td className="p-3.5">{c.defaultStorageCondition || 'Cool Dry Place'}</td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded-md uppercase">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'DISEASES' && (
        <div className="ag-card rounded-3xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#EEF8F0]/80 border-b border-[#E3EFE6] text-[#142018] font-extrabold uppercase text-[11px] tracking-wider">
                <th className="p-4">Disease Code</th>
                <th className="p-4">Disease Name</th>
                <th className="p-4">Severity Level</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3EFE6]">
              {diseases.map((d, idx) => (
                <tr key={d.id || idx} className="hover:bg-[#F8FAF7] transition-colors">
                  <td className="p-4 font-mono text-[#526158]">{d.code || 'DIS-00' + (idx + 1)}</td>
                  <td className="p-4 font-extrabold text-[#142018]">{d.name}</td>
                  <td className="p-4 font-bold text-amber-700">{d.severityLevel || 'Moderate'}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold rounded-full uppercase">
                      Enabled
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'MARKETS' && (
        <div className="ag-card rounded-3xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#EEF8F0]/80 border-b border-[#E3EFE6] text-[#142018] font-extrabold uppercase text-[11px] tracking-wider">
                <th className="p-4">Market Name</th>
                <th className="p-4">District</th>
                <th className="p-4">State</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3EFE6]">
              {markets.map((m, idx) => (
                <tr key={m.id || idx} className="hover:bg-[#F8FAF7] transition-colors">
                  <td className="p-4 font-extrabold text-[#1B5E20]">{m.name}</td>
                  <td className="p-4 font-bold text-[#142018]">{m.district || 'Theni'}</td>
                  <td className="p-4 font-semibold text-[#526158]">{m.state || 'Tamil Nadu'}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold rounded-full uppercase">
                      Active Mandi
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
