import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  ArrowLeft,
  AlertCircle,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sun,
  Moon,
  Check,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { BrandPodEmblem } from '../components/StayNestLogo';

interface LoginPageProps {
  onSwitchToRegister: () => void;
  onSuccess: () => void;
  onBackToLanding?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onSwitchToRegister,
  onSuccess,
  onBackToLanding,
}) => {
  const { login, error: serverError, clearError } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const errors: { email?: string; password?: string } = {};

    // Email is mandatory
    if (!email.trim()) {
      errors.email = 'Email address is mandatory.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    // Password is mandatory
    if (!password) {
      errors.password = 'Password is mandatory.';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clearError();

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    const ok = await login(email.trim(), password);
    setSubmitting(false);
    if (ok) {
      onSuccess();
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col justify-center items-center px-4 py-8 sm:py-12 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 select-none">
      {/* Subtle Ambient Glow */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/15 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-500/15 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar: Back to Home + Dark/Light Toggle */}
      <div className="w-full max-w-md flex items-center justify-between mb-4 z-10">
        {onBackToLanding ? (
          <button
            onClick={onBackToLanding}
            className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer transition shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>Home</span>
          </button>
        ) : <div />}

        {/* Circular Theme Toggle */}
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="w-10 h-10 rounded-full flex items-center justify-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition shadow-2xs"
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-blue-500" />
          )}
        </button>
      </div>

      {/* Main Login Card */}
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-7 sm:p-9 shadow-xl z-10 animate-fade-in-up">
        {/* Brand Emblem Pod */}
        <BrandPodEmblem />

        {/* Title and Subtitle */}
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Welcome Back
          </h1>
          <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase mt-1">
            Sign in to continue
          </p>
        </div>

        {serverError && (
          <div className="p-3 mb-4 rounded-xl bg-red-50 dark:bg-red-950/70 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Email / Username Input */}
          <div>
            <div className="flex items-center justify-between mb-1 px-1">
              <label htmlFor="login-email" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Username or Email <span className="text-red-500 font-bold">*</span>
              </label>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase">Required</span>
            </div>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => {
                  clearError();
                  setEmail(e.target.value);
                  if (validationErrors.email) {
                    setValidationErrors((prev) => ({ ...prev, email: undefined }));
                  }
                }}
                placeholder="you@college.edu"
                className={`w-full rounded-2xl py-3 pl-11 pr-4 text-xs font-medium bg-slate-50 dark:bg-slate-800/80 border ${
                  validationErrors.email
                    ? 'border-red-500 ring-1 ring-red-500'
                    : 'border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20'
                } transition`}
                required
              />
            </div>
            {validationErrors.email && (
              <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 pl-1 flex items-center gap-1 font-semibold">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{validationErrors.email}</span>
              </p>
            )}
          </div>

          {/* Password Input */}
          <div>
            <div className="flex items-center justify-between mb-1 px-1">
              <label htmlFor="login-password" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Password <span className="text-red-500 font-bold">*</span>
              </label>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase">Required</span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  clearError();
                  setPassword(e.target.value);
                  if (validationErrors.password) {
                    setValidationErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                placeholder="Enter password"
                className={`w-full rounded-2xl py-3 pl-11 pr-11 text-xs font-medium bg-slate-50 dark:bg-slate-800/80 border ${
                  validationErrors.password
                    ? 'border-red-500 ring-1 ring-red-500'
                    : 'border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20'
                } transition`}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 cursor-pointer"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {validationErrors.password && (
              <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 pl-1 flex items-center gap-1 font-semibold">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{validationErrors.password}</span>
              </p>
            )}
          </div>

          {/* Remember Me & Forgot Password Row */}
          <div className="flex items-center justify-between pt-1 text-xs">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <div
                onClick={() => setRememberMe(!rememberMe)}
                className={`w-4 h-4 rounded-md flex items-center justify-center transition border ${
                  rememberMe
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600'
                }`}
              >
                {rememberMe && <Check className="w-3 h-3 stroke-[3]" />}
              </div>
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Remember Me
              </span>
            </label>

            <button
              type="button"
              onClick={() => alert('Password reset link has been dispatched to your email address.')}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>

          {/* Primary Action Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-2 py-3.5 px-6 rounded-2xl font-bold text-sm tracking-wide flex items-center justify-between cursor-pointer bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 transition-all duration-200 active:scale-[0.99] disabled:opacity-60"
          >
            <span className="flex-1 text-center font-extrabold pl-6">
              {submitting ? 'Authenticating...' : 'Login'}
            </span>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <ArrowRight className="w-4 h-4 text-white" />
            </div>
          </button>
        </form>

        {/* Footer Link to Register */}
        <div className="text-center text-xs text-slate-600 dark:text-slate-400 pt-5 mt-5 border-t border-slate-200 dark:border-slate-800">
          Need an account?{' '}
          <button
            onClick={onSwitchToRegister}
            className="text-blue-600 dark:text-blue-400 font-extrabold hover:underline cursor-pointer"
          >
            Create account
          </button>
        </div>
      </div>

      {/* Footer Minimalist Micro-copy */}
      <div className="w-full max-w-md mt-6 text-center text-[10px] font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase z-10">
        CONNECT • DISCOVER • LIVE BETTER
      </div>
    </div>
  );
};
