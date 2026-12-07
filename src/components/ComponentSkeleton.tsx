import React from 'react';

export const PropertyCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col sm:flex-row w-full animate-pulse">
    <div className="w-full sm:w-36 md:w-40 lg:w-44 h-40 sm:h-auto bg-slate-200 dark:bg-slate-800 shrink-0 skeleton-shimmer min-h-[140px]" />
    <div className="p-4 flex-1 space-y-3 min-w-0">
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1.5 flex-1">
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-3/4 skeleton-shimmer" />
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-1/2 skeleton-shimmer" />
        </div>
        <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-16 skeleton-shimmer" />
      </div>
      <div className="flex gap-2 pt-1">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-12 skeleton-shimmer" />
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-14 skeleton-shimmer" />
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-16 skeleton-shimmer" />
      </div>
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-24 skeleton-shimmer" />
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-20 skeleton-shimmer" />
      </div>
    </div>
  </div>
);

export const MessCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 animate-pulse">
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-slate-200 dark:bg-slate-800 skeleton-shimmer shrink-0" />
        <div className="space-y-1.5">
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-32 skeleton-shimmer" />
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-24 skeleton-shimmer" />
        </div>
      </div>
      <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-14 skeleton-shimmer" />
    </div>
    <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-full skeleton-shimmer" />
    <div className="flex gap-2 pt-1">
      <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-16 skeleton-shimmer" />
      <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-20 skeleton-shimmer" />
    </div>
    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
      <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-20 skeleton-shimmer" />
      <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-lg w-28 skeleton-shimmer" />
    </div>
  </div>
);

export const RoommateCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 animate-pulse">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-full bg-slate-200 dark:bg-slate-800 skeleton-shimmer shrink-0" />
        <div className="space-y-1.5">
          <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-28 skeleton-shimmer" />
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-36 skeleton-shimmer" />
        </div>
      </div>
      <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded-full w-14 skeleton-shimmer" />
    </div>
    <div className="space-y-2">
      <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-full skeleton-shimmer" />
      <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-4/5 skeleton-shimmer" />
    </div>
    <div className="flex gap-1.5 flex-wrap">
      <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-16 skeleton-shimmer" />
      <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-20 skeleton-shimmer" />
      <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-md w-14 skeleton-shimmer" />
    </div>
    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
      <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-24 skeleton-shimmer" />
      <div className="h-8 bg-slate-200 dark:bg-slate-800 rounded-lg w-24 skeleton-shimmer" />
    </div>
  </div>
);

export const BookingCardSkeleton: React.FC = () => (
  <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4 animate-pulse">
    <div className="flex items-start justify-between">
      <div className="space-y-1.5 flex-1">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-1/2 skeleton-shimmer" />
        <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-1/3 skeleton-shimmer" />
      </div>
      <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded-full w-20 skeleton-shimmer" />
    </div>
    <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-3/4 skeleton-shimmer" />
    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
      <div className="h-7 bg-slate-200 dark:bg-slate-800 rounded-md w-24 skeleton-shimmer" />
    </div>
  </div>
);
