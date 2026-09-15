import React, { useState } from 'react';
import { UserRole } from '../../types';

interface LoginScreenProps {
  onLoginSuccess: (role: UserRole) => void;
  lang: 'ar' | 'en';
  onToggleLang: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLoginSuccess,
  lang,
  onToggleLang,
}) => {
  const [role, setRole] = useState<UserRole>('parent');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [biometricFeedback, setBiometricFeedback] = useState<string | null>(null);

  const fillDemoCredentials = () => {
    if (role === 'parent') {
      setEmail('parent@example.com');
      setPassword('Rawdaty2025!');
    } else {
      setEmail('teacher@rawdaty.edu.sa');
      setPassword('Staff2025!');
    }
  };

  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess(role);
    }, 450);
  };

  const handleBiometric = (type: 'Face ID' | 'بصمة الإصبع') => {
    setBiometricFeedback(`تم التحقق بنجاح عبر ${type} ✨`);
    setTimeout(() => {
      setBiometricFeedback(null);
      onLoginSuccess(role);
    }, 600);
  };

  const handleGuestLogin = () => {
    setEmail('guest.parent@rawdaty.com');
    setPassword('guest123');
    setTimeout(() => {
      onLoginSuccess('parent');
    }, 300);
  };

  return (
    <div className="min-h-full flex flex-col justify-between relative overflow-hidden px-4 py-3 sm:py-5 max-w-[420px] mx-auto">
      {/* Top Decorative Atmosphere */}
      <div className="absolute -top-12 -left-12 w-56 h-56 rounded-full bg-[#89f5e7]/30 blur-3xl pointer-events-none" />
      <div className="absolute top-28 -right-16 w-56 h-56 rounded-full bg-[#ffddb8]/40 blur-2xl pointer-events-none" />

      {/* Top Header Bar */}
      <header className="relative z-10 flex items-center justify-between pt-1 pb-3">
        {/* Quick Demo Pill */}
        <button
          type="button"
          onClick={fillDemoCredentials}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ffddb8]/60 hover:bg-[#ffddb8] border border-[#fea619]/30 transition-all active:scale-95 text-xs font-bold text-[#2a1700] shadow-xs"
        >
          <span className="material-symbols-outlined text-[#855300] text-[16px] fill-icon">
            magic_button
          </span>
          <span>تجربة سريعة</span>
        </button>

        {/* Language Switcher */}
        <button
          type="button"
          onClick={onToggleLang}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-[#bcc9c6]/40 hover:bg-white transition-all active:scale-95 text-xs font-bold text-[#3d4947] shadow-xs"
        >
          <span className="material-symbols-outlined text-[#00685f] text-[16px]">language</span>
          <span>{lang === 'ar' ? 'EN / عربي' : 'AR / English'}</span>
        </button>
      </header>

      {/* Main Content Area */}
      <div className="relative z-10 space-y-4 my-auto py-2">
        {/* Branding Mascot */}
        <section className="flex flex-col items-center text-center">
          <div className="relative mb-2">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#89f5e7] to-[#008378] flex items-center justify-center shadow-md shadow-[#00685f]/15 border-2 border-white">
              <span className="material-symbols-outlined fill-icon text-white text-4xl">
                child_care
              </span>
            </div>
            {/* Playful Floating Badges */}
            <div className="absolute -top-1 -right-2 w-6 h-6 rounded-full bg-[#fea619] flex items-center justify-center text-white shadow-md animate-bounce">
              <span className="material-symbols-outlined text-xs fill-icon">star</span>
            </div>
            <div className="absolute -bottom-1 -left-2 w-6 h-6 rounded-full bg-[#6bd8cb] flex items-center justify-center text-[#00685f] shadow-sm">
              <span className="material-symbols-outlined text-sm">sentiment_very_satisfied</span>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-[#00685f] tracking-tight">
            رَوْضَتي <span className="text-[#855300] font-medium text-lg">| Rawdaty</span>
          </h1>
          <p className="text-xs text-[#3d4947] mt-1 max-w-[260px] leading-relaxed">
            متابعة يومية لأطفالنا بكل حب واطمئنان
          </p>
        </section>

        {/* Account Type Toggle */}
        <div
          role="tablist"
          aria-label="نوع الحساب"
          className="bg-[#f2f3ff] p-1 rounded-full border border-[#bcc9c6]/30 flex items-center justify-between relative shadow-inner"
        >
          <button
            type="button"
            role="tab"
            aria-selected={role === 'parent'}
            onClick={() => {
              setRole('parent');
              setEmail('parent@example.com');
            }}
            className={`w-1/2 py-2 rounded-full flex items-center justify-center gap-1.5 transition-all duration-200 text-xs font-bold ${
              role === 'parent'
                ? 'bg-[#00685f] text-white shadow-sm'
                : 'text-[#3d4947] hover:text-[#00685f]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px] fill-icon">
              family_restroom
            </span>
            <span>ولي أمر (Parent)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={role === 'teacher'}
            onClick={() => {
              setRole('teacher');
              setEmail('teacher@rawdaty.edu.sa');
            }}
            className={`w-1/2 py-2 rounded-full flex items-center justify-center gap-1.5 transition-all duration-200 text-xs font-bold ${
              role === 'teacher'
                ? 'bg-[#00685f] text-white shadow-sm'
                : 'text-[#3d4947] hover:text-[#00685f]'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">school</span>
            <span>معلم / كادر (Staff)</span>
          </button>
        </div>

        {/* Biometric Feedback toast */}
        {biometricFeedback && (
          <div className="bg-[#10b981]/15 text-[#10b981] text-xs font-bold px-3 py-2 rounded-xl text-center border border-[#10b981]/30 animate-pulse">
            {biometricFeedback}
          </div>
        )}

        {/* Interactive Form Card */}
        <form
          onSubmit={handleLogin}
          className="bg-white rounded-3xl p-4.5 sm:p-5 border border-[#bcc9c6]/30 shadow-md shadow-[#00685f]/5 space-y-3.5"
        >
          {/* Email / Phone Field */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-[#131b2e] text-right">
              البريد الإلكتروني أو رقم الهاتف
            </label>
            <div className="relative flex items-center">
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  role === 'parent' ? 'parent@example.com' : 'teacher@rawdaty.edu.sa'
                }
                required
                className="w-full h-11 pr-10 pl-3 bg-[#f2f3ff]/70 rounded-2xl border border-[#bcc9c6]/50 focus:border-[#00685f] focus:bg-white focus:ring-2 focus:ring-[#00685f]/20 text-[#131b2e] text-xs sm:text-sm transition-all outline-none"
              />
              <span className="material-symbols-outlined absolute right-3 text-[#6d7a77] pointer-events-none text-[18px]">
                alternate_email
              </span>
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-[#131b2e] text-right">
                كلمة المرور
              </label>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-[11px] text-[#00685f] hover:underline font-semibold"
              >
                هل نسيت كلمة المرور؟
              </button>
            </div>
            <div className="relative flex items-center">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full h-11 pr-10 pl-10 bg-[#f2f3ff]/70 rounded-2xl border border-[#bcc9c6]/50 focus:border-[#00685f] focus:bg-white focus:ring-2 focus:ring-[#00685f]/20 text-[#131b2e] text-xs sm:text-sm transition-all outline-none"
              />
              <span className="material-symbols-outlined absolute right-3 text-[#6d7a77] pointer-events-none text-[18px]">
                lock
              </span>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 text-[#6d7a77] hover:text-[#131b2e] transition-colors p-1"
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {/* Remember me & Secure badge */}
          <div className="flex items-center justify-between pt-0.5">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded text-[#00685f] focus:ring-[#00685f] border-[#bcc9c6]"
              />
              <span className="text-[11px] text-[#3d4947]">تذكر تسجيل الدخول</span>
            </label>
            <span className="inline-flex items-center gap-1 text-[10px] text-[#855300] bg-[#ffddb8]/40 px-2 py-0.5 rounded-md font-semibold">
              <span className="material-symbols-outlined text-[12px]">verified_user</span>
              اتصال آمن ومشفّر
            </span>
          </div>

          {/* Primary CTA Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 rounded-2xl bg-[#00685f] hover:bg-[#008378] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#00685f]/25 active:scale-[0.98] transition-all disabled:opacity-75"
          >
            {isSubmitting ? (
              <span className="inline-flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                جاري الدخول...
              </span>
            ) : (
              <>
                <span>تسجيل الدخول (Log In)</span>
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Biometrics Section */}
        <section className="space-y-2.5 pt-1">
          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-[#bcc9c6]/40" />
            <span className="flex-shrink mx-3 text-[11px] text-[#6d7a77]">
              أو المتابعة السريعة عبر
            </span>
            <div className="flex-grow border-t border-[#bcc9c6]/40" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleBiometric('Face ID')}
              className="h-11 px-3 rounded-2xl border border-[#bcc9c6]/40 hover:border-[#00685f] bg-white flex items-center justify-center gap-2 hover:bg-[#89f5e7]/15 transition-all active:scale-95 shadow-xs"
            >
              <span className="material-symbols-outlined text-[#00685f] text-[18px]">face</span>
              <span className="text-xs font-bold text-[#131b2e]">Face ID</span>
            </button>
            <button
              type="button"
              onClick={() => handleBiometric('بصمة الإصبع')}
              className="h-11 px-3 rounded-2xl border border-[#bcc9c6]/40 hover:border-[#00685f] bg-white flex items-center justify-center gap-2 hover:bg-[#89f5e7]/15 transition-all active:scale-95 shadow-xs"
            >
              <span className="material-symbols-outlined text-[#00685f] text-[18px]">
                fingerprint
              </span>
              <span className="text-xs font-bold text-[#131b2e]">بصمة الإصبع</span>
            </button>
          </div>

          {/* Guest Trial Link */}
          <button
            type="button"
            onClick={handleGuestLogin}
            className="w-full py-2.5 rounded-2xl bg-[#f2f3ff] hover:bg-[#eaedff] text-[#3d4947] hover:text-[#00685f] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors active:scale-95 border border-[#bcc9c6]/30"
          >
            <span className="material-symbols-outlined text-[16px]">explore</span>
            <span>تسجيل دخول كزائر / تجربة التطبيق</span>
          </button>
        </section>
      </div>

      {/* Footer */}
      <footer className="relative z-10 pt-3 pb-1 text-center border-t border-[#bcc9c6]/20">
        <p className="text-xs text-[#3d4947]">
          ليس لديك حساب مُفعّل لطفلك؟{' '}
          <button
            type="button"
            onClick={() => alert('مرحباً بك! يمكنك التواصل مع إدارة الروضة لتفعيل التسجيل الجديد.')}
            className="text-[#00685f] font-bold hover:underline"
          >
            طلب تسجيل جديد
          </button>
        </p>
        <div className="flex items-center justify-center gap-2 text-[#6d7a77] text-[10px] mt-1">
          <span>روضتي التعليمية</span>
          <span>•</span>
          <span>إصدار v2.4</span>
        </div>
      </footer>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-5 max-w-sm w-full shadow-2xl space-y-3 text-right">
            <div className="w-10 h-10 rounded-2xl bg-[#89f5e7]/40 text-[#00685f] flex items-center justify-center">
              <span className="material-symbols-outlined">lock_reset</span>
            </div>
            <h3 className="font-bold text-[#131b2e] text-base">استعادة كلمة المرور</h3>
            <p className="text-xs text-[#3d4947] leading-relaxed">
              أدخل رقم الهاتف أو البريد المسجل وسنرسل لك رمز التحقق لاستعادة الحساب.
            </p>
            <input
              type="text"
              placeholder="مثال: 0501234567"
              className="w-full h-10 px-3 bg-[#f2f3ff] rounded-xl border border-[#bcc9c6]/40 text-xs outline-none focus:border-[#00685f]"
            />
            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  alert('تم إرسال رمز التحقق إلى رقمك المسجل بنجاح!');
                  setShowForgotModal(false);
                }}
                className="flex-1 bg-[#00685f] text-white py-2 rounded-xl text-xs font-bold"
              >
                إرسال الرمز
              </button>
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="px-4 py-2 bg-[#f2f3ff] text-[#3d4947] rounded-xl text-xs font-bold"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
