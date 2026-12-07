import React, { useId } from 'react';

/**
 * Handcrafted watercolor pink rose floral corner spray.
 * Uses SVG turbulence + displacement filters and layered translucent radial blooms
 * to render organic wet-on-wet watercolor roses, rosebuds, sage eucalyptus, and gold leaves.
 */
export function WatercolorRoseCorner({
  position = 'top-left',
  className = '',
  opacity = 0.94,
}) {
  const uid = useId().replace(/:/g, '');
  const filterId = `wc-${uid}`;

  const transforms = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-right': 'scale(-1, -1)',
    'bottom-left': 'scale(1, -1)',
  };

  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity }}
    >
      <defs>
        <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.032"
            numOctaves="3"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="7"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <radialGradient id={`wash-${uid}`} cx="28%" cy="28%" r="68%">
          <stop offset="0%" stopColor="#F4DDE2" stopOpacity="0.82" />
          <stop offset="55%" stopColor="#E4AEBB" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FBEFF1" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={`roseOuter-${uid}`} cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#FFF7F8" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#EAC1CA" stopOpacity="0.88" />
          <stop offset="82%" stopColor="#C98291" stopOpacity="0.84" />
          <stop offset="100%" stopColor="#A96474" stopOpacity="0.72" />
        </radialGradient>

        <radialGradient id={`roseMid-${uid}`} cx="45%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#FBEFF1" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#D695A3" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#9A5C6B" stopOpacity="0.85" />
        </radialGradient>

        <radialGradient id={`roseCore-${uid}`} cx="48%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#C98291" />
          <stop offset="65%" stopColor="#9E5E6E" />
          <stop offset="100%" stopColor="#804B59" />
        </radialGradient>

        <linearGradient id={`leaf-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C5CEBA" stopOpacity="0.88" />
          <stop offset="60%" stopColor="#9AA98E" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#7C8C71" stopOpacity="0.76" />
        </linearGradient>

        <linearGradient id={`goldLeaf-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EFE0BD" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#D6B477" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#B6904D" stopOpacity="0.8" />
        </linearGradient>
      </defs>

      <g transform={transforms[position]} style={{ transformOrigin: '180px 180px' }}>
        {/* Soft background watercolor pigment bloom */}
        <circle cx="95" cy="95" r="125" fill={`url(#wash-${uid})`} filter={`url(#${filterId})`} />

        {/* Delicate eucalyptus & sage stems */}
        <g filter={`url(#${filterId})`}>
          <path
            d="M28 18 C75 68, 128 124, 212 184"
            stroke="#8FA083"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            d="M16 48 C52 108, 72 175, 86 266"
            stroke="#8FA083"
            strokeWidth="1.9"
            strokeLinecap="round"
            opacity="0.68"
          />
          <path
            d="M52 12 C125 22, 198 42, 268 78"
            stroke="#9AA98E"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.66"
          />

          {/* Sage eucalyptus leaves */}
          <ellipse cx="176" cy="48" rx="26" ry="12" transform="rotate(-18 176 48)" fill={`url(#leaf-${uid})`} />
          <ellipse cx="226" cy="64" rx="22" ry="10" transform="rotate(14 226 64)" fill={`url(#leaf-${uid})`} opacity="0.85" />
          <ellipse cx="268" cy="82" rx="16" ry="7.5" transform="rotate(24 268 82)" fill={`url(#leaf-${uid})`} opacity="0.72" />

          <ellipse cx="148" cy="138" rx="28" ry="13" transform="rotate(34 148 138)" fill={`url(#leaf-${uid})`} />
          <ellipse cx="195" cy="172" rx="22" ry="9.5" transform="rotate(22 195 172)" fill={`url(#leaf-${uid})`} opacity="0.82" />

          <ellipse cx="48" cy="166" rx="26" ry="12" transform="rotate(-62 48 166)" fill={`url(#leaf-${uid})`} />
          <ellipse cx="74" cy="218" rx="22" ry="10" transform="rotate(-76 74 218)" fill={`url(#leaf-${uid})`} opacity="0.84" />
          <ellipse cx="86" cy="264" rx="15" ry="7" transform="rotate(-84 86 264)" fill={`url(#leaf-${uid})`} opacity="0.68" />
        </g>

        {/* Champagne gold botanical sprigs */}
        <g opacity="0.88">
          <path
            d="M112 22 C164 46, 206 78, 242 122"
            stroke="#D6B477"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
          <ellipse cx="158" cy="44" rx="11" ry="4.5" transform="rotate(-24 158 44)" fill={`url(#goldLeaf-${uid})`} />
          <ellipse cx="196" cy="74" rx="10" ry="4.2" transform="rotate(16 196 74)" fill={`url(#goldLeaf-${uid})`} />
          <ellipse cx="228" cy="108" rx="8.5" ry="3.6" transform="rotate(42 228 108)" fill={`url(#goldLeaf-${uid})`} />

          <path
            d="M20 112 C40 162, 62 204, 108 244"
            stroke="#D6B477"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <ellipse cx="38" cy="154" rx="10" ry="4.2" transform="rotate(-66 38 154)" fill={`url(#goldLeaf-${uid})`} />
          <ellipse cx="64" cy="198" rx="9" ry="3.8" transform="rotate(-48 64 198)" fill={`url(#goldLeaf-${uid})`} />
        </g>

        {/* Main Hero Watercolor Pink Rose (Upper Corner) */}
        <g transform="translate(76, 74)" filter={`url(#${filterId})`}>
          {/* Outer ruffled watercolor petals */}
          <path d="M-46 -12 C-58 -42, -22 -64, 6 -48 C34 -64, 62 -36, 48 -6 C64 24, 38 56, 6 48 C-26 60, -58 30, -46 -12 Z" fill={`url(#roseOuter-${uid})`} />
          <ellipse cx="-24" cy="-22" rx="28" ry="22" transform="rotate(-28 -24 -22)" fill="#F7E3E7" opacity="0.72" />
          <ellipse cx="26" cy="-16" rx="26" ry="20" transform="rotate(24 26 -16)" fill="#DF9FAD" opacity="0.74" />
          <ellipse cx="16" cy="24" rx="28" ry="21" transform="rotate(-18 16 24)" fill="#D38E9D" opacity="0.78" />
          <ellipse cx="-20" cy="22" rx="25" ry="19" transform="rotate(22 -20 22)" fill="#F3D6DD" opacity="0.76" />

          {/* Mid-layer folded petals */}
          <circle cx="0" cy="0" r="28" fill={`url(#roseMid-${uid})`} />
          <path d="M-22 -6 C-24 -24, 6 -28, 20 -14 C28 0, 18 22, -4 22 C-20 22, -26 6, -22 -6 Z" fill="#DA9AA8" opacity="0.78" />
          <path d="M-14 -12 C-4 -20, 14 -16, 16 -2 C18 12, 2 18, -10 12" stroke="#FFF8F9" strokeWidth="2.2" strokeLinecap="round" opacity="0.58" />

          {/* Deep rose inner swirl */}
          <circle cx="0" cy="0" r="13" fill={`url(#roseCore-${uid})`} />
          <path d="M-7 -2 C-7 -9, 5 -10, 8 -3 C10 4, 2 9, -4 6 C-8 4, -8 -2, -3 -4 C1 -5, 4 -1, 2 2" stroke="#F8E2E7" strokeWidth="1.6" strokeLinecap="round" opacity="0.72" />
        </g>

        {/* Secondary Rose (Right side) */}
        <g transform="translate(154, 48) scale(0.68)" filter={`url(#${filterId})`}>
          <circle cx="0" cy="0" r="34" fill={`url(#roseOuter-${uid})`} />
          <ellipse cx="-12" cy="-10" rx="20" ry="16" fill="#FBEFF1" opacity="0.68" />
          <ellipse cx="14" cy="10" rx="18" ry="14" fill="#C98291" opacity="0.74" />
          <circle cx="0" cy="0" r="17" fill={`url(#roseMid-${uid})`} />
          <circle cx="0" cy="0" r="8" fill={`url(#roseCore-${uid})`} />
          <path d="M-4 -1 C-3 -6, 4 -6, 5 -1 C5 3, -1 5, -4 2" stroke="#FCECEF" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Secondary Rose (Lower Left side) */}
        <g transform="translate(46, 152) scale(0.62)" filter={`url(#${filterId})`}>
          <circle cx="0" cy="0" r="34" fill={`url(#roseOuter-${uid})`} />
          <ellipse cx="-10" cy="-12" rx="19" ry="15" fill="#FBEFF1" opacity="0.7" />
          <ellipse cx="12" cy="10" rx="18" ry="15" fill="#C98291" opacity="0.74" />
          <circle cx="0" cy="0" r="16" fill={`url(#roseMid-${uid})`} />
          <circle cx="0" cy="0" r="8" fill={`url(#roseCore-${uid})`} />
          <path d="M-4 -1 C-3 -5, 4 -5, 5 -1 C5 3, -1 5, -3 2" stroke="#FCECEF" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Delicate Rosebuds */}
        <g transform="translate(198, 96) rotate(36)" filter={`url(#${filterId})`}>
          <ellipse cx="0" cy="0" rx="11" ry="15" fill={`url(#roseMid-${uid})`} />
          <path d="M-7 8 C-3 15, 3 15, 7 8 C4 11, -4 11, -7 8 Z" fill="#8FA083" />
        </g>
        <g transform="translate(96, 200) rotate(-42)" filter={`url(#${filterId})`}>
          <ellipse cx="0" cy="0" rx="10" ry="14" fill={`url(#roseMid-${uid})`} />
          <path d="M-6 8 C-2 14, 2 14, 6 8 C3 10, -3 10, -6 8 Z" fill="#8FA083" />
        </g>

        {/* Tiny champagne gold & blush splatter accents */}
        <circle cx="132" cy="102" r="2.2" fill="#D6B477" opacity="0.65" />
        <circle cx="212" cy="48" r="1.8" fill="#D6B477" opacity="0.55" />
        <circle cx="62" cy="226" r="2" fill="#C98291" opacity="0.45" />
        <circle cx="228" cy="144" r="2.4" fill="#F4DDE2" opacity="0.8" />
      </g>
    </svg>
  );
}

