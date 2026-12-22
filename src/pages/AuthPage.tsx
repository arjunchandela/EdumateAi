import React, { useState } from 'react';
import { ArrowLeft, Info, Lock, Mail, User } from 'lucide-react';
import { ASSETS } from '../data/seedData';
import { BrandMark } from '../components/BrandMark';

interface AuthPageProps {
  onBackToLanding: () => void;
  onLoginSuccess: (opts?: { name?: string; email?: string }) => void;
  onNotify: (message: string, tone?: 'success' | 'info' | 'error') => void;
}

type AuthTab = 'login' | 'register' | 'forgot';

export const AuthPage: React.FC<AuthPageProps> = ({
  onBackToLanding,
  onLoginSuccess,
  onNotify,
}) => {
  const [tab, setTab] = useState<AuthTab>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('aastha.dhaiya@kiet.edu');
  const [password, setPassword] = useState('edumate2026');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateEmail(email)) {
      setError('Please enter a valid university or personal email address.');
      return;
    }

    if (tab === 'forgot') {
      setResetSent(true);
      onNotify('Demo password reset link generated for ' + email.trim(), 'info');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (tab === 'register') {
      if (name.trim().length < 2) {
        setError('Please enter your full name.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      onNotify(`Welcome to EduMate AI, ${name.trim()}!`, 'success');
      onLoginSuccess({ name: name.trim(), email: email.trim() });
      return;
    }

    onNotify('Signed in to EduMate AI Demo Workspace', 'success');
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-[#FAF9FC] flex flex-col">
      <header className="border-b border-[#E7E3F0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <BrandMark onClick={onBackToLanding} />
          <button
            type="button"
            onClick={onBackToLanding}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5E5873] hover:text-[#28243A] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 hidden lg:flex flex-col justify-between bg-[#EEE9FF]/65 border border-[#E7E3F0] rounded-2xl p-7">
            <div>
              <p className="text-xs font-semibold text-[#B42375]">MCA Student Portal</p>
              <h1 className="mt-2 font-display text-2xl font-bold text-[#28243A] leading-snug">
                Track every skill, milestone, and project in one place.
              </h1>
              <p className="mt-3 text-sm text-[#5E5873] leading-relaxed">
                Explore the full platform with pre-loaded KIET MCA data for Aastha Dhaiya or create
                a local student session to test every workflow.
              </p>
            </div>

            <div className="my-6 rounded-xl overflow-hidden border border-[#E7E3F0] bg-white">
              <img
                src={ASSETS.bannerPathways}
                alt="Minimalist ascending learning pathways"
                referrerPolicy="no-referrer"
                className="w-full h-48 object-cover"
              />
            </div>

            <div className="text-xs text-[#5E5873] space-y-1">
              <p className="font-semibold text-[#28243A]">Academic Demo Cohort</p>
              <p>KIET Deemed to be University · MCA (AI Fundamentals)</p>
              <p>Guides: Mr. Aravind Reddy & Dr. Neelam Rawat</p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E7E3F0] rounded-2xl p-6 sm:p-8">
            <div className="rounded-xl bg-[#FFF0F7] border border-[#F98AC7]/50 p-3.5 flex items-start gap-2.5 text-xs text-[#28243A]">
              <Info className="w-4 h-4 text-[#B42375] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">Frontend Demo Authentication:</span> Credentials and
                changes persist locally in your browser (Phase 1 MVP) rather than an external
                university SSO database.
              </div>
            </div>

            {/* Mode Segmented Tabs */}
            <div
              role="tablist"
              aria-label="Authentication Options"
              className="mt-6 grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#FAF9FC] border border-[#E7E3F0]"
            >
              {(
                [
                  { id: 'login', label: 'Sign In' },
                  { id: 'register', label: 'Register' },
                  { id: 'forgot', label: 'Reset Password' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  onClick={() => {
                    setTab(item.id);
                    setError(null);
                    setResetSent(false);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    tab === item.id
                      ? 'bg-white text-[#28243A] shadow-sm'
                      : 'text-[#5E5873] hover:text-[#28243A]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {tab === 'register' && (
                <div>
                  <label htmlFor="auth-name" className="block text-xs font-semibold text-[#28243A] mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#5E5873] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Aastha Dhaiya"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                    />
                  </div>
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-semibold text-[#28243A] mb-1.5">
                  University Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#5E5873] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@kiet.edu"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                  />
                </div>
              </div>

              {tab !== 'forgot' && (
                <div>
                  <label htmlFor="auth-password" className="block text-xs font-semibold text-[#28243A] mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#5E5873] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                    />
                  </div>
                </div>
              )}

              {tab === 'register' && (
                <div>
                  <label
                    htmlFor="auth-confirm"
                    className="block text-xs font-semibold text-[#28243A] mb-1.5"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#5E5873] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-confirm"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter password"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E7E3F0] bg-[#FAF9FC] text-sm text-[#28243A] focus:outline-none focus:border-[#28243A] focus:bg-white"
                    />
                  </div>
                </div>
              )}

              {error && (
                <p role="alert" className="text-xs font-medium text-[#DC2626] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              {resetSent && (
                <p className="text-xs font-medium text-[#28243A] bg-[#EEE9FF] border border-[#E7E3F0] rounded-lg px-3 py-2">
                  Demo reset instructions prepared for <span className="font-semibold">{email}</span>.
                  You can now return to Sign In.
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl bg-[#28243A] text-white text-sm font-semibold hover:bg-[#383250] transition-colors cursor-pointer"
              >
                {tab === 'login'
                  ? 'Sign In to Workspace'
                  : tab === 'register'
                    ? 'Create Demo Student Account'
                    : 'Send Demo Reset Link'}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-[#E7E3F0]">
              <p className="text-xs text-[#5E5873] mb-3">
                Quick evaluation access with pre-populated MCA student profile:
              </p>
              <button
                type="button"
                onClick={() => {
                  onNotify('Signed in as Aastha Dhaiya (KIET MCA Demo)', 'success');
                  onLoginSuccess();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-[#F98AC7] text-[#28243A] text-sm font-bold hover:bg-[#f474bb] transition-colors cursor-pointer"
              >
                Continue as Aastha Dhaiya (Demo Student)
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
