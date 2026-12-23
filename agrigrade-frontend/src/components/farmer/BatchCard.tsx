import React, { useState } from 'react';
import { ProductBatch } from '../../types/batch';
import { StatusBadge } from '../common/StatusBadge';
import { formatDate, formatQuantity } from '../../utils/formatters';
import { getCropFallbackImage, resolveImageUrl, handleImageError, calculateDynamicShelfLife } from '../../utils/cropImages';
import { translateCrop, translateVariety } from '../../utils/cropTranslations';
import { useLanguage } from '../../context/LanguageContext';
import { Link, useNavigate } from 'react-router-dom';
import { ScanLine, Award, MapPin, Eye, ShoppingBag, CheckCircle2, AlertCircle, Clock, Send, X, Tag } from 'lucide-react';
import { ListProductModal } from './ListProductModal';

interface BatchCardProps {
  batch: ProductBatch;
  onRefresh?: () => void;
}

export const BatchCard: React.FC<BatchCardProps> = ({ batch, onRefresh }) => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const isTa = language === 'ta';
  const [showListModal, setShowListModal] = useState<boolean>(false);
  const [showOfferModal, setShowOfferModal] = useState<boolean>(false);

  const [targetBuyer, setTargetBuyer] = useState<string>('');
  const [offerQty, setOfferQty] = useState<string>('');
  const [offerPrice, setOfferPrice] = useState<string>('');
  const [offerNotes, setOfferNotes] = useState<string>('');

  const userPhoto = batch.photos?.find((p) => p.previewUrl && !p.previewUrl.includes('crop_image') && !p.previewUrl.includes('data:image/svg+xml'))?.previewUrl;
  const rawImg = userPhoto || batch.photos?.[0]?.previewUrl || batch.images?.[0]?.imageUrl;
  const primaryImg = resolveImageUrl(rawImg, batch.cropName);

  const gUpper = (batch.assignedGrade || '').toUpperCase();

  const isGradedOrVerified = (
    batch.status === 'AI_VERIFIED' ||
    batch.status === 'AI_GRADED' ||
    batch.status === 'LISTED' ||
    batch.inspectionLocked ||
    (batch.assignedGrade && batch.assignedGrade !== 'NONE' && batch.assignedGrade !== 'PENDING')
  );

  const isRejected = isGradedOrVerified && (
    batch.assignedGrade === 'REJECT' ||
    batch.assignedGrade === 'REJECTED' ||
    batch.assignedGrade === 'Reject' ||
    batch.assignedGrade === 'QUARANTINED-REJECT' ||
    gUpper.includes('REJECT')
  );

  const isVerified = isGradedOrVerified && !isRejected;
  const isListed = batch.status === 'LISTED';

  const shelfLifeDays = isRejected
    ? 0
    : calculateDynamicShelfLife(batch.cropName, batch.harvestDate, batch.assignedGrade);

  const expiryDate = new Date(Date.now() + shelfLifeDays * 24 * 60 * 60 * 1000).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  let gradeDisplay = 'Pending Inspection';
  if (isGradedOrVerified) {
    const score = isRejected ? 0 : (batch.qualityScore ?? (gUpper.includes('GRADE_A') ? 95 : gUpper.includes('GRADE_B') ? 80 : gUpper.includes('GRADE_C') ? 65 : 85));
    const scoreStr = ` (${score}%)`;

    if (isRejected) {
      gradeDisplay = `REJECTED (0%)`;
    } else if (gUpper.includes('GRADE_A') || gUpper.includes('GRADE A') || gUpper === 'A') {
      gradeDisplay = `GRADE A PREMIUM${scoreStr}`;
    } else if (gUpper.includes('GRADE_B') || gUpper.includes('GRADE B') || gUpper === 'B') {
      gradeDisplay = `GRADE B STANDARD${scoreStr}`;
    } else if (gUpper.includes('GRADE_C') || gUpper.includes('GRADE C') || gUpper === 'C') {
      gradeDisplay = `GRADE C COMMERCIAL${scoreStr}`;
    } else {
      gradeDisplay = `AI GRADED${scoreStr}`;
    }
  }

  const handleSendOfferToBuyer = (e: React.FormEvent) => {
    e.preventDefault();
    setShowOfferModal(false);
    navigate('/farmer/messages');
  };

  return (
    <div className="ag-card ag-card-hover group rounded-3xl p-4 sm:p-5 flex flex-col justify-between space-y-4">
      <div>
        {/* Thumbnail Header */}
        <div className="relative aspect-video rounded-2xl overflow-hidden mb-3.5 bg-[#EEF8F0] flex items-center justify-center border border-[#E3EFE6]">
          <img
            src={primaryImg}
            alt={batch.cropName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => handleImageError(e, batch.cropName)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-2.5 right-2.5 flex flex-col items-end gap-1.5">
            <StatusBadge status={isListed || batch.inspectionLocked ? 'LISTED' : isVerified ? 'AI_VERIFIED' : batch.status} size="sm" />
            {(isListed || batch.inspectionLocked) && (
              <span className="px-2.5 py-0.5 bg-[#1B5E20]/95 backdrop-blur-xs text-white font-bold text-[10px] rounded-full shadow-xs border border-emerald-400/30">
                🔒 AI CERTIFIED
              </span>
            )}
          </div>
          <div className="absolute bottom-2.5 left-2.5 bg-black/65 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg tabular-nums border border-white/10">
            {batch.batchNumber}
          </div>
        </div>

        {/* Title & Location */}
        <div className="mb-3.5">
          <h4 className="font-extrabold text-base sm:text-lg text-[#142018] leading-snug tracking-tight">
            {translateCrop(batch.cropName, language)} – <span className="text-[#2E7D32]">{translateVariety(batch.varietyName, language)}</span>
          </h4>
          <p className="text-xs text-[#526158] mt-1 flex items-center gap-1.5 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" /> {batch.harvestLocationDistrict}, {batch.harvestLocationState}
          </p>
        </div>

        {/* Lifecycle Specifications Matrix */}
        <div className="bg-[#F8FAF7] border border-[#E3EFE6] p-3.5 rounded-2xl space-y-2.5 text-xs mb-3">
          <div className="grid grid-cols-2 gap-2.5 border-b border-[#E3EFE6] pb-2.5">
            <div>
              <span className="text-[11px] text-[#526158] block">Harvested</span>
              <span className="font-bold text-[#142018] tabular-nums">{formatDate(batch.harvestDate)}</span>
            </div>
            <div>
              <span className="text-[11px] text-[#526158] block">Quantity</span>
              <span className="font-bold text-[#1B5E20] tabular-nums">{formatQuantity(batch.quantity, batch.quantityUnit)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 border-b border-[#E3EFE6] pb-2.5 text-[11px]">
            <div>
              <span className="text-[#526158] block">AI Quality Grade</span>
              <span className={`font-extrabold ${isRejected ? 'text-red-600' : isVerified ? 'text-[#1B5E20]' : 'text-amber-700'}`}>
                {gradeDisplay}
              </span>
            </div>
            <div>
              <span className="text-[#526158] block">Listing Status</span>
              <span className={`font-bold ${isListed || batch.inspectionLocked ? 'text-[#1B5E20]' : 'text-[#A66A00]'}`}>
                {isListed || batch.inspectionLocked ? '🔒 CERTIFIED & LISTED' : 'NOT LISTED'}
              </span>
            </div>
          </div>

          {/* Shelf Life & Expiry Deadline Indicators */}
          <div className="pt-0.5 space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between">
              <span className="text-[#526158] font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#2E7D32]" /> Estimated Shelf Life
              </span>
              <span
                className={`font-bold px-2.5 py-0.5 rounded-full text-[10px] tabular-nums ${
                  shelfLifeDays === 0
                    ? 'bg-red-50 text-red-700 border border-red-200'
                    : shelfLifeDays >= 5
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : shelfLifeDays >= 2
                    ? 'bg-amber-50 text-amber-800 border border-amber-200'
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}
              >
                {shelfLifeDays === 0 ? '0 days (Expired)' : `${shelfLifeDays} days remaining`}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#526158]">
              <span>Best Before Deadline</span>
              <span className="font-bold text-[#142018] tabular-nums">{shelfLifeDays === 0 ? 'Expired' : expiryDate}</span>
            </div>
          </div>

          {/* Price Forecast Indicator */}
          {(isVerified || isListed) && (
            <div className="pt-2 border-t border-[#E3EFE6] flex items-center justify-between text-[11px]">
              <span className="text-[#526158] font-semibold flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-[#2E7D32]" /> Price Forecast
              </span>
              <span className={`font-extrabold tabular-nums ${isRejected ? 'text-red-600' : 'text-[#1B5E20]'}`}>
                {isRejected
                  ? '₹0.00 / KG (Unmarketable)'
                  : `₹${(batch as any).priceRangeLow || 27.07} – ₹${(batch as any).priceRangeHigh || 29.93} / KG`}
              </span>
            </div>
          )}

          {/* Certificate Badge */}
          {isVerified && (
            <div className="pt-2 border-t border-[#E3EFE6] flex items-center justify-between text-[11px]">
              <span className="font-semibold text-[#142018] flex items-center gap-1 tabular-nums">
                <Award className="w-3.5 h-3.5 text-[#2E7D32]" /> {batch.certificateNumber || 'AGRI-CERT-2026'}
              </span>
              <span className="text-[#2E7D32] font-bold flex items-center gap-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" /> Verified
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5">
        {isListed && (
          <button
            onClick={() => setShowOfferModal(true)}
            className="w-full py-2.5 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] hover:from-[#1B5E20] hover:to-[#144D19] text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" /> Forward / Offer to Buyer
          </button>
        )}

        {isVerified && !isListed && (
          <button
            onClick={() => setShowListModal(true)}
            className="w-full py-2.5 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] hover:from-[#1B5E20] hover:to-[#144D19] text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" /> Review & List Product
          </button>
        )}

        <div className="flex gap-2">
          <Link
            to={`/farmer/batches/${batch.id}`}
            className="flex-1 py-2 bg-white border border-[#D4E7D8] text-[#1B5E20] font-bold text-xs rounded-xl hover:bg-[#EEF8F0] transition-colors flex items-center justify-center gap-1.5 text-center"
          >
            <Eye className="w-3.5 h-3.5" /> View Batch
          </Link>

          {!isVerified ? (
            <Link
              to={`/farmer/batches/${batch.id}/ai-analysis`}
              className="flex-1 py-2 bg-[#2E7D32] text-white font-bold text-xs rounded-xl hover:bg-[#1B5E20] transition-colors flex items-center justify-center gap-1.5 shadow-xs text-center"
            >
              <ScanLine className="w-3.5 h-3.5" /> Start AI Inspection
            </Link>
          ) : (
            <Link
              to={`/farmer/batches/${batch.id}/ai-analysis`}
              className="flex-1 py-2 bg-[#EEF8F0] border border-[#CBEAD1] text-[#1B5E20] font-bold text-xs rounded-xl hover:bg-[#DDF2E1] transition-colors flex items-center justify-center gap-1.5 text-center"
            >
              <Award className="w-3.5 h-3.5 text-[#2E7D32]" /> AI Passport
            </Link>
          )}
        </div>
      </div>

      {showListModal && (
        <ListProductModal
          batch={batch}
          analysis={null}
          certificate={null}
          isOpen={showListModal}
          onClose={() => setShowListModal(false)}
          onSuccess={() => {
            if (onRefresh) onRefresh();
            else navigate('/buyer/marketplace');
          }}
        />
      )}

      {/* DIRECT OFFER TO BUYER MODAL */}
      {showOfferModal && (
        <div className="fixed inset-0 bg-[#142018]/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in text-left">
          <div className="ag-card rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E3EFE6] pb-3.5">
              <h3 className="font-extrabold text-base text-[#142018] flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#2E7D32]" /> Offer Batch to Buyer
              </h3>
              <button onClick={() => setShowOfferModal(false)} className="p-1.5 rounded-lg text-[#526158] hover:text-[#142018] hover:bg-[#EEF8F0] transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendOfferToBuyer} className="space-y-4 text-xs">
              <div className="p-3.5 bg-[#EEF8F0] border border-[#CBEAD1] rounded-2xl space-y-1">
                <p className="font-extrabold text-sm text-[#142018]">{batch.cropName} – {batch.varietyName}</p>
                <p className="text-xs text-[#526158] tabular-nums">
                  Available Quantity: <span className="font-bold text-[#1B5E20]">{batch.quantity} KG</span> | Shelf Life: <span className="font-bold text-[#2E7D32]">{shelfLifeDays} days</span>
                </p>
              </div>

              <div>
                <label className="block font-bold text-[#142018] mb-1.5">Select Buyer</label>
                <select
                  value={targetBuyer}
                  onChange={(e) => setTargetBuyer(e.target.value)}
                  className="w-full p-2.5 bg-[#F8FAF7] border border-[#D4E7D8] rounded-xl font-semibold text-[#142018] focus:bg-white focus:border-[#2E7D32] focus:ring-4 focus:ring-[#2E7D32]/15 focus:outline-none transition-all"
                  required
                >
                  <option value="" disabled selected>-- Select Buyer --</option>
                  <option value="kanbaba">Kanbaba (Wholesaler - Dindigul)</option>
                  <option value="buyer_retailer">Buyer Retailer (Chennai)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#142018] mb-1.5">Offered Quantity (KG)</label>
                  <input
                    type="number"
                    value={offerQty}
                    onChange={(e) => setOfferQty(e.target.value)}
                    placeholder={`e.g. ${batch.quantity}`}
                    className="w-full p-2.5 bg-[#F8FAF7] border border-[#D4E7D8] rounded-xl font-semibold text-[#142018] focus:bg-white focus:border-[#2E7D32] focus:ring-4 focus:ring-[#2E7D32]/15 focus:outline-none transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#142018] mb-1.5">Offered Price (₹/KG)</label>
                  <input
                    type="number"
                    value={offerPrice}
                    onChange={(e) => setOfferPrice(e.target.value)}
                    placeholder="e.g. 30.00"
                    className="w-full p-2.5 bg-[#F8FAF7] border border-[#D4E7D8] rounded-xl font-semibold text-[#142018] focus:bg-white focus:border-[#2E7D32] focus:ring-4 focus:ring-[#2E7D32]/15 focus:outline-none transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-[#142018] mb-1.5">Delivery / Offer Notes</label>
                <textarea
                  value={offerNotes}
                  onChange={(e) => setOfferNotes(e.target.value)}
                  placeholder="e.g. Fresh harvest load ready for immediate delivery."
                  className="w-full p-2.5 bg-[#F8FAF7] border border-[#D4E7D8] rounded-xl text-xs font-medium text-[#142018] focus:bg-white focus:border-[#2E7D32] focus:ring-4 focus:ring-[#2E7D32]/15 focus:outline-none transition-all"
                  rows={2}
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#E3EFE6]">
                <button
                  type="button"
                  onClick={() => setShowOfferModal(false)}
                  className="px-4 py-2.5 bg-[#F8FAF7] border border-[#D4E7D8] hover:bg-[#EEF8F0] text-[#526158] font-bold text-xs rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] hover:from-[#1B5E20] hover:to-[#144D19] text-white font-bold text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all"
                >
                  <Send className="w-3.5 h-3.5" /> Send Offer in Chat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