/**
 * Refined champagne gold Christian cross illustration.
 */
export function GoldCross({ className = 'w-8 h-10', strokeWidth = 1.8 }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 48 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`crossGrad-${uid}`} x1="8" y1="4" x2="40" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFE0BD" />
          <stop offset="45%" stopColor="#D6B477" />
          <stop offset="100%" stopColor="#AE8644" />
        </linearGradient>
      </defs>
      {/* Subtle outer halo rays */}
      <path
        d="M24 2v6M24 56v6M6 23h6M36 23h6M13 12l4 4M35 12l-4 4M13 34l4-4M35 34l-4-4"
        stroke="#D6B477"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.48"
      />
      {/* Main cross arms */}
      <path
        d="M24 8V56M12 23H36"
        stroke={`url(#crossGrad-${uid})`}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Delicate flared serif ends */}
      <path
        d="M21.5 8.5H26.5M21.5 55.5H26.5M12.5 20.5V25.5M35.5 20.5V25.5"
        stroke={`url(#crossGrad-${uid})`}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Center diamond accent */}
      <path
        d="M24 19.5L27.5 23L24 26.5L20.5 23L24 19.5Z"
        fill="#FFFAF5"
        stroke={`url(#crossGrad-${uid})`}
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * Luxury gold hairline divider with floral or cross centerpiece.
 */
