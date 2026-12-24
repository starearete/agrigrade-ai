import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from 'lucide-react';

interface PasswordInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
  showLockIcon?: boolean;
}

/**
 * Password field with an accessible visibility toggle button.
 */
export const PasswordInput: React.FC<PasswordInputProps> = ({
  value,
  onChange,
  placeholder = 'Enter password',
  required = false,
  autoComplete,
  showLockIcon = true,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative">
      {showLockIcon && (
        <Lock className="w-4 h-4 text-[#526158] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
      )}
      <input
        type={showPassword ? 'text' : 'password'}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full ${showLockIcon ? 'pl-10' : 'pl-3.5'} pr-10 py-2.5 bg-[#F8FAF7] focus:bg-white border border-[#C5E6CC] rounded-xl focus:ring-4 focus:ring-[#2E7D32]/15 focus:border-[#2E7D32] focus:outline-none font-medium text-[#142018] transition-all`}
      />
      <button
        type="button"
        onClick={() => setShowPassword((prev) => !prev)}
        aria-label={showPassword ? 'Hide password' : 'Show password'}
        title={showPassword ? 'Hide password' : 'Show password'}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#526158] hover:text-[#1B5E20] rounded-lg hover:bg-[#EEF8F0] transition-colors"
      >
        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
      </button>
    </div>
  );
};
