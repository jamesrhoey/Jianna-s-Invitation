import React from 'react';
import { motion } from 'framer-motion';
import EnvelopeAnimation from './EnvelopeAnimation';
import {
  WatercolorRoseCorner,
  GoldCornerFiligree,
} from './decorations/WatercolorArtwork';

/**
 * First Screen: Full-screen Watercolor Blush Pink Envelope Experience.
 * The entire envelope is interactive; no button is shown underneath.
 */
export default function EnvelopeIntro({
  stage,
  babyName,
  envelopePrompt,
  onOpenStart,
}) {
  const isRevealing = stage === 'revealing';

  return (
    <motion.section
      aria-label="Invitation Envelope"
      initial={{ opacity: 0 }}
      animate={{ opacity: isRevealing ? 0 : 1 }}
      transition={{ duration: isRevealing ? 0.65 : 0.7, ease: 'easeInOut' }}
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden px-4 py-12"
    >
      {/* Watercolor Pink Roses in Upper-Left and Bottom-Right corners */}
      <WatercolorRoseCorner
        position="top-left"
        className="fixed -top-4 -left-4 w-48 h-48 sm:w-72 sm:h-72 md:w-80 md:h-80 z-10"
      />
      <WatercolorRoseCorner
        position="bottom-right"
        className="fixed -bottom-4 -right-4 w-48 h-48 sm:w-72 sm:h-72 md:w-80 md:h-80 z-10"
      />

      {/* Delicate champagne gold corner ornaments */}
      <GoldCornerFiligree
        position="top-right"
        className="fixed top-5 right-5 sm:top-8 sm:right-8 z-10 opacity-70"
      />
      <GoldCornerFiligree
        position="bottom-left"
        className="fixed bottom-5 left-5 sm:bottom-8 sm:left-8 z-10 opacity-70"
      />

      {/* Center Stage: Interactive 3D Envelope */}
      <div className="relative z-20 w-full max-w-md flex flex-col items-center justify-center">
        <EnvelopeAnimation
          stage={stage}
          babyName={babyName}
          onOpenStart={onOpenStart}
        />

        {/* Invitation caption beneath envelope (no button) */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: stage === 'closed' ? 1 : 0,
            y: stage === 'closed' ? 0 : 8,
          }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="mt-8 sm:mt-10 text-center font-serif italic text-[15px] sm:text-base tracking-wide text-deep-rose/90 px-4"
        >
          {envelopePrompt}
        </motion.p>
      </div>
    </motion.section>
  );
}
