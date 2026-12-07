import React, { useState } from 'react';
import { getInitialsAvatar } from '../utils/avatarUtils';

export interface UserAvatarProps {
  src?: string | null;
  name?: string;
  role?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
  isOnline?: boolean;
  showBadge?: boolean;
}

const SIZE_CLASSES = {
  xs: 'w-5 h-5 text-[9px]',
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
  '2xl': 'w-24 h-24 text-2xl',
};

const BADGE_SIZES = {
  xs: 'w-1.5 h-1.5 right-0 bottom-0',
  sm: 'w-2 h-2 right-0 bottom-0',
  md: 'w-2.5 h-2.5 right-0.5 bottom-0.5',
  lg: 'w-3 h-3 right-0.5 bottom-0.5',
  xl: 'w-3.5 h-3.5 right-1 bottom-1',
  '2xl': 'w-5 h-5 right-1.5 bottom-1.5',
};

export const UserAvatar: React.FC<UserAvatarProps> = ({
  src,
  name = 'User',
  role,
  size = 'md',
  className = '',
  isOnline,
  showBadge = false,
}) => {
  const [imgError, setImgError] = useState(false);

  // If provided src is valid and hasn't errored, use it. Otherwise fallback to SVG initials.
  const effectiveSrc = !imgError && src ? src : getInitialsAvatar(name, role);

  return (
    <div className={`relative inline-block shrink-0 ${className}`}>
      <img
        src={effectiveSrc}
        alt={name}
        onError={() => setImgError(true)}
        className={`${SIZE_CLASSES[size]} rounded-full object-cover border border-slate-200 dark:border-slate-700 shadow-xs bg-slate-100 dark:bg-slate-800 transition-transform`}
      />

      {/* Online indicator */}
      {isOnline && (
        <span
          className={`absolute ${BADGE_SIZES[size]} rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-900`}
          title="Online"
        />
      )}

      {/* Role indicator badge when requested */}
      {showBadge && role && !isOnline && (
        <span
          className={`absolute ${BADGE_SIZES[size]} rounded-full ${
            role === 'owner'
              ? 'bg-emerald-600'
              : role === 'mess_provider'
              ? 'bg-amber-600'
              : role === 'admin'
              ? 'bg-rose-600'
              : 'bg-blue-600'
          } ring-2 ring-white dark:ring-slate-900`}
          title={`Role: ${role}`}
        />
      )}
    </div>
  );
};
