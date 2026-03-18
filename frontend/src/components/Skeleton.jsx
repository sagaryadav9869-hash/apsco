import React from 'react';

/**
 * Skeleton Component
 * Displays a shimmer loading placeholder for content
 * 
 * Props:
 * - variant: 'text' | 'circle' | 'rect' | 'card' - Loading placeholder variant
 * - width: string or number - Width of skeleton
 * - height: string or number - Height of skeleton - default: varies by variant
 * - count: number - Number of skeleton rows (for text) - default: 1
 * - className: string - Additional CSS classes
 */
export default function Skeleton({
  variant = 'rect',
  width = '100%',
  height,
  count = 1,
  className = '',
}) {
  // Default heights by variant
  const sizes = {
    text: height || '16px',
    circle: height || '40px',
    rect: height || '120px',
    card: height || '200px',
  };

  const classNames = {
    text: 'rounded h-4 w-3/4',
    circle: 'rounded-full',
    rect: 'rounded',
    card: 'rounded-lg',
  };

  const baseClass = 'animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700';

  if (variant === 'card') {
    return (
      <div className={`${baseClass} w-full rounded-lg ${className}`}
        style={{ height: sizes.card }} />
    );
  }

  if (count > 1 && variant === 'text') {
    return (
      <div className="space-y-3">
        {Array(count)
          .fill(0)
          .map((_, i) => (
            <div
              key={i}
              className={`${baseClass} ${classNames[variant]} ${className}`}
              style={{
                width: i === count - 1 ? '70%' : '100%',
                height: sizes[variant],
              }}
            />
          ))}
      </div>
    );
  }

  return (
    <div
      className={`${baseClass} ${classNames[variant]} ${className}`}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: sizes[variant],
      }}
    />
  );
}

/**
 * Skeleton variations for common patterns
 */
export function SkeletonAvatar() {
  return <Skeleton variant="circle" width={40} height={40} />;
}

export function SkeletonCard() {
  return (
    <div className="card p-4 space-y-4">
      <Skeleton variant="rect" height={150} />
      <div className="space-y-2">
        <Skeleton variant="text" />
        <Skeleton variant="text" count={2} />
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5 }) {
  return (
    <div className="space-y-3">
      {/* Table header */}
      <div className="grid grid-cols-5 gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={`col-${i}`} variant="text" />
        ))}
      </div>
      
      {/* Table rows */}
      {[...Array(rows)].map((_, rowIdx) => (
        <div key={`row-${rowIdx}`} className="grid grid-cols-5 gap-4 py-3">
          {[...Array(5)].map((_, colIdx) => (
            <Skeleton key={`cell-${rowIdx}-${colIdx}`} variant="text" />
          ))}
        </div>
      ))}
    </div>
  );
}
