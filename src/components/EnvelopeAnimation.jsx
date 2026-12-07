import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { GoldCross } from './decorations/WatercolorArtwork';

const SPARKLES = [
  { x: -64, y: -42, delay: 0.02, size: 10 },
  { x: 68, y: -38, delay: 0.08, size: 12 },
  { x: -42, y: 44, delay: 0.12, size: 8 },
  { x: 50, y: 38, delay: 0.06, size: 9 },
  { x: 0, y: -66, delay: 0.04, size: 11 },
  { x: -82, y: 4, delay: 0.14, size: 7 },
  { x: 84, y: 6, delay: 0.1, size: 8 },
  { x: 18, y: 58, delay: 0.16, size: 9 },
];

/**
 * Interactive 3D Watercolor Pink Envelope with:
 * - Rose-gold wax seal engraved with a Christian cross
 * - Pink satin ribbon & subtle floral accent
 * - Multi-stage opening choreography:
 *   1. 'unsealing'     -> envelope scales up, wax seal breaks/fades with golden sparkles
 *   2. 'flap-open'     -> triangular flap rotates upward in 3D from top edge
 *   3. 'card-emerging' -> ivory invitation card slides smoothly upward with depth shadow
 *   4. 'revealing'     -> card expands toward full view while envelope fades away
 */
