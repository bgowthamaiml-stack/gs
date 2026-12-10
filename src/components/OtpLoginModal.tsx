import React, { useState } from 'react';
import { Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import type { UserRole } from '../types';

export const OtpLoginScreen: React.FC = () => {
  const { language, loginWithOtp } = useApp();
  const t = translations[language];

  const [phone, setPhone] = useState('9848012345');
  const [name, setName] = useState('Sita Devi');
  const [selectedRole, setSelectedRole] = useState<UserRole>('customer');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('123456');
  const [error, setError] = useState('');

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setOtpSent(true);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim() !== '123456') {
      setError('Invalid OTP. Use demo OTP 123456.');
      return;
    }
    loginWithOtp(`+91 ${phone}`, name, selectedRole);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-stone-200 p-6 space-y-5">
        <div className="text-center space-y-1">
          <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-700 text-amber-300 font-extrabold text-xl flex items-center justify-center">
            GS
          </div>
          <h2 className="text-xl font-bold text-stone-900">{t.loginTitle}</h2>
          <p className="text-xs text-stone-500">{t.tagline}</p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-start gap-2">
          <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <span>
            <strong>Setup-Required Notice:</strong> Live SMS OTP gateway is not configured in this
            frontend demo. Use demo OTP <code className="font-bold">123456</code>.
          </span>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                {t.enterPhone}
              </label>
              <div className="flex items-center border border-stone-300 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-emerald-600">
                <span className="px-3 py-2.5 bg-stone-100 text-stone-600 text-sm font-medium border-r border-stone-300">
                  +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="9848012345"
                  className="w-full px-3 py-2.5 text-sm focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">Role</label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as UserRole)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="customer">Customer</option>
                <option value="professional">Service Professional</option>
                <option value="coordinator">Village Coordinator</option>
                <option value="shop">Local Shop / Supplier</option>
                <option value="admin">Super Admin</option>
              </select>
            </div>

            {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
            >
              <Phone className="w-4 h-4" />
              {t.sendOtp}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Enter 6-digit OTP sent to +91 {phone}
              </label>
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-center tracking-widest font-bold text-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                required
              />
              <p className="text-[11px] text-stone-500 mt-1 text-center">{t.otpHint}</p>
            </div>

            {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
            >
              {t.verifyOtp}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
