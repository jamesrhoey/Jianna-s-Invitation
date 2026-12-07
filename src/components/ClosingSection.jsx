import React from 'react';
import { motion } from 'framer-motion';
import { GoldCross, GoldDivider } from './decorations/WatercolorArtwork';

/**
 * Section 8: Closing Message, Family Sign-off, Gold Cross & Floral Accent
 */
export default function ClosingSection({
  closingMessage,
  closingSignOff,
  familyName,
}) {
  return (
    <motion.footer
      aria-label="Closing Message"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75 }}
      className="pt-6 pb-8 text-center"
    >
      <GoldDivider variant="cross" className="mb-7" />

      <p className="whitespace-pre-line font-serif italic text-[14.5px] sm:text-[15.5px] leading-[1.9] text-deep-rose/90 max-w-md mx-auto px-2">
        {closingMessage}
      </p>

      <div className="mt-7">
        <p className="text-xs tracking-[0.24em] uppercase text-dusty-rose font-medium">
          {closingSignOff}
        </p>
        <p className="mt-1.5 font-script text-4xl sm:text-[42px] text-deep-rose leading-tight break-words">
          {familyName}
        </p>
      </div>

      {/* Delicate bottom watercolor rose spray + small gold cross */}
      <div className="mt-6 flex flex-col items-center gap-2" aria-hidden="true">
        <svg viewBox="0 0 120 44" className="w-28 h-10 opacity-90" fill="none">
          <path d="M18 24 Q60 14 102 24" stroke="#9AA98E" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          <ellipse cx="32" cy="22" rx="11" ry="4.8" transform="rotate(-14 32 22)" fill="#B5C2A8" opacity="0.82" />
          <ellipse cx="88" cy="22" rx="11" ry="4.8" transform="rotate(14 88 22)" fill="#B5C2A8" opacity="0.82" />
          <circle cx="48" cy="22" r="7" fill="#EAC1CA" />
          <circle cx="72" cy="22" r="7" fill="#EAC1CA" />
          <circle cx="60" cy="20" r="10" fill="#D48D9D" />
          <circle cx="60" cy="20" r="4.5" fill="#804B59" opacity="0.68" />
        </svg>
        <GoldCross className="w-5 h-6 opacity-85" strokeWidth={1.5} />
      </div>
    </motion.footer>
  );
}
