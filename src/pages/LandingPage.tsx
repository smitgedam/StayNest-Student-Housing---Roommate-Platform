import React, { useState } from 'react';
import {
  LogIn,
  UserPlus,
  ShieldCheck,
  MapPin,
  UtensilsCrossed,
  Users,
  ArrowRight,
  CheckCircle2,
  Star,
  Building2,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Zap,
  Check,
  Receipt,
  Wrench,
  ShieldAlert,
  DollarSign
} from 'lucide-react';
import { StayNestLogo } from '../components/StayNestLogo';
import { ThemeToggle } from '../components/ThemeToggle';

interface LandingPageProps {
  onNavigateToLogin: () => void;
  onNavigateToRegister: (initialRole?: 'student' | 'owner' | 'mess_provider') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigateToLogin,
  onNavigateToRegister,
}) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState<'students' | 'owners' | 'mess'>('students');
  const [activeModule, setActiveModule] = useState<'housing' | 'roommates' | 'mess' | 'tools'>('housing');

  const realWorldProblems = [
    {
      id: 'brokerage',
      icon: DollarSign,
      problemTitle: 'The Predatory Brokerage Trap',
      problemDesc:
        'Students moving to a new university city often forfeit 1 to 2 months of hard-earned rent budget to middlemen brokers who demand exorbitant commissions and vanish once the payment is made.',
      solutionTitle: '100% Direct & Zero Brokerage',
      solutionDesc:
        'StayNest eliminates brokers entirely. Students connect directly with authenticated PG owners and landlords with guaranteed ₹0 brokerage fees and transparent digital rent receipts.',
      stat: '₹12,000+ Average Savings Per Student',
    },
    {
      id: 'fraud',
      icon: ShieldAlert,
      problemTitle: 'Misleading Listings & "Bait-and-Switch"',
      problemDesc:
        'Unregulated portals feature outdated pictures, hidden utility charges, and deceptive claims of being "a short stroll to campus" that actually turn out to be unsafe miles away.',
      solutionTitle: 'KYC Verification & Verified GPS Coordinates',
      solutionDesc:
        'Every StayNest property undergoes identity verification, physical amenity audits, and precise geocoding with real-time walking and transit time calculators to university gates.',
      stat: '100% Physical & GPS Verified Listings',
    },
    {
      id: 'roommates',
      icon: Users,
      problemTitle: 'Incompatible Roommates & Toxic Living',
      problemDesc:
        'Randomly assigned flatmates with opposing sleep schedules, study habits, dietary friction, or cleanliness clashes cause chronic stress and hurt academic performance during exams.',
      solutionTitle: 'Intelligent Lifestyle Compatibility Matching',
      solutionDesc:
        'Our algorithmic compatibility engine evaluates study hours, sleep chronotypes (night owls vs. early birds), cleanliness habits, and academic year to recommend ideal peer matches.',
      stat: '94% Roommate Harmony Retention Rate',
    },
    {
      id: 'mess',
      icon: UtensilsCrossed,
      problemTitle: 'Unhygienic Food & Dining Uncertainty',
      problemDesc:
        'Hostel students pay hefty non-refundable advance meal fees without knowing what is cooking on any given day, enduring repetitive meals and lacking any mechanism to voice feedback.',
      solutionTitle: 'Live Daily Mess Directory & Community Reviews',
      solutionDesc:
        'Campus kitchens and independent mess providers publish real-time breakfast, lunch, and dinner menus every morning, complete with student hygiene ratings and pause-friendly meal passes.',
      stat: 'Daily Menu Broadcasts & Hygiene Scores',
    },
    {
      id: 'maintenance',
      icon: Wrench,
      problemTitle: 'Neglected Repairs & Disputed Deposits',
      problemDesc:
        'When Wi-Fi fails, plumbing leaks, or appliances break down, students are left without an escalation channel, leading to bitter arguments and unfair security deposit deductions.',
      solutionTitle: 'Digital Maintenance Tracker & Leases',
      solutionDesc:
        'Log maintenance tickets with photo evidence and priority status. Track repair progress in real time with timestamped records that protect both tenant and landlord.',
      stat: 'Transparent SLA & Resolution Tracking',
    },
    {
      id: 'expenses',
      icon: Receipt,
      problemTitle: 'Awkward & Disorganized Shared Expenses',
      problemDesc:
        'Splitting monthly electricity bills, water refills, Wi-Fi packages, and shared flat groceries manually leads to awkward confrontations and forgotten debts among roommates.',
      solutionTitle: 'Built-in Room Expense Splitter',
      solutionDesc:
        'Track and split flatmate expenses effortlessly. Automatically calculate equal or custom splits, view settlement statuses, and maintain complete financial peace of mind.',
      stat: 'Instant Per-Person Calculation & Logging',
    },
  ];

  const faqs = [
    {
      q: 'What exactly is StayNest and who is it built for?',
      a: 'StayNest is an integrated web application built specifically for the university student living ecosystem. It connects university students, verified student accommodation owners (PGs, hostels, private flats), and campus mess providers onto a single, transparent, broker-free platform.',
    },
    {
      q: 'Is StayNest completely free for university students?',
      a: 'Yes, 100%! Students can search listings, calculate campus commute times, message verified owners, find compatible roommates, view daily mess menus, split expenses, and raise maintenance tickets without paying any brokerage fees or hidden charges.',
    },
    {
      q: 'How does StayNest verify property owners and accommodation listings?',
      a: 'All listings undergo KYC verification of owner identity, premises photos, physical safety features (CCTV, fire safety, security wardens), and precise GPS geocoding to calculate genuine walking and transit distances to academic buildings.',
    },
    {
      q: 'How does the Roommate Compatibility matching algorithm work?',
      a: 'Our smart matcher analyzes multi-factor behavioral inputs including study schedules, sleep chronotypes (night owl vs. early bird), dietary preferences (vegetarian, non-vegetarian, Jain), cleanliness standards, and academic branch to calculate compatibility scores.',
    },
    {
      q: 'How can PG owners and Mess providers benefit from StayNest?',
      a: 'Property owners can list rooms for free, fill vacancies with verified university students, and manage maintenance tickets. Mess providers can publish daily breakfast, lunch, snacks, and dinner menus to attract hungry students and manage monthly meal subscriptions.',
    },
    {
      q: 'How do I get started with StayNest?',
      a: 'Getting started is straightforward. Click "Register" to create your free account as a Student, Property Owner, or Mess Provider in seconds, or click "Log In" if you already have an existing account.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 flex flex-col selection:bg-blue-600 selection:text-white transition-colors duration-300">
      {/* Top Neumorphic Header */}
      <header className="sticky top-0 z-50 w-full transform-gpu bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-all duration-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div
              className="flex items-center gap-3 cursor-pointer select-none"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <StayNestLogo size="md" showWordmark={true} variant="navbar" />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 text-xs xl:text-sm font-bold text-slate-600 dark:text-slate-300 dark:text-slate-300">
              <a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                What It Is
              </a>
              <a href="#problems" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                Problems We Solve
              </a>
              <a href="#features" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                Features & Modules
              </a>
              <a href="#how-it-works" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                How It Works
              </a>
              <a href="#faq" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                FAQ
              </a>
            </nav>

            {/* Auth Buttons: Login and Register (Neumorphic Style) */}
            <div className="flex items-center gap-3">
              <ThemeToggle />

              {/* Neumorphic Login Button */}
              <button
                id="landing-login-btn"
                onClick={onNavigateToLogin}
                className="neu-button inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-200 rounded-xl cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Log In</span>
              </button>

              {/* Neumorphic Primary Register Button */}
              <button
                id="landing-register-btn"
                onClick={() => onNavigateToRegister('student')}
                className="neu-primary-btn inline-flex items-center gap-2 px-5 py-2 text-xs sm:text-sm font-extrabold rounded-xl cursor-pointer text-white"
              >
                <UserPlus className="w-3.5 h-3.5 text-white" />
                <span className="text-white">Register</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section: What The Web Application Is & Core Mission */}
      <section id="about" className="relative overflow-hidden pt-10 sm:pt-16 pb-16 sm:pb-24 border-b border-slate-200 dark:border-slate-800">
        {/* Soft Neumorphic Ambient Lighting Disks */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-80 bg-gradient-to-br from-blue-500/15 via-indigo-500/10 to-transparent dark:from-blue-600/20 pointer-events-none blur-3xl rounded-full animate-pulse-glow" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: What It Is, Problem Context, Actions */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left animate-fade-in-up">
              {/* Product Badge */}
              <div className="neu-card-subtle inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-600 dark:text-blue-400 animate-float-subtle">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
                <span>All-In-One Student Accommodation & Living Platform</span>
                <span className="text-blue-400">•</span>
                <span className="font-extrabold text-slate-900 dark:text-slate-200">Zero Brokerage</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
                Solving the Real-World Chaos of{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 dark:from-blue-400 dark:via-indigo-300 dark:to-blue-300">
                  Student Housing & Food.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                StayNest is a centralized web application engineered to protect students from predatory broker fees, fake listings, incompatible roommates, and poor dining. It connects students directly with verified property owners and live daily mess services with complete transparency.
              </p>

              {/* Neumorphic Action Buttons (Directly inspired by Image 2) */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4">
                <button
                  id="hero-register-btn"
                  onClick={() => onNavigateToRegister('student')}
                  className="neu-primary-btn w-full sm:w-auto inline-flex items-center justify-between gap-4 px-6 py-3.5 rounded-2xl font-bold text-sm sm:text-base cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <UserPlus className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
                    <span className="text-white font-extrabold">Register Free Account</span>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                    <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>

                <button
                  id="hero-login-btn"
                  onClick={onNavigateToLogin}
                  className="neu-button w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-slate-900 dark:text-slate-200 font-bold text-sm sm:text-base rounded-2xl cursor-pointer"
                >
                  <LogIn className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Log In to Application</span>
                </button>
              </div>

              {/* Persona Quick Launch Cards (Neumorphic Style) */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 dark:border-slate-800">
                <p className="text-xs font-bold text-blue-600 dark:text-blue-400 dark:text-blue-400 uppercase tracking-wider mb-2.5">
                  Explore tailored platform interfaces:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => onNavigateToRegister('student')}
                    className="neu-card-subtle p-3.5 rounded-2xl text-left cursor-pointer group transition-transform duration-200 hover:scale-[1.02]"
                  >
                    <div className="flex items-center justify-between text-xs font-extrabold text-slate-900 dark:text-slate-200">
                      <span>🎓 For Students</span>
                      <ArrowRight className="w-3 h-3 text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition" />
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 dark:text-slate-400 truncate mt-0.5 font-medium">Find rooms, roommates & mess</p>
                  </button>

                  <button
                    onClick={() => onNavigateToRegister('owner')}
                    className="neu-card-subtle p-3.5 rounded-2xl text-left cursor-pointer group transition-transform duration-200 hover:scale-[1.02]"
                  >
                    <div className="flex items-center justify-between text-xs font-extrabold text-slate-900 dark:text-slate-200">
                      <span>🏠 For Property Owners</span>
                      <ArrowRight className="w-3 h-3 text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition" />
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 dark:text-slate-400 truncate mt-0.5 font-medium">List rooms & manage tenants</p>
                  </button>

                  <button
                    onClick={() => onNavigateToRegister('mess_provider')}
                    className="neu-card-subtle p-3.5 rounded-2xl text-left cursor-pointer group transition-transform duration-200 hover:scale-[1.02]"
                  >
                    <div className="flex items-center justify-between text-xs font-extrabold text-slate-900 dark:text-slate-200">
                      <span>🍲 For Mess Providers</span>
                      <ArrowRight className="w-3 h-3 text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition" />
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 dark:text-slate-400 truncate mt-0.5 font-medium">Publish menus & subscriptions</p>
                  </button>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300 dark:text-slate-300 pt-2">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Verified Landlord Credentials</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>Real Geocoded Campus Distances</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>Authentic Student Reviews</span>
                </div>
              </div>
            </div>

            {/* Right Column: Live Web Application Showcase Preview (Neumorphic Card) */}
            <div className="lg:col-span-5 relative animate-fade-in-up delay-200">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="neu-card rounded-[32px] p-5 sm:p-6 overflow-hidden">
                  
                  {/* Card Header Bar */}
                  <div className="pb-3 mb-4 border-b border-slate-200 dark:border-slate-800 dark:border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-amber-400" />
                      <div className="w-3 h-3 rounded-full bg-blue-600 dark:bg-blue-400" />
                      <span className="text-[11px] font-extrabold text-slate-900 dark:text-slate-200 ml-2">StayNest Platform Live View</span>
                    </div>
                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 dark:bg-slate-800 dark:text-slate-200">
                      ACTIVE PLATFORM
                    </span>
                  </div>

                  {/* Showcase Component Mockup */}
                  <div className="space-y-4">
                    {/* Verified Listing Preview */}
                    <div className="neu-input rounded-2xl p-4 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-blue-600 text-white dark:bg-slate-800 dark:text-slate-200">
                              Verified Student PG
                            </span>
                            <span className="text-[10px] text-blue-600 dark:text-blue-400 font-bold flex items-center gap-0.5">
                              <ShieldCheck className="w-3 h-3" /> Zero Brokerage
                            </span>
                          </div>
                          <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-1">
                            Campus View Scholars Residency
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 dark:text-slate-400 flex items-center gap-1 mt-0.5 font-medium">
                            <MapPin className="w-3 h-3 text-red-500" />
                            <span>Walking Distance • 350m from University Gate</span>
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-black text-blue-600 dark:text-blue-400">₹8,000</div>
                          <span className="text-[10px] text-slate-900/60 dark:text-slate-200/60">per month</span>
                        </div>
                      </div>

                      {/* Amenities */}
                      <div className="flex flex-wrap gap-1.5 text-[10px]">
                        <span className="px-2 py-0.5 rounded-md bg-white/70 dark:bg-slate-800 font-semibold text-slate-900 dark:text-slate-200">⚡ 24x7 Power Backup</span>
                        <span className="px-2 py-0.5 rounded-md bg-white/70 dark:bg-slate-800 font-semibold text-slate-900 dark:text-slate-200">📶 High-Speed WiFi</span>
                        <span className="px-2 py-0.5 rounded-md bg-white/70 dark:bg-slate-800 font-semibold text-slate-900 dark:text-slate-200">❄️ AC Room</span>
                        <span className="px-2 py-0.5 rounded-md bg-white/70 dark:bg-slate-800 font-semibold text-slate-900 dark:text-slate-200">🛡️ Biometric Entry</span>
                      </div>

                      <div className="flex items-center justify-between pt-1 border-t border-slate-200 dark:border-slate-800 dark:border-slate-800 text-[11px]">
                        <span className="text-amber-500 font-bold flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 fill-amber-500" /> 4.9 (42 verified reviews)
                        </span>
                        <span className="text-blue-600 dark:text-blue-400 font-bold">Direct Owner Contact</span>
                      </div>
                    </div>

                    {/* Roommate Matching Score Preview */}
                    <div className="neu-card-subtle rounded-2xl p-3.5 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-blue-600/15 dark:bg-blue-400/20 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs">
                            <Users className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900 dark:text-white">Smart Roommate Matching</div>
                            <div className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">96% Compatibility Match</div>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-slate-800 text-blue-900 dark:text-slate-200">
                          Matched Habits
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 text-[10px] text-center">
                        <div className="p-1.5 rounded-xl neu-input font-bold">
                          <span className="text-slate-900/60 dark:text-slate-200/60 block font-normal text-[9px]">Sleep Cycle</span>
                          <span>Night Owl 🦉</span>
                        </div>
                        <div className="p-1.5 rounded-xl neu-input font-bold">
                          <span className="text-slate-900/60 dark:text-slate-200/60 block font-normal text-[9px]">Study Hours</span>
                          <span>Late Quiet 📚</span>
                        </div>
                        <div className="p-1.5 rounded-xl neu-input font-bold">
                          <span className="text-slate-900/60 dark:text-slate-200/60 block font-normal text-[9px]">Diet Habit</span>
                          <span>Pure Veg 🥗</span>
                        </div>
                      </div>
                    </div>

                    {/* Live Mess Dining Card Preview */}
                    <div className="neu-card-subtle rounded-2xl p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <UtensilsCrossed className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                          <span className="text-xs font-bold text-slate-900 dark:text-white">Live Daily Mess Menu</span>
                        </div>
                        <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">Updated Today</span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 dark:text-slate-300 font-medium">
                        Dinner: Shahi Paneer, Dal Makhani, Fresh Rotis, Rice & Gulab Jamun.
                      </p>
                    </div>

                    {/* Quick Access CTA */}
                    <div className="neu-input rounded-2xl p-3 flex items-center justify-between gap-3">
                      <div className="text-xs">
                        <span className="font-extrabold text-blue-600 dark:text-blue-400">Ready to explore listings?</span>
                        <p className="text-[10px] text-slate-900/60 dark:text-slate-200/60">Join verified students living smarter</p>
                      </div>
                      <button
                        onClick={onNavigateToLogin}
                        className="neu-primary-btn px-4 py-1.5 text-xs font-extrabold rounded-xl shrink-0 cursor-pointer"
                      >
                        Sign In →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Key Real-World Problems Solved (Neumorphic Cards) */}
      <section id="problems" className="py-16 sm:py-24 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Addressing Real Student Frustrations
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Real-World Problems This Web Application Solves
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 dark:text-slate-300 font-medium">
              Moving to college should be about education and personal growth, not being taken advantage of by unregulated offline middlemen. Here is why StayNest was created.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {realWorldProblems.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.id}
                  className="neu-card rounded-[28px] p-6 flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300 group"
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl neu-button flex items-center justify-center text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase px-3 py-1 rounded-full neu-track text-blue-600 dark:text-blue-400">
                        Problem & Solution
                      </span>
                    </div>

                    {/* The Problem */}
                    <div className="neu-input rounded-2xl p-3.5 space-y-1.5 border-l-3 border-l-red-500">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-red-700 dark:text-red-400">
                        <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                        <span>The Problem: {item.problemTitle}</span>
                      </div>
                      <p className="text-xs text-slate-900/75 dark:text-slate-200/75 leading-relaxed font-medium">
                        {item.problemDesc}
                      </p>
                    </div>

                    {/* The StayNest Solution */}
                    <div className="neu-input rounded-2xl p-3.5 space-y-1.5 border-l-3 border-l-blue-600 dark:border-l-blue-400">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>StayNest Solution: {item.solutionTitle}</span>
                      </div>
                      <p className="text-xs text-slate-900/75 dark:text-slate-200/75 leading-relaxed font-medium">
                        {item.solutionDesc}
                      </p>
                    </div>
                  </div>

                  {/* Stat / Outcome */}
                  <div className="mt-5 pt-3.5 border-t border-slate-200 dark:border-slate-800 dark:border-slate-800 text-[11px] font-bold text-blue-600 dark:text-blue-400 flex items-center justify-between">
                    <span>{item.stat}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What The Web Application Is Used For (Core Modules & Capabilities) */}
      <section id="features" className="py-16 sm:py-24 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Application Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              What The Web Application Is Used For
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 dark:text-slate-300 font-medium">
              StayNest integrates every aspect of student life into modular, purposeful tools designed for ease of use.
            </p>

            {/* Neumorphic Module Switcher Tabs */}
            <div className="pt-4 flex justify-center">
              <div className="neu-track rounded-2xl p-1.5 flex flex-wrap items-center justify-center gap-1.5">
                <button
                  onClick={() => setActiveModule('housing')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 cursor-pointer ${
                    activeModule === 'housing'
                      ? 'neu-tab-active font-extrabold'
                      : 'text-slate-500 dark:text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Building2 className="w-4 h-4" />
                  <span>1. Verified Housing Discovery</span>
                </button>

                <button
                  onClick={() => setActiveModule('roommates')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 cursor-pointer ${
                    activeModule === 'roommates'
                      ? 'neu-tab-active font-extrabold'
                      : 'text-slate-500 dark:text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>2. Roommate Compatibility</span>
                </button>

                <button
                  onClick={() => setActiveModule('mess')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 cursor-pointer ${
                    activeModule === 'mess'
                      ? 'neu-tab-active font-extrabold'
                      : 'text-slate-500 dark:text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>3. Daily Mess & Meal Plans</span>
                </button>

                <button
                  onClick={() => setActiveModule('tools')}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition flex items-center gap-2 cursor-pointer ${
                    activeModule === 'tools'
                      ? 'neu-tab-active font-extrabold'
                      : 'text-slate-500 dark:text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>4. Living Management Tools</span>
                </button>
              </div>
            </div>
          </div>

          {/* Module Dynamic Content (Neumorphic Card) */}
          <div className="neu-card rounded-[32px] p-6 sm:p-10 transition-all duration-300">
            {activeModule === 'housing' && (
              <div key="housing" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
                <div className="lg:col-span-7 space-y-4">
                  <div className="neu-track inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-blue-600 dark:text-blue-400 text-xs font-bold">
                    <MapPin className="w-3.5 h-3.5" />
                    Interactive Map & Geocoded Listings
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    Find Safe, Verified Accommodations Without Middlemen
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                    Used by students to explore curated listings of student PGs, hostels, and shared flats. Every property specifies exact monthly rent, room sharing formats (single, double, triple), safety amenities, and geocoded walking distance to campus gates.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300">
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Direct in-app messaging with verified owners (no broker commissions)</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Walking and driving time calculated directly to university gates</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Detailed breakdown of deposit terms, utility charges, and curfews</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Physical audit badge verifying clean bathrooms, power backup, and Wi-Fi</span>
                    </li>
                  </ul>
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={() => onNavigateToRegister('student')}
                      className="neu-primary-btn px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl cursor-pointer"
                    >
                      Browse Accommodations (Register)
                    </button>
                    <button
                      onClick={onNavigateToLogin}
                      className="neu-button px-5 py-2.5 text-slate-900 dark:text-slate-200 font-bold text-xs sm:text-sm rounded-xl cursor-pointer"
                    >
                      Log In to Explore
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="neu-input rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 dark:border-slate-800 pb-2">
                      <span className="font-bold text-xs text-slate-900 dark:text-slate-200">Verified Housing Module</span>
                      <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">Real-Time Data</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Campus Distance</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Walking & Transit Time</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Direct Owner Chat</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Zero Broker Contact</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Deposit Security</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Standardized Terms</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Lease Agreement</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Generated In-App Instantly</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModule === 'roommates' && (
              <div key="roommates" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
                <div className="lg:col-span-7 space-y-4">
                  <div className="neu-track inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-blue-600 dark:text-blue-400 text-xs font-bold">
                    <Users className="w-3.5 h-3.5" />
                    Intelligent Peer Matching
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    Match With Peers Who Share Your Rhythm & Lifestyle
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                    Used by university students to avoid toxic or incompatible living situations. Instead of random assignments, our algorithm scores potential flatmates based on genuine lifestyle variables.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300">
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Study rhythm alignment (quiet late-night study vs. morning routines)</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Dietary comfort (Pure Vegetarian, Vegan, Eggetarian, Non-Vegetarian)</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Cleanliness benchmarks and chore-sharing expectations</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Academic year and branch matching for shared coursework collaboration</span>
                    </li>
                  </ul>
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={() => onNavigateToRegister('student')}
                      className="neu-primary-btn px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl cursor-pointer"
                    >
                      Find Roommate (Register)
                    </button>
                    <button
                      onClick={onNavigateToLogin}
                      className="neu-button px-5 py-2.5 text-slate-900 dark:text-slate-200 font-bold text-xs sm:text-sm rounded-xl cursor-pointer"
                    >
                      Log In to Quiz
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="neu-input rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 dark:border-slate-800 pb-2">
                      <span className="font-bold text-xs text-slate-900 dark:text-slate-200">Compatibility Breakdown</span>
                      <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">94% Retention</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Chronotype Matching</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Sleep Cycles Synced</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Study Habits</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Exam Routine Harmony</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Dietary Preferences</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Kitchen Comfort</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">In-App Direct Chat</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Pre-Move Connection</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModule === 'mess' && (
              <div key="mess" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
                <div className="lg:col-span-7 space-y-4">
                  <div className="neu-track inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-blue-600 dark:text-blue-400 text-xs font-bold">
                    <UtensilsCrossed className="w-3.5 h-3.5" />
                    Daily Meal Tracking & Hygiene
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    Daily Mess Menus, Real Student Reviews & Flexible Plans
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                    Used by students to know exactly what meal is being served today across campus eateries, read peer hygiene reviews, vote on weekly dishes, and subscribe to monthly dining passes.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300">
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Live 4-meal daily menu broadcasts: Breakfast, Lunch, Evening Snacks, and Dinner</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Transparent dietary labeling: Pure Vegetarian, Jain, and Non-Vegetarian options</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Student hygiene ratings and daily menu upvoting</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Subscription pass management with holiday pause feature</span>
                    </li>
                  </ul>
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={() => onNavigateToRegister('student')}
                      className="neu-primary-btn px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl cursor-pointer"
                    >
                      View Mess Directory (Register)
                    </button>
                    <button
                      onClick={onNavigateToLogin}
                      className="neu-button px-5 py-2.5 text-slate-900 dark:text-slate-200 font-bold text-xs sm:text-sm rounded-xl cursor-pointer"
                    >
                      Log In to View Menus
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="neu-input rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 dark:border-slate-800 pb-2">
                      <span className="font-bold text-xs text-slate-900 dark:text-slate-200">Daily Dining Features</span>
                      <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">Real-Time Update</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Morning Broadcast</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Live before 8:00 AM daily</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Cleanliness & Hygiene Audit</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Student & Peer Verified</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Community Meal Upvoting</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Live student feedback</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Monthly Pass Savings</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Save up to 35% on meals</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModule === 'tools' && (
              <div key="tools" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-in">
                <div className="lg:col-span-7 space-y-4">
                  <div className="neu-track inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-blue-600 dark:text-blue-400 text-xs font-bold">
                    <Zap className="w-3.5 h-3.5" />
                    Essential Campus Living Toolkit
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                    Expense Splitters, Maintenance Ticketing & Virtual Agreements
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                    Used by student flatmates and landlords to manage everyday co-living operations smoothly without paper logs or awkward financial conversations.
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300">
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Roommate Expense Splitter: Easily track groceries, Wi-Fi bills, and electricity</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Maintenance Request Tracker: Submit issues with photo proof and monitor owner resolution</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Digital Rent Agreements: Standardized terms protecting student security deposits</span>
                    </li>
                    <li className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <span>Neighborhood Safety Radar: Street illumination, emergency contacts, and safe transit routes</span>
                    </li>
                  </ul>
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={() => onNavigateToRegister('student')}
                      className="neu-primary-btn px-5 py-2.5 font-bold text-xs sm:text-sm rounded-xl cursor-pointer"
                    >
                      Access Living Tools (Register)
                    </button>
                    <button
                      onClick={onNavigateToLogin}
                      className="neu-button px-5 py-2.5 text-slate-900 dark:text-slate-200 font-bold text-xs sm:text-sm rounded-xl cursor-pointer"
                    >
                      Log In to Access
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="neu-input rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 dark:border-slate-800 pb-2">
                      <span className="font-bold text-xs text-slate-900 dark:text-slate-200">Management Dashboard</span>
                      <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold">Included in Free Tier</span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Expense Split Transparency</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Equal & Custom Shares</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Maintenance SLA Tracking</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Live Status Updates</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Rent Agreement Generator</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Instant PDF Download</span>
                      </div>
                      <div className="p-2.5 rounded-xl neu-card-subtle flex items-center justify-between">
                        <span className="text-slate-500 dark:text-slate-400 dark:text-slate-400">Data Privacy</span>
                        <span className="font-bold text-blue-600 dark:text-blue-400">Zero Commercial Ads</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Persona Breakdown (Neumorphic Tabs & Cards) */}
      <section className="py-16 sm:py-24 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Built For The Entire Ecosystem
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              How Each Persona Uses StayNest
            </h2>

            {/* Neumorphic Segmented Tab Control */}
            <div className="pt-2 flex justify-center">
              <div className="neu-track rounded-2xl p-1.5 inline-flex gap-1.5">
                <button
                  onClick={() => setActiveTab('students')}
                  className={`px-4 py-2 text-xs font-extrabold rounded-xl transition cursor-pointer ${
                    activeTab === 'students'
                      ? 'neu-tab-active font-black'
                      : 'text-slate-500 dark:text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  For Students
                </button>
                <button
                  onClick={() => setActiveTab('owners')}
                  className={`px-4 py-2 text-xs font-extrabold rounded-xl transition cursor-pointer ${
                    activeTab === 'owners'
                      ? 'neu-tab-active font-black'
                      : 'text-slate-500 dark:text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  For Property Owners
                </button>
                <button
                  onClick={() => setActiveTab('mess')}
                  className={`px-4 py-2 text-xs font-extrabold rounded-xl transition cursor-pointer ${
                    activeTab === 'mess'
                      ? 'neu-tab-active font-black'
                      : 'text-slate-500 dark:text-slate-400 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  For Mess Providers
                </button>
              </div>
            </div>
          </div>

          {activeTab === 'students' && (
            <div key="students" className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
              <div className="neu-card-subtle p-6 rounded-3xl space-y-3 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl neu-button text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold">
                  1
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Discover & Compare</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                  Search student hostels and apartments on an interactive map. Filter by walking distance to university, AC availability, power backup, and food.
                </p>
              </div>

              <div className="neu-card-subtle p-6 rounded-3xl space-y-3 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl neu-button text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold">
                  2
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Chat & Match Directly</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                  Message property owners directly with zero broker fees. Take the roommate compatibility quiz to connect with like-minded campus peers.
                </p>
              </div>

              <div className="neu-card-subtle p-6 rounded-3xl space-y-3 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl neu-button text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold">
                  3
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Live Hassle-Free</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                  Subscribe to daily verified mess meals, track maintenance requests with live statuses, and easily split flat expenses with roommates.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'owners' && (
            <div key="owners" className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
              <div className="neu-card-subtle p-6 rounded-3xl space-y-3 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl neu-button text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold">
                  1
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">List Rooms in 2 Minutes</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                  Publish your PG or flat with photos, room configurations (single/double/triple), amenities, rules, and campus proximity.
                </p>
              </div>

              <div className="neu-card-subtle p-6 rounded-3xl space-y-3 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl neu-button text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold">
                  2
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Get Verified Student Inquiries</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                  Direct inquiries from verified university students. Stop losing margin to local brokers and fill vacancies faster.
                </p>
              </div>

              <div className="neu-card-subtle p-6 rounded-3xl space-y-3 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl neu-button text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold">
                  3
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Manage Maintenance & Rent</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                  Receive timestamped maintenance tickets from student tenants, update repair statuses, and maintain a 5-star reputation.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'mess' && (
            <div key="mess" className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
              <div className="neu-card-subtle p-6 rounded-3xl space-y-3 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl neu-button text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold">
                  1
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Publish Daily Menus</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                  Upload daily breakfast, lunch, snack, and dinner menus directly so nearby students know what you are serving every morning.
                </p>
              </div>

              <div className="neu-card-subtle p-6 rounded-3xl space-y-3 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl neu-button text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold">
                  2
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Sell Monthly Dining Passes</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                  Offer student meal subscriptions with transparent pricing and automated pause features during college vacation windows.
                </p>
              </div>

              <div className="neu-card-subtle p-6 rounded-3xl space-y-3 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl neu-button text-blue-600 dark:text-blue-400 flex items-center justify-center font-extrabold">
                  3
                </div>
                <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Build Campus Credibility</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                  Gain genuine student reviews and hygiene ratings that help your kitchen stand out among university dining options.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* How It Works (Neumorphic Steps) */}
      <section id="how-it-works" className="py-16 sm:py-24 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Simple & Streamlined
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              How StayNest Works
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300 font-medium">
              Get started in three easy steps with full platform access upon registration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="neu-card p-7 sm:p-8 rounded-[32px] space-y-3 relative hover:-translate-y-1.5 transition-all duration-300">
              <div className="w-11 h-11 rounded-2xl neu-primary-btn text-white font-black flex items-center justify-center text-sm shadow-md">
                1
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Register & Set Preferences</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                Create a student or owner account in seconds. Specify your college location, budget, room requirements, and living habits.
              </p>
            </div>

            <div className="neu-card p-7 sm:p-8 rounded-[32px] space-y-3 relative hover:-translate-y-1.5 transition-all duration-300">
              <div className="w-11 h-11 rounded-2xl neu-primary-btn text-white font-black flex items-center justify-center text-sm shadow-md">
                2
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Explore Verified Map & Chat</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                Browse verified properties, inspect walking commute times to your campus, and chat directly with landlords and prospective roommates.
              </p>
            </div>

            <div className="neu-card p-7 sm:p-8 rounded-[32px] space-y-3 relative hover:-translate-y-1.5 transition-all duration-300">
              <div className="w-11 h-11 rounded-2xl neu-primary-btn text-white font-black flex items-center justify-center text-sm shadow-md">
                3
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Move In & Manage Co-Living</h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed font-medium">
                Generate digital rent agreements, view daily mess menus, split utility expenses, and submit maintenance tickets all from one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (Neumorphic Accordion) */}
      <section id="faq" className="py-16 sm:py-24 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 space-y-2">
            <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Got Questions?
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300 font-medium">
              Everything you need to know about the StayNest student accommodation and living ecosystem.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="neu-card-subtle rounded-2xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 transition-transform duration-200" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 dark:text-slate-500 dark:text-slate-500 shrink-0 transition-transform duration-200" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 dark:text-slate-300 leading-relaxed border-t border-slate-200 dark:border-slate-800 dark:border-slate-800 animate-fade-in font-medium">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Conversion Banner: Log In & Register (Deep Forest Theme) */}
      <section className="py-16 sm:py-20 relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-xs font-bold border border-blue-400/30 text-blue-200">
            <Sparkles className="w-3.5 h-3.5 text-blue-200" />
            <span>Zero Brokerage • Verified Living Ecosystem • Free For Students</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Ready To Experience Transparent Student Living?
          </h2>

          <p className="text-sm sm:text-base text-blue-100 max-w-xl mx-auto leading-relaxed font-medium">
            Register now to browse verified properties, calculate walking distances to campus, match with compatible roommates, and explore live daily mess menus.
          </p>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              id="cta-register-btn"
              onClick={() => onNavigateToRegister('student')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-lg shadow-blue-600/30 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-white" />
              <span className="text-white font-extrabold">Create Free Account / Register</span>
            </button>

            <button
              id="cta-login-btn"
              onClick={onNavigateToLogin}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-sm sm:text-base rounded-2xl border border-white/25 hover:border-white/40 shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-white" />
              <span className="text-white font-bold">Log In to Portal</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div
                className="flex items-center gap-3 cursor-pointer select-none group w-fit"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                aria-label="StayNest - Scroll to top"
              >
                <StayNestLogo size="md" showWordmark={true} variant="footer" />
              </div>
              <p className="text-slate-400 leading-relaxed font-medium">
                StayNest is a student-first accommodation, roommate matching, and campus living ecosystem dedicated to providing transparent, verified, and commission-free housing.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-extrabold text-sm text-blue-200 uppercase tracking-wider">Quick Navigation</h4>
              <ul className="space-y-1.5 font-medium">
                <li><a href="#about" className="hover:text-white transition">About The Platform</a></li>
                <li><a href="#problems" className="hover:text-white transition">Real-World Problems We Solve</a></li>
                <li><a href="#features" className="hover:text-white transition">Application Modules</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition">How It Works</a></li>
                <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="font-extrabold text-sm text-blue-200 uppercase tracking-wider">Join StayNest</h4>
              <ul className="space-y-1.5 font-medium">
                <li>
                  <button onClick={() => onNavigateToRegister('student')} className="hover:text-white transition text-left cursor-pointer">
                    Register as Student
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigateToRegister('owner')} className="hover:text-white transition text-left cursor-pointer">
                    Register as Property Owner
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigateToRegister('mess_provider')} className="hover:text-white transition text-left cursor-pointer">
                    Register as Mess Provider
                  </button>
                </li>
                <li>
                  <button onClick={onNavigateToLogin} className="hover:text-white transition text-left font-bold text-blue-200 cursor-pointer">
                    Log In to Existing Account
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 font-medium">
            <div>
              StayNest © {new Date().getFullYear()} — Verified Student Accommodation & Living Management Platform.
            </div>
            <div className="flex items-center gap-4">
              <span>Zero Brokerage • GPS Verified • Peer-to-Peer</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
