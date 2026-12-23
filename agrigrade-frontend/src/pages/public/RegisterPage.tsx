import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { useTranslation } from '../../context/LanguageContext';
import { Link, useNavigate } from 'react-router-dom';
import { Sprout, User, Mail, Phone, Lock, Building, ArrowRight } from 'lucide-react';
import { LanguageSelector } from '../../components/common/LanguageSelector';

export const RegisterPage: React.FC = () => {
  const { register, googleLogin } = useAuth();
  const { showToast } = useNotification();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [role, setRole] = useState<'FARMER' | 'BUYER'>('FARMER');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      showToast(t('auth.passwordMismatch'), 'error');
      return;
    }

    setIsLoading(true);
    try {
      await register({
        fullName,
        email: email || undefined,
        mobileNumber: mobileNumber || undefined,
        password,
        role,
        businessName: role === 'BUYER' ? businessName : undefined,
      });
      showToast('Registration successful! Please complete your profile.', 'success');
      navigate('/onboarding/profile');
    } catch (err: any) {
      showToast(err.message || 'Registration failed.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-[#F8FAF7] ag-grid-bg p-4 sm:p-6 text-[#142018]">
      <div className="max-w-md w-full ag-card rounded-3xl p-6 sm:p-8 shadow-xl animate-fade-in">
        <div className="flex justify-end items-center mb-4">
          <LanguageSelector variant="compact" />
        </div>

        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-[#2E7D32] to-[#1B5E20] text-white rounded-2xl flex items-center justify-center mx-auto mb-3.5 shadow-md">
            <Sprout className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#142018]">{t('auth.registerTitle')}</h2>
          <p className="text-xs sm:text-[13px] text-[#526158] mt-1">{t('auth.registerSubtitle')}</p>
        </div>

        {/* Role Toggle */}
        <div className="grid grid-cols-2 gap-1.5 bg-[#F4FAF4] border border-[#C5E6CC] p-1.5 rounded-2xl mb-6 text-xs font-bold">
          <button
            type="button"
            onClick={() => setRole('FARMER')}
            className={`py-2 rounded-xl transition-all ${
              role === 'FARMER' ? 'bg-[#2E7D32] text-white shadow-xs' : 'text-[#526158] hover:text-[#142018] hover:bg-white/70'
            }`}
          >
            {t('auth.farmer')}
          </button>
          <button
            type="button"
            onClick={() => setRole('BUYER')}
            className={`py-2 rounded-xl transition-all ${
              role === 'BUYER' ? 'bg-[#2E7D32] text-white shadow-xs' : 'text-[#526158] hover:text-[#142018] hover:bg-white/70'
            }`}
          >
            {t('auth.buyer')}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold text-[#142018] mb-1">{t('auth.fullName')} *</label>
            <div className="relative">
              <User className="w-4 h-4 text-[#526158] absolute left-3.5 top-3" />
              <input
                type="text"
                required
                placeholder={t('auth.fullNamePlaceholder')}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 bg-[#F8FAF7] focus:bg-white border border-[#C5E6CC] rounded-xl focus:ring-4 focus:ring-[#2E7D32]/15 focus:border-[#2E7D32] focus:outline-none font-medium text-[#142018] transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#142018] mb-1">{t('auth.mobileNumber')} *</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-[#526158] absolute left-3.5 top-3" />
              <input
                type="tel"
                required
                placeholder={t('auth.mobileNumberPlaceholder')}
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 bg-[#F8FAF7] focus:bg-white border border-[#C5E6CC] rounded-xl focus:ring-4 focus:ring-[#2E7D32]/15 focus:border-[#2E7D32] focus:outline-none font-medium text-[#142018] transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#142018] mb-1">{t('auth.email')}</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#526158] absolute left-3.5 top-3" />
              <input
                type="email"
                placeholder={t('auth.emailPlaceholder')}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 bg-[#F8FAF7] focus:bg-white border border-[#C5E6CC] rounded-xl focus:ring-4 focus:ring-[#2E7D32]/15 focus:border-[#2E7D32] focus:outline-none font-medium text-[#142018] transition-all"
              />
            </div>
          </div>

          {role === 'BUYER' && (
            <div>
              <label className="block font-bold text-[#142018] mb-1">{t('auth.businessName')} *</label>
              <div className="relative">
                <Building className="w-4 h-4 text-[#526158] absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Madurai Agro Traders"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 bg-[#F8FAF7] focus:bg-white border border-[#C5E6CC] rounded-xl focus:ring-4 focus:ring-[#2E7D32]/15 focus:border-[#2E7D32] focus:outline-none font-medium text-[#142018] transition-all"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block font-bold text-[#142018] mb-1">{t('auth.password')} *</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#526158] absolute left-3.5 top-3" />
              <input
                type="password"
                required
                placeholder={t('auth.passwordPlaceholder')}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 bg-[#F8FAF7] focus:bg-white border border-[#C5E6CC] rounded-xl focus:ring-4 focus:ring-[#2E7D32]/15 focus:border-[#2E7D32] focus:outline-none font-medium text-[#142018] transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#142018] mb-1">{t('auth.confirmPassword')} *</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#526158] absolute left-3.5 top-3" />
              <input
                type="password"
                required
                placeholder={t('auth.confirmPasswordPlaceholder')}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 bg-[#F8FAF7] focus:bg-white border border-[#C5E6CC] rounded-xl focus:ring-4 focus:ring-[#2E7D32]/15 focus:border-[#2E7D32] focus:outline-none font-medium text-[#142018] transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] hover:brightness-110 disabled:opacity-60 text-white font-bold rounded-xl transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 text-sm mt-2"
          >
            {isLoading ? t('common.loading') : t('auth.registerButton')} <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Google Sign-In */}
        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-[#C5E6CC]" />
          </div>
          <div className="relative flex justify-center text-[11px] uppercase">
            <span className="bg-white px-3 text-[#526158] font-bold tracking-wider">{t('common.or')}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={async () => {
            setIsLoading(true);
            try {
              const clientId = (import.meta as any).env?.VITE_GOOGLE_CLIENT_ID || '';
              if (typeof window !== 'undefined' && (window as any).google?.accounts?.id && clientId) {
                (window as any).google.accounts.id.initialize({
                  client_id: clientId,
                  callback: async (response: any) => {
                    if (response?.credential) {
                      await googleLogin(response.credential, role);
                      showToast(`Welcome to AgriGrade AI!`, 'success');
                      navigate('/onboarding/profile');
                    }
                  }
                });
                (window as any).google.accounts.id.prompt();
              } else {
                const credential = window.prompt('Enter your verified Google ID Token:');
                if (credential) {
                  await googleLogin(credential, role);
                  showToast(`Welcome to AgriGrade AI!`, 'success');
                  navigate('/onboarding/profile');
                }
              }
            } catch (err: any) {
              showToast(err.message || 'Google registration failed.', 'error');
            } finally {
              setIsLoading(false);
            }
          }}
          disabled={isLoading}
          className="w-full py-2.5 bg-white border border-[#C5E6CC] text-[#17201A] font-bold rounded-xl hover:bg-[#EEF8F0] transition-all shadow-xs flex items-center justify-center gap-3 text-xs"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
          </svg>
          {t('auth.googleSignUp')}
        </button>

        <div className="text-center mt-6 text-xs text-[#526158]">
          {t('auth.alreadyHaveAccount')}{' '}
          <Link to="/login" className="text-[#2E7D32] font-bold hover:underline">
            {t('auth.loginButton')}
          </Link>
        </div>
      </div>
    </div>
  );
};
