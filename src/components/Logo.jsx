import React from 'react';

/**
 * Distinctive architectural SVG monogram and wordmark for InsightFlow AI.
 * Adapts cleanly between light ivory and dark forest green surfaces.
 */
export default function Logo({ variant = 'light', className = 'h-9 w-9', showWordmark = true }) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="10"
          fill={isDarkSurface ? '#D4F478' : '#12372A'}
        />
        <path
          d="M11 26.5V21.5M17.5 26.5V16.5M24 26.5V19.5M30.5 26.5V12.5"
          stroke={isDarkSurface ? '#12372A' : '#E6EDE5'}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M10.5 18.5L17.5 13L24 16L30.5 10.5"
          stroke={isDarkSurface ? '#0C261D' : '#D4F478'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="30.5"
          cy="10.5"
          r="2.2"
          fill={isDarkSurface ? '#12372A' : '#D4F478'}
        />
      </svg>

      {showWordmark && (
        <span
          className={`font-display text-lg font-semibold tracking-tight ${
            isDarkSurface ? 'text-[#F8F7F2]' : 'text-[#12372A]'
          }`}
        >
          InsightFlow{' '}
          <span
            className={`font-mono text-xs font-semibold px-1.5 py-0.5 rounded-md align-middle ${
              isDarkSurface
                ? 'bg-[#D4F478]/20 text-[#D4F478]'
                : 'bg-[#E6EDE5] text-[#12372A]'
            }`}
          >
            AI
          </span>
        </span>
      )}
    </span>
  );
}
