import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * Floating Music Toggle Button
 * Allows guests to play or mute the soft instrumental piano music at any time.
 */
export default function MusicToggle({ isPlaying, onToggle }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45 }}
      aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
      aria-pressed={isPlaying}
      title={isPlaying ? 'Mute music' : 'Play music'}
      className="fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full bg-ivory/90 backdrop-blur-md border border-champagne-gold/75 shadow-card flex items-center justify-center text-deep-rose hover:bg-blush-pink/85 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 focus-visible:ring-offset-soft-pink"
    >
      {isPlaying ? (
        <span className="relative flex items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute -inset-2 rounded-full border border-champagne-gold/45 animate-ping"
            style={{ animationDuration: '2.8s' }}
          />
          <Volume2 className="w-5 h-5 text-deep-rose relative" strokeWidth={1.8} />
        </span>
      ) : (
        <VolumeX className="w-5 h-5 text-dusty-rose" strokeWidth={1.8} />
      )}
    </motion.button>
  );
}
