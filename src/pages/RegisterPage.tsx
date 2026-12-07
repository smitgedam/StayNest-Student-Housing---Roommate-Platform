import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  ArrowLeft,
  AlertCircle,
  Mail,
  Lock,
  User as UserIcon,
  Phone,
  Building,
  GraduationCap,
  ArrowRight,
  Sun,
  Moon,
  Eye,
  EyeOff,
  Check,
  UtensilsCrossed,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { BrandPodEmblem } from '../components/StayNestLogo';
import { UserRole } from '../types';

interface RegisterPageProps {
  onSwitchToLogin: () => void;
  onSuccess: () => void;
  initialRole?: UserRole;
  onBackToLanding?: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({
  onSwitchToLogin,
  onSuccess,
  initialRole = 'student',
  onBackToLanding,
}) => {
  const { register, error: serverError, clearError } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>(initialRole);
  const [college, setCollege] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    college?: string;
    phone?: string;
  }>({});

  const validate = () => {
    const errors: typeof validationErrors = {};

    // 1. Full name is mandatory
    if (!name.trim()) {
      errors.name = 'Full name is mandatory.';
    }

    // 2. Email is mandatory
    if (!email.trim()) {
      errors.email = 'Email address is mandatory.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    // 3. Password is mandatory and should be >= 6 chars
    if (!password) {
      errors.password = 'Password is mandatory.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters long.';
    }

    // 4. College is mandatory for students
    if (role === 'student' && !college.trim()) {
      errors.college = 'College/University name is mandatory for students.';
    }

    // 5. Phone is mandatory
    if (!phone.trim()) {
      errors.phone = 'Phone number is mandatory.';
    } else if (!/^[+\d\s\-()]{7,15}$/.test(phone.trim())) {
      errors.phone = 'Please enter a valid phone number.';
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
    const ok = await register({
      name: name.trim(),
      email: email.trim(),
      password,
      role,
      college: role === 'student' ? college.trim() : undefined,
      phone: phone.trim(),
    });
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
      <div className="w-full max-w-lg flex items-center justify-between mb-4 z-10">
        {onBackToLanding ? (
          <button
            onClick={onBackToLanding}
            className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer transition shadow-2xs"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span>Home</span>
          </button>
        ) : <div />}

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

      {/* Main Registration Card */}
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-7 sm:p-9 shadow-xl z-10 animate-fade-in-up">
        {/* Brand Emblem Pod */}
        <BrandPodEmblem />

        {/* Title and Subtitle */}
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Create Account
          </h1>
          <p className="text-xs font-semibold tracking-wider text-blue-600 dark:text-blue-400 uppercase mt-1">
            Join the verified student community
          </p>
        </div>

        {serverError && (
          <div className="p-3 mb-4 rounded-xl bg-red-50 dark:bg-red-950/70 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          {/* 1. Full Name (Mandatory) */}
          <div>
            <div className="flex items-center justify-between mb-1 px-1">
              <label htmlFor="reg-name" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Full Name <span className="text-red-500 font-bold">*</span>
              </label>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase">Required</span>
            </div>
            <div className="relative">
              <UserIcon className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reg-name"
                type="text"
                value={name}
                onChange={(e) => {
                  clearError();
                  setName(e.target.value);
                  if (validationErrors.name) setValidationErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="e.g. Rahul Sharma"
                className={`w-full rounded-2xl py-3 pl-11 pr-4 text-xs font-medium bg-slate-50 dark:bg-slate-800/80 border ${
                  validationErrors.name
                    ? 'border-red-500 ring-1 ring-red-500'
                    : 'border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20'
                } transition`}
                required
              />
            </div>
            {validationErrors.name && (
              <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 pl-1 flex items-center gap-1 font-semibold">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{validationErrors.name}</span>
              </p>
            )}
          </div>

          {/* 2. Email Address (Mandatory) */}
          <div>
            <div className="flex items-center justify-between mb-1 px-1">
              <label htmlFor="reg-email" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Email Address <span className="text-red-500 font-bold">*</span>
              </label>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase">Required</span>
            </div>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => {
                  clearError();
                  setEmail(e.target.value);
                  if (validationErrors.email) setValidationErrors((prev) => ({ ...prev, email: undefined }));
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

          {/* 3. Password (Mandatory) */}
          <div>
            <div className="flex items-center justify-between mb-1 px-1">
              <label htmlFor="reg-password" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Password <span className="text-red-500 font-bold">*</span>
              </label>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase">Min 6 chars</span>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  clearError();
                  setPassword(e.target.value);
                  if (validationErrors.password) setValidationErrors((prev) => ({ ...prev, password: undefined }));
                }}
                placeholder="Create secure password"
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

          {/* 4. Role Selection (Tabs) */}
          <div>
            <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1 px-1">
              I am a <span className="text-red-500 font-bold">*</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setRole('student')}
                className={`p-2.5 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition cursor-pointer ${
                  role === 'student'
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 shadow-2xs'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Student</span>
              </button>

              <button
                type="button"
                onClick={() => setRole('owner')}
                className={`p-2.5 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition cursor-pointer ${
                  role === 'owner'
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 shadow-2xs'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <Building className="w-4 h-4" />
                <span>Owner</span>
              </button>

              <button
                type="button"
                onClick={() => setRole('mess_provider')}
                className={`p-2.5 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition cursor-pointer ${
                  role === 'mess_provider'
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 shadow-2xs'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                }`}
              >
                <UtensilsCrossed className="w-4 h-4" />
                <span>Mess Host</span>
              </button>
            </div>
          </div>

          {/* 5. College (Mandatory for students) */}
          {role === 'student' && (
            <div>
              <div className="flex items-center justify-between mb-1 px-1">
                <label htmlFor="reg-college" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  College / University <span className="text-red-500 font-bold">*</span>
                </label>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase">Mandatory</span>
              </div>
              <div className="relative">
                <GraduationCap className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="reg-college"
                  type="text"
                  value={college}
                  onChange={(e) => {
                    clearError();
                    setCollege(e.target.value);
                    if (validationErrors.college) setValidationErrors((prev) => ({ ...prev, college: undefined }));
                  }}
                  placeholder="e.g. Delhi Technological University (DTU)"
                  className={`w-full rounded-2xl py-3 pl-11 pr-4 text-xs font-medium bg-slate-50 dark:bg-slate-800/80 border ${
                    validationErrors.college
                      ? 'border-red-500 ring-1 ring-red-500'
                      : 'border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20'
                  } transition`}
                  required
                />
              </div>
              {validationErrors.college && (
                <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 pl-1 flex items-center gap-1 font-semibold">
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{validationErrors.college}</span>
                </p>
              )}
            </div>
          )}

          {/* 6. Phone Number (Mandatory) */}
          <div>
            <div className="flex items-center justify-between mb-1 px-1">
              <label htmlFor="reg-phone" className="text-xs font-bold text-slate-800 dark:text-slate-200">
                Phone Number <span className="text-red-500 font-bold">*</span>
              </label>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase">Required</span>
            </div>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="reg-phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  clearError();
                  setPhone(e.target.value);
                  if (validationErrors.phone) setValidationErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="+91 98765 43210"
                className={`w-full rounded-2xl py-3 pl-11 pr-4 text-xs font-medium bg-slate-50 dark:bg-slate-800/80 border ${
                  validationErrors.phone
                    ? 'border-red-500 ring-1 ring-red-500'
                    : 'border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20'
                } transition`}
                required
              />
            </div>
            {validationErrors.phone && (
              <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 pl-1 flex items-center gap-1 font-semibold">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{validationErrors.phone}</span>
              </p>
            )}
          </div>

          {/* Primary Action Button */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-3 py-3.5 px-6 rounded-2xl font-bold text-sm tracking-wide flex items-center justify-between cursor-pointer bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 transition-all duration-200 active:scale-[0.99] disabled:opacity-60"
          >
            <span className="flex-1 text-center font-extrabold pl-6">
              {submitting ? 'Creating Account...' : 'Register Account'}
            </span>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <ArrowRight className="w-4 h-4 text-white" />
            </div>
          </button>
        </form>

        {/* Footer Link to Login */}
        <div className="text-center text-xs text-slate-600 dark:text-slate-400 pt-5 mt-5 border-t border-slate-200 dark:border-slate-800">
          Already have an account?{' '}
          <button
            onClick={onSwitchToLogin}
            className="text-blue-600 dark:text-blue-400 font-extrabold hover:underline cursor-pointer"
          >
            Log in
          </button>
        </div>
      </div>

      {/* Footer Minimalist Micro-copy */}
      <div className="w-full max-w-lg mt-6 text-center text-[10px] font-bold tracking-widest text-slate-400 dark:text-slate-500 uppercase z-10">
        CONNECT • DISCOVER • LIVE BETTER
      </div>
    </div>
  );
};
