import React, { useId } from 'react';

/**
 * FinCore Banking & Transaction Management System Brand Emblem.
 * Inline SVG ensures crisp vector rendering at any scale and works across
 * all deployment subpaths without broken image links.
 */
const BrandLogo = ({ size = 36, className = '', showBadgeRing = true }) => {
  const uid = useId().replace(/:/g, '');
  const shieldBgId = `fc-shield-${uid}`;
  const pillarGradId = `fc-pillar-${uid}`;
  const flowGradId = `fc-flow-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      className={className}
      role="img"
      aria-label="FinCore Banking and Transaction Management System Logo"
    >
      <defs>
        <linearGradient id={shieldBgId} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B192E" />
          <stop offset="55%" stopColor="#10213A" />
          <stop offset="100%" stopColor="#1B3A6B" />
        </linearGradient>
        <linearGradient id={pillarGradId} x1="16" y1="14" x2="46" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id={flowGradId} x1="22" y1="20" x2="50" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#14B8A6" />
        </linearGradient>
      </defs>

      {/* Vault / Security Shield Frame */}
      <path
        d="M32 3L55 11.5V30.5C55 44.8 45.1 56.2 32 61C18.9 56.2 9 44.8 9 30.5V11.5L32 3Z"
        fill={`url(#${shieldBgId})`}
      />
      {showBadgeRing && (
        <path
          d="M32 4.6L53.4 12.5V30.5C53.4 43.9 44.2 54.6 32 59.3C19.8 54.6 10.6 43.9 10.6 30.5V12.5L32 4.6Z"
          stroke="rgba(148, 163, 184, 0.28)"
          strokeWidth="1.5"
        />
      )}

      {/* Bank Roofline / Pediment Accent */}
      <path
        d="M19 19.5L32 13L45 19.5"
        stroke={`url(#${flowGradId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Geometric Banking Core Pillar ('F' Spine + Top Rail) */}
      <path
        d="M21.5 23.5H42.5C43.6 23.5 44.5 24.4 44.5 25.5V27.2C44.5 28.3 43.6 29.2 42.5 29.2H27.8V47.5C27.8 48.6 26.9 49.5 25.8 49.5H23.5C22.4 49.5 21.5 48.6 21.5 47.5V23.5Z"
        fill={`url(#${pillarGradId})`}
      />

      {/* Transaction Flow Rail (Lower F Bar + Arrow Chevron) */}
      <path
        d="M27.8 34.5H39.8L37.4 32.1C36.8 31.5 36.8 30.6 37.4 30C38 29.4 38.9 29.4 39.5 30L44.6 35.1C45.3 35.8 45.3 36.9 44.6 37.6L39.5 42.7C38.9 43.3 38 43.3 37.4 42.7C36.8 42.1 36.8 41.2 37.4 40.6L39.8 38.2H27.8V34.5Z"
        fill={`url(#${flowGradId})`}
      />

      {/* Verified Ledger Endpoint Nodes */}
      <circle cx="44.5" cy="26.3" r="3" fill="#14B8A6" stroke="#0B192E" strokeWidth="1.4" />
      <circle cx="24.6" cy="48.2" r="2.6" fill="#38BDF8" stroke="#0B192E" strokeWidth="1.2" />
    </svg>
  );
};

export default BrandLogo;