export default function EnvelopeAnimation({
  stage,
  babyName,
  onOpenStart,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [flapBehindCard, setFlapBehindCard] = useState(false);

  const isClosed = stage === 'closed';
  const isUnsealing = stage === 'unsealing';
  const isFlapOpen = stage === 'flap-open';
  const isCardEmerging = stage === 'card-emerging';
  const isRevealing = stage === 'revealing';

  const flapRotated = isFlapOpen || isCardEmerging || isRevealing;

  useEffect(() => {
    if (isClosed || isUnsealing) {
      setFlapBehindCard(false);
      return;
    }
    if (isFlapOpen) {
      const timer = setTimeout(() => setFlapBehindCard(true), 340);
      return () => clearTimeout(timer);
    }
    setFlapBehindCard(true);
  }, [isClosed, isUnsealing, isFlapOpen]);

  const handleKeyDown = (e) => {
    if (isClosed && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onOpenStart();
    }
  };

  return (
    <div className="relative flex items-center justify-center w-full px-4">
      {/* Ambient soft glow behind envelope */}
      <div
        aria-hidden="true"
        className="ambient-glow absolute w-[320px] sm:w-[430px] h-[230px] sm:h-[290px] rounded-full blur-2xl pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(255,250,245,0.92) 0%, rgba(244,221,226,0.62) 52%, transparent 76%)',
        }}
      />

      {/* Interactive Envelope Wrapper — the ENTIRE envelope is clickable */}
      <motion.div
        role="button"
        tabIndex={isClosed ? 0 : -1}
        aria-label="Open christening invitation envelope"
        aria-disabled={!isClosed}
        onClick={() => isClosed && onOpenStart()}
        onKeyDown={handleKeyDown}
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={
          isRevealing
            ? { opacity: 0, y: 36, scale: 0.94 }
            : isCardEmerging
              ? { opacity: 1, y: 42, scale: 1.02 }
              : isUnsealing || isFlapOpen
                ? { opacity: 1, y: 0, scale: 1.035 }
                : { opacity: 1, y: 0, scale: 1 }
        }
        whileHover={isClosed && !prefersReducedMotion ? { scale: 1.025, y: -4 } : undefined}
        whileTap={isClosed && !prefersReducedMotion ? { scale: 0.99 } : undefined}
        transition={{
          duration: isRevealing ? 0.75 : 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`relative w-[min(88vw,390px)] aspect-[4/2.75] perspective-1400 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-4 focus-visible:ring-offset-soft-pink rounded-xl ${
          isClosed ? 'cursor-pointer' : 'cursor-default pointer-events-none'
        }`}
      >
        {/* Envelope Shadow Base */}
        <div
          aria-hidden="true"
          className="absolute -bottom-4 inset-x-6 h-7 rounded-full bg-deep-rose/20 blur-xl pointer-events-none"
        />

        {/* LAYER 1: Envelope Inner Back Wall */}
        <div className="absolute inset-0 z-0 rounded-xl envelope-paper border border-dusty-rose/35 shadow-luxury overflow-hidden">
          {/* Soft blush-ivory interior lining visible when flap opens */}
          <div
            className="absolute inset-x-2 top-2 bottom-2 rounded-lg opacity-85"
            style={{
              background:
                'radial-gradient(circle at 50% 25%, #FFFAF5 0%, #FBEFF1 62%, #F4DDE2 100%)',
              boxShadow: 'inset 0 6px 18px rgba(128, 75, 89, 0.10)',
            }}
          />
          {/* Subtle paper grain */}
          <div className="paper-grain absolute inset-0 opacity-70" />
        </div>

        {/* LAYER 2: Emerging Ivory Invitation Card inside the pocket */}
        <motion.div
          aria-hidden="true"
          initial={{ y: '8%', scale: 0.96, opacity: 0.96 }}
          animate={
            isRevealing
              ? { y: '-88%', scale: 1.18, opacity: 0 }
              : isCardEmerging
                ? { y: '-62%', scale: 1.03, opacity: 1 }
                : flapRotated
                  ? { y: '-4%', scale: 0.97, opacity: 1 }
                  : { y: '8%', scale: 0.96, opacity: 0.96 }
          }
          transition={{
            duration: isRevealing ? 0.75 : isCardEmerging ? 0.95 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-x-3.5 sm:inset-x-4 top-2.5 bottom-3 z-20 rounded-lg ivory-stationery border border-champagne-gold/60 overflow-hidden"
          style={{
            boxShadow: isCardEmerging
              ? '0 22px 45px -10px rgba(128, 75, 89, 0.28), 0 4px 0 0 #EAD9CE, 0 0 0 1px rgba(214, 180, 119, 0.4)'
              : '0 6px 14px rgba(128, 75, 89, 0.14), 0 2px 0 0 #EAD9CE',
          }}
        >
          {/* Card thickness & inner champagne gold double frame */}
          <div className="relative w-full h-full p-2.5 sm:p-3 flex flex-col items-center justify-start">
            <div className="w-full h-full rounded border border-champagne-gold/55 px-3 pt-3 pb-2 flex flex-col items-center text-center bg-ivory/80">
              <GoldCross className="w-4 h-5 mb-1.5 opacity-90" strokeWidth={1.6} />
              <p className="font-serif text-[8px] sm:text-[9px] tracking-[0.22em] uppercase text-deep-rose/75">
                Christening Invitation
              </p>
              <p className="font-script text-[22px] sm:text-[26px] leading-tight text-deep-rose mt-1">
                {babyName}
              </p>
              <div className="mt-2 w-16 h-px bg-gradient-to-r from-transparent via-champagne-gold/70 to-transparent" />
              <p className="mt-2 font-serif italic text-[9px] sm:text-[10px] text-dusty-rose">
                With grateful hearts &amp; God&apos;s blessings
              </p>
            </div>
          </div>
        </motion.div>

        {/* LAYER 3: Front Pocket Flaps (Left, Right, Bottom V-Pocket) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-30 rounded-xl overflow-hidden pointer-events-none"
        >
          <svg
            viewBox="0 0 400 275"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <defs>
              <linearGradient id="pocketLeft" x1="0%" y1="0%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#F5DEE3" />
                <stop offset="100%" stopColor="#EAC6CF" />
              </linearGradient>
              <linearGradient id="pocketRight" x1="100%" y1="0%" x2="0%" y2="50%">
                <stop offset="0%" stopColor="#F4DCE1" />
                <stop offset="100%" stopColor="#E6BEC8" />
              </linearGradient>
              <linearGradient id="pocketBottom" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FBEFF1" />
                <stop offset="48%" stopColor="#F4DDE2" />
                <stop offset="100%" stopColor="#E7C1CB" />
              </linearGradient>
              <filter id="foldShadow" x="-10%" y="-10%" width="120%" height="120%">
                <feDropShadow dx="0" dy="-2" stdDeviation="3.5" floodColor="#804B59" floodOpacity="0.14" />
              </filter>
            </defs>

            {/* Left side fold */}
            <polygon points="0,0 205,146 0,275" fill="url(#pocketLeft)" />
            {/* Right side fold */}
            <polygon points="400,0 195,146 400,275" fill="url(#pocketRight)" />
            {/* Bottom center pocket triangle */}
            <polygon
              points="0,275 182,130 200,118 218,130 400,275"
              fill="url(#pocketBottom)"
              filter="url(#foldShadow)"
            />
            {/* Delicate champagne gold edge piping on pocket seam */}
            <polyline
              points="0,275 182,130 200,118 218,130 400,275"
              fill="none"
              stroke="#D6B477"
              strokeOpacity="0.48"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        {/* LAYER 4: Pink Satin Ribbon wrapping across the envelope */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[53%] -translate-y-1/2 z-[35] pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0.96, scaleX: 1 }}
            animate={
              isUnsealing || flapRotated
                ? { opacity: 0, scaleX: 1.06 }
                : { opacity: 0.96, scaleX: 1 }
            }
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative"
          >
            {/* Satin ribbon band */}
            <div
              className="h-3.5 sm:h-4 w-full relative overflow-hidden"
              style={{
                background:
                  'linear-gradient(180deg, #E8B5C1 0%, #F7DCE2 28%, #D997A6 60%, #F3D1D9 82%, #C47F8F 100%)',
                boxShadow:
                  '0 3px 8px rgba(128, 75, 89, 0.2), inset 0 1px 0 rgba(255, 250, 245, 0.65)',
              }}
            >
              {/* Subtle satin shimmer */}
              <div
                className="absolute inset-0 opacity-45"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255,250,245,0.65) 50%, transparent 100%)',
                }}
              />
            </div>

            {/* Ribbon tails peeking gracefully below the seal */}
            <svg
              viewBox="0 0 120 44"
              className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-24 sm:w-28 h-auto drop-shadow-sm"
              fill="none"
            >
              <path
                d="M52 4 L22 36 L34 38 L56 12 Z"
                fill="#DDA1AF"
                opacity="0.92"
              />
              <path
                d="M68 4 L98 36 L86 38 L64 12 Z"
                fill="#D492A1"
                opacity="0.92"
              />
            </svg>
          </motion.div>
        </div>

        {/* LAYER 5: Triangular Top Flap with True CSS 3D Rotation */}
        <motion.div
          aria-hidden="true"
          initial={{ rotateX: 0 }}
          animate={{ rotateX: flapRotated ? 176 : 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.2 : 0.85,
            ease: [0.32, 0.08, 0.24, 1],
          }}
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            zIndex: flapBehindCard ? 10 : 40,
          }}
          className="absolute top-0 inset-x-0 h-[57%] pointer-events-none"
        >
          {/* Outer Pink Watercolor Flap Face */}
          <div
            className="absolute inset-0 backface-hidden"
            style={{
              filter: 'drop-shadow(0 8px 14px rgba(128, 75, 89, 0.16))',
            }}
          >
            <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id="topFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#F9EAEE" />
                  <stop offset="55%" stopColor="#F4DDE2" />
                  <stop offset="100%" stopColor="#E4BAC4" />
                </linearGradient>
              </defs>
              <path
                d="M0,10 Q0,0 10,0 L390,0 Q400,0 400,10 L214,148 Q200,158 186,148 Z"
                fill="url(#topFlapGrad)"
              />
              {/* Champagne gold filigree trim along flap V-edge */}
              <path
                d="M4,8 L188,145 Q200,154 212,145 L396,8"
                fill="none"
                stroke="#D6B477"
                strokeOpacity="0.6"
                strokeWidth="1.3"
              />
            </svg>
          </div>

          {/* Inner Ivory-Blush Lining Face (visible after flap rotates > 90deg) */}
          <div
            className="absolute inset-0 backface-hidden"
            style={{ transform: 'rotateX(180deg)' }}
          >
            <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="w-full h-full">
              <defs>
                <linearGradient id="innerFlapGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#FFFAF5" />
                  <stop offset="100%" stopColor="#FBEFF1" />
                </linearGradient>
              </defs>
              <path
                d="M0,10 Q0,0 10,0 L390,0 Q400,0 400,10 L214,148 Q200,158 186,148 Z"
                fill="url(#innerFlapGrad)"
                stroke="#D6B477"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
            </svg>
          </div>
        </motion.div>

        {/* LAYER 6: Subtle Floral Sprig + Rose-Gold Wax Seal with Engraved Cross */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
        >
          <motion.div
            initial={{ scale: 1, opacity: 1 }}
            animate={
              isUnsealing
                ? { scale: [1, 1.12, 0.85], opacity: [1, 0.9, 0], rotate: [0, -4, 6] }
                : flapRotated
                  ? { scale: 0.7, opacity: 0 }
                  : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.55, ease: 'easeInOut' }}
            className="relative"
          >
          {/* Delicate rosebud sprig tucked behind wax seal */}
          <svg
            viewBox="0 0 110 74"
            className="absolute -left-7 -top-3 w-28 h-20 opacity-90 pointer-events-none"
            fill="none"
          >
            <ellipse cx="22" cy="24" rx="10" ry="4.5" transform="rotate(-32 22 24)" fill="#A8B59B" />
            <ellipse cx="18" cy="40" rx="9" ry="4" transform="rotate(-8 18 40)" fill="#B8C3AC" />
            <ellipse cx="88" cy="44" rx="9.5" ry="4.2" transform="rotate(25 88 44)" fill="#A8B59B" />
            <circle cx="28" cy="30" r="7.5" fill="#E3A5B2" />
            <circle cx="28" cy="30" r="3.2" fill="#9E5E6E" opacity="0.7" />
            <circle cx="84" cy="34" r="6" fill="#ECC0CA" />
            <circle cx="84" cy="34" r="2.5" fill="#C98291" opacity="0.7" />
          </svg>

          {/* Rose-Gold Wax Seal */}
          <div className="relative w-16 h-16 sm:w-[70px] sm:h-[70px] flex items-center justify-center">
            <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-[0_6px_12px_rgba(128,75,89,0.34)]">
              <defs>
                <radialGradient id="waxRoseGold" cx="35%" cy="32%" r="68%">
                  <stop offset="0%" stopColor="#F1D4DA" />
                  <stop offset="32%" stopColor="#DAA0AC" />
                  <stop offset="70%" stopColor="#C47D8E" />
                  <stop offset="100%" stopColor="#945564" />
                </radialGradient>
                <linearGradient id="sealGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5E5C2" />
                  <stop offset="50%" stopColor="#D6B477" />
                  <stop offset="100%" stopColor="#A9823E" />
                </linearGradient>
              </defs>

              {/* Organic melted wax silhouette */}
              <path
                d="M40 4 C49 3, 57 7, 64 13 C71 19, 76 28, 76 39 C77 49, 72 58, 65 65 C58 72, 48 77, 38 76 C28 76, 19 72, 13 64 C6 57, 3 47, 4 37 C5 27, 9 18, 17 12 C24 6, 32 5, 40 4 Z"
                fill="url(#waxRoseGold)"
              />
              {/* Debossed inner circular ring */}
              <circle
                cx="40"
                cy="40"
                r="25"
                fill="none"
                stroke="url(#sealGoldRim)"
                strokeWidth="1.6"
                opacity="0.88"
              />
              <circle
                cx="40"
                cy="40"
                r="21.5"
                fill="none"
                stroke="#804B59"
                strokeOpacity="0.28"
                strokeWidth="1"
              />
              {/* Engraved Christian Cross */}
              <path
                d="M40 24 V56 M29 35 H51"
                stroke="url(#sealGoldRim)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <path
                d="M37.5 24.5 H42.5 M37.5 55.5 H42.5 M29.5 32.5 V37.5 M50.5 32.5 V37.5"
                stroke="url(#sealGoldRim)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>
          </motion.div>
        </div>

        {/* Golden Sparkle Burst during Unsealing & Card Reveal */}
        <AnimatePresence>
          {(isUnsealing || isCardEmerging) && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
            >
              {SPARKLES.map((s, i) => (
                <motion.svg
                  key={i}
                  viewBox="0 0 24 24"
                  initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                  animate={{
                    x: s.x,
                    y: s.y,
                    scale: [0, 1.25, 0],
                    opacity: [0, 0.95, 0],
                    rotate: [0, 45, 90],
                  }}
                  transition={{
                    duration: 0.95,
                    delay: s.delay,
                    ease: 'easeOut',
                  }}
                  style={{ width: s.size, height: s.size }}
                  className="absolute"
                >
                  <path
                    d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z"
                    fill="#D6B477"
                  />
                </motion.svg>
              ))}
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
