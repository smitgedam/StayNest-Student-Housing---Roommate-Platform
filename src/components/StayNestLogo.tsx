import React, { useState } from 'react';

interface StayNestLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  className?: string;
  wordmarkClassName?: string;
  variant?: 'default' | 'navbar' | 'footer' | 'dark';
}

const CANDIDATE_EXTENSIONS = ['/logo.svg', '/logo.png', '/logo.jpg', '/logo.webp'];

export const StayNestLogo: React.FC<StayNestLogoProps> = ({
  size = 'md',
  showWordmark = false,
  className = '',
  wordmarkClassName = '',
  variant = 'default',
}) => {
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);

  const sizeMap = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
    xl: 'w-14 h-14',
  };

  const boxSize = sizeMap[size] || sizeMap.md;

  const handleImageError = () => {
    if (candidateIndex < CANDIDATE_EXTENSIONS.length - 1) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setImageFailed(true);
    }
  };

  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none transition-opacity duration-150 hover:opacity-95 ${className}`}
    >
      {/* Brand Icon / Emblem */}
      {!imageFailed ? (
        <img
          src={CANDIDATE_EXTENSIONS[candidateIndex]}
          alt="StayNest Logo"
          onError={handleImageError}
          className={`${boxSize} object-contain rounded-xl shrink-0 transition-transform duration-200 hover:scale-105 drop-shadow-sm`}
        />
      ) : (
        /* Standalone High-Precision Vector Emblem */
        <div
          className={`${boxSize} relative rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-1.5 shadow-sm shadow-blue-900/30 flex items-center justify-center shrink-0 transition-transform duration-200 hover:scale-105 border border-white/20`}
        >
          {/* Subtle glossy glass overlay */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/15 via-transparent to-white/25 pointer-events-none" />

          <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-xs"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sn-roof-grad" x1="6" y1="8" x2="34" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFFFFF" />
                <stop offset="1" stopColor="#E0E7FF" />
              </linearGradient>
              <linearGradient id="sn-nest-grad" x1="8" y1="20" x2="32" y2="34" gradientUnits="userSpaceOnUse">
                <stop stopColor="#93C5FD" />
                <stop offset="1" stopColor="#E0E7FF" />
              </linearGradient>
              <linearGradient id="sn-hearth-grad" x1="17" y1="18" x2="23" y2="24" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE047" />
                <stop offset="1" stopColor="#F97316" />
              </linearGradient>
            </defs>

            {/* Roof Peak / Gabled Shelter Line */}
            <path
              d="M8 18.5L20 8.5L32 18.5"
              stroke="url(#sn-roof-grad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Stylized Nest Arc / Cradle Structure */}
            <path
              d="M10 21C10 26.8 14.5 31.5 20 31.5C25.5 31.5 30 26.8 30 21"
              stroke="url(#sn-nest-grad)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Cozy interwoven nest foundation bar */}
            <path
              d="M14 27C17 29 23 29 26 27"
              stroke="#BFDBFE"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Warm Hearth / Community Core */}
            <circle cx="20" cy="19" r="3.2" fill="url(#sn-hearth-grad)" />
            <circle cx="20" cy="19" r="1.2" fill="#FFFFFF" />
          </svg>
        </div>
      )}

      {/* Brand Wordmark with Adaptive High-Contrast Typography */}
      {showWordmark && (() => {
        const isDarkVariant = variant === 'footer' || variant === 'dark';
        const primaryTextColor = isDarkVariant ? 'text-white' : 'text-slate-900 dark:text-white';
        const accentTextColor = isDarkVariant ? 'text-blue-400' : 'text-blue-600 dark:text-blue-400';
        const subtitleTextColor = isDarkVariant ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400';

        return (
          <div className={`flex flex-col leading-none text-left ${wordmarkClassName}`}>
            <div className={`flex items-center text-lg sm:text-xl font-black tracking-tight ${primaryTextColor}`}>
              <span>Stay</span>
              <span className={accentTextColor}>Nest</span>
            </div>
            <span className={`text-[9px] font-bold ${subtitleTextColor} tracking-wider uppercase mt-0.5 leading-none`}>
              Student Housing
            </span>
          </div>
        );
      })()}
    </div>
  );
};

/**
 * BrandPodEmblem:
 * Emblem pod used on LoginPage and RegisterPage.
 */
export const BrandPodEmblem: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [candidateIndex, setCandidateIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);

  const handleImageError = () => {
    if (candidateIndex < CANDIDATE_EXTENSIONS.length - 1) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setImageFailed(true);
    }
  };

  return (
    <div
      className={`glass-emblem-pod w-20 h-20 sm:w-22 sm:h-22 rounded-3xl mx-auto flex items-center justify-center mb-5 relative group transition-transform duration-300 hover:scale-105 p-3.5 ${className}`}
    >
      {!imageFailed ? (
        <img
          src={CANDIDATE_EXTENSIONS[candidateIndex]}
          alt="StayNest Logo"
          onError={handleImageError}
          className="w-full h-full object-contain rounded-2xl drop-shadow-md"
        />
      ) : (
        <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 p-2 shadow-lg shadow-blue-900/30 flex items-center justify-center border border-white/20">
          <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-sm"
          >
            <path
              d="M8 18.5L20 8.5L32 18.5"
              stroke="#FFFFFF"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10 21C10 26.8 14.5 31.5 20 31.5C25.5 31.5 30 26.8 30 21"
              stroke="#93C5FD"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="20" cy="19" r="3.2" fill="#F59E0B" />
            <circle cx="20" cy="19" r="1.2" fill="#FFFFFF" />
          </svg>
        </div>
      )}
    </div>
  );
};
