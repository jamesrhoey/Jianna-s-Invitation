import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GoldCross, GoldDivider } from './decorations/WatercolorArtwork';

/**
 * Sections 1 & 2:
 * - Gold cross & soft pink decorative ribbon header
 * - Introduction wording
 * - Baby's full name in Great Vibes
 * - Baby photo in an elegant oval cameo frame
 * - Christening invitation message
 */
export default function BabyProfile({
  introLead,
  introHeading,
  babyFullName,
  babyPhoto,
  babyPhotoAlt,
  babyPhotoPosition = 'center',
  invitationMessage,
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <section aria-label="Introduction" className="relative text-center pt-2 pb-6">
      {/* Small Gold Cross near the top */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="flex flex-col items-center"
      >
        <GoldCross className="w-8 h-10 mb-3" strokeWidth={1.7} />

        {/* Soft Pink Decorative Ribbon Banner */}
        <div className="relative inline-flex items-center justify-center mb-6">
          <svg
            viewBox="0 0 220 34"
            className="w-48 sm:w-56 h-8 drop-shadow-sm"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ribbonMain" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E9BAC5" />
                <stop offset="25%" stopColor="#F7E2E7" />
                <stop offset="50%" stopColor="#FBEFF1" />
                <stop offset="75%" stopColor="#F7E2E7" />
                <stop offset="100%" stopColor="#E9BAC5" />
              </linearGradient>
            </defs>
            {/* Left & Right ribbon swallowtails */}
            <path d="M10 9 L34 9 L34 27 L10 27 L19 18 Z" fill="#DDA4B2" />
            <path d="M210 9 L186 9 L186 27 L210 27 L201 18 Z" fill="#DDA4B2" />
            {/* Main ribbon fold */}
            <rect
              x="28"
              y="5"
              width="164"
              height="22"
              rx="3"
              fill="url(#ribbonMain)"
              stroke="#D6B477"
              strokeWidth="0.8"
            />
            <text
              x="110"
              y="19.5"
              textAnchor="middle"
              fill="#804B59"
              fontFamily="Playfair Display, Georgia, serif"
              fontSize="9"
              letterSpacing="2.4"
            >
              HOLY CHRISTENING
            </text>
          </svg>
        </div>
      </motion.div>

      {/* Lead blessing text */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.22 }}
        className="whitespace-pre-line font-serif italic text-[15px] sm:text-base leading-relaxed text-deep-rose/85"
      >
        {introLead}
      </motion.p>

      {/* Invitation Callout Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.34 }}
        className="mt-4 whitespace-pre-line font-serif font-medium text-xs sm:text-[13px] tracking-[0.22em] leading-relaxed text-dusty-rose uppercase"
      >
        {introHeading}
      </motion.h1>

      {/* Baby's Full Name in Great Vibes */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="mt-4 px-2"
      >
        <p className="font-script text-[42px] sm:text-[54px] leading-[1.2] text-deep-rose drop-shadow-[0_2px_10px_rgba(201,130,145,0.2)] break-words">
          {babyFullName}
        </p>
      </motion.div>

      {/* Baby Portrait in Elegant Oval Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.56 }}
        className="relative mx-auto mt-7 mb-7 w-44 h-52 sm:w-48 sm:h-56 flex items-center justify-center"
      >
        {/* Soft blush ambient halo */}
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-gradient-to-b from-blush-pink/70 via-soft-pink/40 to-champagne-gold/25 blur-lg"
        />

        {/* Outer champagne gold filigree ring */}
        <div className="relative w-full h-full rounded-[999px] p-[6px] bg-gradient-to-br from-[#EFE0BD] via-champagne-gold to-[#B6904D] shadow-card">
          <div className="w-full h-full rounded-[999px] p-[4px] bg-ivory">
            <div className="w-full h-full rounded-[999px] overflow-hidden bg-soft-pink border border-blush-pink/80">
              {!imgError ? (
                <img
                  src={babyPhoto}
                  alt={babyPhotoAlt}
                  onError={() => setImgError(true)}
                  style={{ objectPosition: babyPhotoPosition }}
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src="/images/baby-placeholder.svg"
                  alt={babyPhotoAlt}
                  className="w-full h-full object-cover object-center"
                />
              )}
            </div>
          </div>
        </div>

        {/* Tiny delicate floral accent on bottom-right of oval frame */}
        <svg
          viewBox="0 0 64 48"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 -right-2 w-14 h-11 drop-shadow-sm"
        >
          <ellipse cx="18" cy="30" rx="11" ry="5" transform="rotate(-24 18 30)" fill="#B4C0A6" opacity="0.88" />
          <ellipse cx="44" cy="24" rx="10" ry="4.5" transform="rotate(28 44 24)" fill="#A5B397" opacity="0.85" />
          <circle cx="30" cy="24" r="9.5" fill="#DC9AA9" />
          <circle cx="30" cy="24" r="4.5" fill="#9E5E6E" opacity="0.72" />
          <circle cx="42" cy="31" r="6.5" fill="#ECC0CA" />
        </svg>
      </motion.div>

      <GoldDivider variant="rose" className="my-5" />

      {/* Section 2: Invitation Message */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mt-4 whitespace-pre-line font-serif italic text-[14.5px] sm:text-[15.5px] leading-[1.85] text-deep-rose/90 max-w-md mx-auto px-2"
      >
        {invitationMessage}
      </motion.p>
    </section>
  );
}