export function GoldDivider({ variant = 'rose', className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 w-full max-w-[240px] mx-auto ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-champagne-gold/70 to-champagne-gold" />
      {variant === 'cross' ? (
        <GoldCross className="w-5 h-6 shrink-0" strokeWidth={1.6} />
      ) : (
        <svg viewBox="0 0 28 20" fill="none" className="w-6 h-4 shrink-0">
          <ellipse cx="6" cy="10" rx="4.5" ry="2.2" transform="rotate(-14 6 10)" fill="#B8C2AA" opacity="0.8" />
          <ellipse cx="22" cy="10" rx="4.5" ry="2.2" transform="rotate(14 22 10)" fill="#B8C2AA" opacity="0.8" />
          <circle cx="14" cy="10" r="4.8" fill="#D695A3" />
          <circle cx="14" cy="10" r="2.2" fill="#804B59" opacity="0.65" />
        </svg>
      )}
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-champagne-gold/70 to-champagne-gold" />
    </div>
  );
}

/**
 * Soft floating watercolor rose petals in the background.
 */
const PETALS = [
  { left: '8%', size: 16, delay: '0s', duration: '15s', color: '#E8BAC5', rotate: 18 },
  { left: '24%', size: 12, delay: '-4s', duration: '19s', color: '#F4DDE2', rotate: -25 },
  { left: '46%', size: 14, delay: '-9s', duration: '17s', color: '#DDA2B0', rotate: 40 },
  { left: '68%', size: 11, delay: '-2s', duration: '20s', color: '#F0CFD6', rotate: -15 },
  { left: '84%', size: 15, delay: '-7s', duration: '16s', color: '#E6B2BE', rotate: 28 },
  { left: '92%', size: 12, delay: '-12s', duration: '18s', color: '#F4DDE2', rotate: -38 },
];

export function FloatingPetals({ className = '' }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 overflow-hidden z-0 ${className}`}
      aria-hidden="true"
    >
      {PETALS.map((p, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          className="petal-float absolute -top-10"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            '--petal-delay': p.delay,
            '--petal-duration': p.duration,
          }}
        >
          <path
            d="M12 2 C17 5, 21 11, 18 17 C15 22, 8 22, 5 17 C2 11, 7 5, 12 2 Z"
            fill={p.color}
            opacity="0.62"
            transform={`rotate(${p.rotate} 12 12)`}
          />
        </svg>
      ))}
    </div>
  );
}

/**
 * Delicate gold filigree corner ornament for cards & stationery borders.
 */
export function GoldCornerFiligree({ position = 'top-left', className = '' }) {
  const flip = {
    'top-left': '',
    'top-right': 'scale(-1, 1)',
    'bottom-right': 'scale(-1, -1)',
    'bottom-left': 'scale(1, -1)',
  };

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none w-8 h-8 ${className}`}
    >
      <g transform={flip[position]} style={{ transformOrigin: '24px 24px' }}>
        <path
          d="M4 32 V10 C4 6.686 6.686 4 10 4 H32"
          stroke="#D6B477"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.85"
        />
        <path
          d="M9 22 V11 C9 9.895 9.895 9 11 9 H22"
          stroke="#D6B477"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.65"
        />
        <circle cx="6.5" cy="6.5" r="1.5" fill="#D6B477" opacity="0.85" />
      </g>
    </svg>
  );
}
