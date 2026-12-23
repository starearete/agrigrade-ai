import React, { useState, useEffect } from 'react';
import { certificateService } from '../../services/certificateService';
import { AiCertificate } from '../../types/ai';
import { StatusBadge } from '../../components/common/StatusBadge';
import { CertificatePreviewModal } from '../../components/farmer/CertificatePreviewModal';
import { LoadingState } from '../../components/common/LoadingState';
import { EmptyState } from '../../components/common/EmptyState';
import { Award, ShieldCheck, Eye, ExternalLink } from 'lucide-react';
import { formatDate } from '../../utils/formatters';

export const FarmerCertificatesPage: React.FC = () => {
  const [certificates, setCertificates] = useState<AiCertificate[]>([]);
  const [selectedCert, setSelectedCert] = useState<AiCertificate | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const data = await certificateService.getCertificatesForFarmer();
        setCertificates(data);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCertificates();
  }, []);

  if (isLoading) return <LoadingState message="Loading your digital quality passports..." />;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142018] tracking-tight">AI Digital Passports & Certificates</h1>
        <p className="text-xs sm:text-sm text-[#526158] mt-1">
          Cryptographically signed (SHA-256) digital passports generated after AI quality inspection.
        </p>
      </div>

      {certificates.length === 0 ? (
        <EmptyState
          title="No Certificates Issued Yet"
          description="Certificates are automatically generated after your farm batch undergoes AI quality grading."
          actionLabel="Scan Batch Now"
          onAction={() => (window.location.href = '/farmer/batches/create')}
        />
      ) : (
        <div className="grid sm:grid-cols-2 gap-5">
          {certificates.map((cert) => (
            <div key={cert.id} className="ag-card ag-card-hover rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#E3EFE6] pb-3.5 mb-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 bg-gradient-to-br from-[#EEF8F0] to-[#D8EEDB] text-[#1B5E20] rounded-xl flex items-center justify-center font-bold border border-[#CBEAD1]">
                      <Award className="w-4 h-4 text-[#2E7D32]" />
                    </div>
                    <div>
                      <p className="font-mono font-bold text-xs text-[#142018]">{cert.certificateNumber}</p>
                      <p className="text-[11px] text-[#526158] tabular-nums">{formatDate(cert.issuedAt)}</p>
                    </div>
                  </div>
                  <StatusBadge status={cert.status} size="sm" />
                </div>

                <h4 className="font-extrabold text-base sm:text-lg text-[#142018] mb-3 tracking-tight">
                  {cert.cropName} <span className="text-[#2E7D32]">({cert.varietyName})</span>
                </h4>

                <div className="bg-[#F8FAF7] border border-[#E3EFE6] p-3.5 rounded-2xl text-xs space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-[#526158]">Grade</span>
                    <span className="font-extrabold text-[#1B5E20]">{cert.qualityGrade.replace(/_/g, ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#526158]">Quality Score</span>
                    <span className="font-extrabold text-[#2E7D32] tabular-nums">{cert.qualityScore} / 100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#526158]">Est. Shelf-Life</span>
                    <span className="font-bold text-[#142018] tabular-nums">{cert.estimatedRemainingDays} days remaining</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="flex-1 py-2.5 bg-[#EEF8F0] border border-[#CBEAD1] text-[#1B5E20] font-bold text-xs rounded-xl hover:bg-[#DDF2E1] transition-colors flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" /> Passport Preview
                </button>
                <a
                  href={`/verify-certificate/${cert.certificateNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-white border border-[#D4E7D8] text-[#2E7D32] rounded-xl hover:bg-[#EEF8F0] transition-colors"
                  title="Verify Online"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedCert && (
        <CertificatePreviewModal
          certificate={selectedCert}
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </div>
  );
};
