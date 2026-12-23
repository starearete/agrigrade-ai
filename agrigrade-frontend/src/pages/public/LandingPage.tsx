import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sprout,
  Award,
  ShieldCheck,
  TrendingUp,
  MapPin,
  ScanLine,
  ArrowRight,
  CheckCircle2,
  ShoppingBag,
  Clock,
  MessageSquare,
  FileCheck,
  Layers,
  Sparkles,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { useTranslation } from '../../context/LanguageContext';

export const LandingPage: React.FC = () => {
  const { user, role } = useAuth();
  const { showToast } = useNotification();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleExploreMarketplace = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      showToast('Sign in as a buyer to access the verified marketplace.', 'info');
      navigate('/signin');
    } else if (role === 'BUYER') {
      navigate('/buyer/marketplace');
    } else if (role === 'FARMER') {
      navigate('/farmer/dashboard');
    } else if (role === 'ADMIN') {
      navigate('/admin');
    }
  };

  const handleStartAiScan = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/signup');
    } else if (role === 'FARMER') {
      if (user.profileCompleted === false) {
        navigate('/onboarding/profile');
      } else {
        navigate('/farmer/batches/create');
      }
    } else if (role === 'BUYER') {
      showToast('AI crop inspection is available for farmer accounts.', 'info');
    } else if (role === 'ADMIN') {
      navigate('/admin/ai-models');
    }
  };

  React.useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  return (
    <div className="bg-[#F8FAF7] text-[#142018] min-h-screen">
      {/* HERO / AI INSPECTION SECTION */}
      <section id="ai-inspection" className="relative overflow-hidden bg-gradient-to-b from-[#EEF8F0] via-[#F8FAF7] to-[#F8FAF7] border-b border-emerald-950/8 pt-14 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 ag-grid-bg opacity-60 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/90 border border-[#C5E6CC] text-[#1B5E20] font-bold text-xs rounded-full mb-6 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <Sprout className="w-3.5 h-3.5 text-[#2E7D32]" />
              <span>Next-Gen Agricultural Intelligence & B2B Marketplace</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold text-[#142018] leading-[1.1] mb-6 tracking-tight">
              Grade Crops with{' '}
              <span className="bg-gradient-to-r from-[#2E7D32] to-emerald-600 bg-clip-text text-transparent">
                AI Vision.
              </span>
              <br />
              Sell at Peak Realization.
            </h1>

            <p className="text-base sm:text-lg text-[#526158] mb-8 leading-relaxed max-w-xl font-medium">
              AgriGrade AI helps Tamil Nadu farmers verify crop quality using computer vision, estimate shelf life, discover profitable mandis, and trade directly with verified B2B buyers.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 mb-10">
              {user ? (
                <button
                  onClick={handleStartAiScan}
                  className="px-6 py-3.5 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] hover:brightness-110 text-white font-bold text-sm rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <ScanLine className="w-5 h-5" /> Start AI Crop Scan
                </button>
              ) : (
                <Link
                  to="/signup"
                  className="px-6 py-3.5 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] hover:brightness-110 text-white font-bold text-sm rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-5 h-5" /> Create Free Account
                </Link>
              )}

              <button
                onClick={handleExploreMarketplace}
                className="px-6 py-3.5 bg-white border border-emerald-950/12 text-[#1B5E20] font-bold text-sm rounded-xl hover:bg-[#EEF8F0] transition-all flex items-center justify-center gap-2 shadow-xs"
              >
                <ShoppingBag className="w-5 h-5 text-[#2E7D32]" /> Explore Marketplace
              </button>
            </div>

            {/* Trust / Value Strip */}
            <div className="p-4 ag-card rounded-2xl flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-[#526158]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" />
                <span>Verified Produce Batches</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2E7D32] shrink-0" />
                <span>SHA-256 Digital Passports</span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#2E7D32] shrink-0" />
                <span>38 TN District Mandis</span>
              </div>
            </div>
          </div>

          {/* RIGHT: AI Inspection Demo Card Preview */}
          <div className="relative">
            <div className="ag-card rounded-3xl p-6 shadow-xl relative z-10">
              <div className="flex items-center justify-between border-b border-emerald-950/8 pb-3.5 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-gradient-to-br from-[#EEF8F0] to-[#DDF2E1] border border-[#C5E6CC] text-[#1B5E20] rounded-xl flex items-center justify-center font-bold">
                    <ScanLine className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-[#142018]">AI INSPECTION PREVIEW</h3>
                    <p className="text-[11px] text-[#526158]">Automated Quality Classification & Certification</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-[#1B5E20] font-bold text-[10px] rounded-full uppercase tracking-wider">
                  LIVE ENGINE
                </span>
              </div>

              {/* Demo Inspection Image Banner */}
              <div className="w-full aspect-video rounded-2xl mb-4 border border-emerald-950/10 relative overflow-hidden bg-[#142018]">
                <img
                  src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80"
                  alt="Tomato CO-3 Hybrid Country Sample"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/55 backdrop-blur-md text-white text-[10px] font-bold tracking-wider uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Computer Vision Scan
                </div>
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-extrabold text-lg text-white block leading-tight">Tomato (CO-3 Hybrid Country)</span>
                    <span className="text-[11px] text-emerald-200 font-medium">
                      Color Purity 96% • Zero Active Decay • Defect Free
                    </span>
                  </div>
                  <div className="w-9 h-9 bg-emerald-500 text-white rounded-xl flex items-center justify-center shadow-md shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                <div className="p-3 bg-[#F4FAF4] border border-[#C5E6CC]/70 rounded-xl">
                  <span className="text-[10px] font-bold text-[#526158] block uppercase tracking-wider">Quality Grade</span>
                  <span className="font-extrabold text-base text-[#1B5E20]">GRADE A PREMIUM</span>
                </div>
                <div className="p-3 bg-[#F4FAF4] border border-[#C5E6CC]/70 rounded-xl">
                  <span className="text-[10px] font-bold text-[#526158] block uppercase tracking-wider">Quality Score</span>
                  <span className="font-extrabold text-base text-[#2E7D32] tabular-nums">95.0 / 100</span>
                </div>
                <div className="p-3 bg-[#F4FAF4] border border-[#C5E6CC]/70 rounded-xl">
                  <span className="text-[10px] font-bold text-[#526158] block uppercase tracking-wider">Est. Shelf Life</span>
                  <span className="font-bold text-sm text-[#142018] tabular-nums">8 days remaining</span>
                </div>
                <div className="p-3 bg-[#F4FAF4] border border-[#C5E6CC]/70 rounded-xl">
                  <span className="text-[10px] font-bold text-[#526158] block uppercase tracking-wider">Digital Certificate</span>
                  <span className="font-bold text-xs text-[#1B5E20] truncate block">Issued after AI scan</span>
                </div>
              </div>

              <div className="p-3 bg-gradient-to-r from-emerald-50 to-[#EEF8F0] border border-emerald-200 rounded-xl flex items-center justify-between text-xs text-[#1B5E20] font-bold">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#2E7D32]" />
                  <span>SHA-256 Digital Quality Passport</span>
                </div>
                <span className="text-[10px] bg-[#2E7D32] text-white px-2.5 py-0.5 rounded-full font-extrabold tracking-wider">VERIFIED</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE & VALUE SECTION */}
      <section id="product" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-3 py-1 bg-[#EEF8F0] border border-[#C5E6CC] rounded-full text-[11px] font-extrabold text-[#2E7D32] uppercase tracking-wider mb-3">
            Integrated Agricultural Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#142018] mb-4">
            Built for Tamil Nadu Farmers, Wholesalers & Agri Enterprises
          </h2>
          <p className="text-sm sm:text-base text-[#526158] leading-relaxed">
            AgriGrade AI provides end-to-end transparency from harvest upload and AI inspection to digital certification and direct marketplace trading.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="ag-card ag-card-hover rounded-2xl p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#EEF8F0] to-[#DDF2E1] border border-[#C5E6CC] text-[#1B5E20] rounded-xl flex items-center justify-center font-bold mb-4">
              <ScanLine className="w-6 h-6 text-[#2E7D32]" />
            </div>
            <h3 className="font-extrabold text-base text-[#142018] mb-2">AI Crop Inspection</h3>
            <p className="text-xs sm:text-[13px] text-[#526158] leading-relaxed">
              Computer-vision based crop classification and quality assessment using camera evidence to identify defects and variety characteristics.
            </p>
          </div>

          <div className="ag-card ag-card-hover rounded-2xl p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#EEF8F0] to-[#DDF2E1] border border-[#C5E6CC] text-[#1B5E20] rounded-xl flex items-center justify-center font-bold mb-4">
              <Award className="w-6 h-6 text-[#2E7D32]" />
            </div>
            <h3 className="font-extrabold text-base text-[#142018] mb-2">Dynamic Quality Grading</h3>
            <p className="text-xs sm:text-[13px] text-[#526158] leading-relaxed">
              AI-assisted grading with persisted inspection results, numerical quality scores, and grade rules based on crop standards.
            </p>
          </div>

          <div className="ag-card ag-card-hover rounded-2xl p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#EEF8F0] to-[#DDF2E1] border border-[#C5E6CC] text-[#1B5E20] rounded-xl flex items-center justify-center font-bold mb-4">
              <Clock className="w-6 h-6 text-[#2E7D32]" />
            </div>
            <h3 className="font-extrabold text-base text-[#142018] mb-2">Smart Shelf-Life Engine</h3>
            <p className="text-xs sm:text-[13px] text-[#526158] leading-relaxed">
              Shelf-life estimation calculated from crop variety rules, harvest date, storage condition, and AI quality inspection score.
            </p>
          </div>

          <div className="ag-card ag-card-hover rounded-2xl p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#EEF8F0] to-[#DDF2E1] border border-[#C5E6CC] text-[#1B5E20] rounded-xl flex items-center justify-center font-bold mb-4">
              <ShoppingBag className="w-6 h-6 text-[#2E7D32]" />
            </div>
            <h3 className="font-extrabold text-base text-[#142018] mb-2">Verified Marketplace</h3>
            <p className="text-xs sm:text-[13px] text-[#526158] leading-relaxed">
              Connect AI-verified harvest batches directly with registered B2B buyers and commercial wholesale procurers across regions.
            </p>
          </div>

          <div className="ag-card ag-card-hover rounded-2xl p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#EEF8F0] to-[#DDF2E1] border border-[#C5E6CC] text-[#1B5E20] rounded-xl flex items-center justify-center font-bold mb-4">
              <FileCheck className="w-6 h-6 text-[#2E7D32]" />
            </div>
            <h3 className="font-extrabold text-base text-[#142018] mb-2">Digital Certificates</h3>
            <p className="text-xs sm:text-[13px] text-[#526158] leading-relaxed">
              Persisted AI inspection certificates with cryptographic SHA-256 signatures for authenticating batch grade integrity.
            </p>
          </div>

          <div className="ag-card ag-card-hover rounded-2xl p-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#EEF8F0] to-[#DDF2E1] border border-[#C5E6CC] text-[#1B5E20] rounded-xl flex items-center justify-center font-bold mb-4">
              <MessageSquare className="w-6 h-6 text-[#2E7D32]" />
            </div>
            <h3 className="font-extrabold text-base text-[#142018] mb-2">Real-Time Trade & Messaging</h3>
            <p className="text-xs sm:text-[13px] text-[#526158] leading-relaxed">
              Direct Farmer ↔ Buyer counter-offer negotiations and WebSocket chat for closing produce orders quickly.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EEF8F0]/60 border-y border-emerald-950/8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3 py-1 bg-white border border-[#C5E6CC] rounded-full text-[11px] font-extrabold text-[#2E7D32] uppercase tracking-wider mb-3">
              Step-by-Step Execution
            </span>
            <h2 className="text-3xl font-extrabold text-[#142018] mb-3">How AgriGrade AI Works</h2>
            <p className="text-sm sm:text-base text-[#526158]">
              Simple 4-step process for farmers and buyers from harvest scan to dispatch.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 relative">
            <div className="ag-card ag-card-hover rounded-2xl p-6 relative">
              <div className="w-9 h-9 bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white rounded-xl flex items-center justify-center font-black text-xs mb-4 shadow-xs">
                01
              </div>
              <h4 className="font-extrabold text-sm text-[#142018] mb-1.5">Create Harvest Batch</h4>
              <p className="text-xs sm:text-[13px] text-[#526158] leading-relaxed">
                Farmer enters crop details, variety, harvest date, quantity (KG/Tons), and storage location.
              </p>
            </div>

            <div className="ag-card ag-card-hover rounded-2xl p-6 relative">
              <div className="w-9 h-9 bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white rounded-xl flex items-center justify-center font-black text-xs mb-4 shadow-xs">
                02
              </div>
              <h4 className="font-extrabold text-sm text-[#142018] mb-1.5">Run AI Vision Scan</h4>
              <p className="text-xs sm:text-[13px] text-[#526158] leading-relaxed">
                Upload crop photo. Computer vision grades quality, detects defects, and computes shelf life.
              </p>
            </div>

            <div className="ag-card ag-card-hover rounded-2xl p-6 relative">
              <div className="w-9 h-9 bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white rounded-xl flex items-center justify-center font-black text-xs mb-4 shadow-xs">
                03
              </div>
              <h4 className="font-extrabold text-sm text-[#142018] mb-1.5">Publish to Marketplace</h4>
              <p className="text-xs sm:text-[13px] text-[#526158] leading-relaxed">
                Publish batch with verified grade badge, asking price, and digital inspection passport.
              </p>
            </div>

            <div className="ag-card ag-card-hover rounded-2xl p-6 relative">
              <div className="w-9 h-9 bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white rounded-xl flex items-center justify-center font-black text-xs mb-4 shadow-xs">
                04
              </div>
              <h4 className="font-extrabold text-sm text-[#142018] mb-1.5">Trade & Fulfill</h4>
              <p className="text-xs sm:text-[13px] text-[#526158] leading-relaxed">
                Buyers submit purchase requests or counter-offers. Order is created upon acceptance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="about" className="bg-white border-t border-emerald-950/8 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white rounded-lg flex items-center justify-center font-bold shadow-2xs">
              <Sprout className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-base text-[#142018]">
              AgriGrade<span className="text-[#2E7D32]">.AI</span>
            </span>
          </div>

          <p className="text-xs text-[#526158] font-medium text-center">
            © {new Date().getFullYear()} AgriGrade AI. Agricultural Quality Intelligence & Mandi Realization Platform.
          </p>

          <div className="flex gap-5 text-xs font-bold text-[#1B5E20]">
            <Link to="/verify-certificate" className="hover:text-[#2E7D32] hover:underline">
              Verify Digital Certificate
            </Link>
            <Link to="/login" className="hover:text-[#2E7D32] hover:underline">
              Portal Sign In
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};
