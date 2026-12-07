import React from 'react';
import { motion } from 'framer-motion';
import { GoldDivider } from './decorations/WatercolorArtwork';

/**
 * Section 5: Parents Section ("With Love From")
 */
export default function ParentsSection({ title, parents }) {
  return (
    <motion.section
      aria-label="Parents"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7 }}
      className="py-6 text-center"
    >
      <GoldDivider variant="rose" className="mb-6" />

      <p className="text-[11px] tracking-[0.26em] uppercase text-dusty-rose font-medium">
        {title}
      </p>

      <div className="mt-3 space-y-1.5 px-2">
        <p className="font-serif text-xl sm:text-2xl font-medium text-deep-rose break-words">
          {parents.fatherName}
        </p>
        <p className="font-script text-3xl sm:text-4xl text-champagne-gold leading-none py-0.5">
          &amp;
        </p>
        <p className="font-serif text-xl sm:text-2xl font-medium text-deep-rose break-words">
          {parents.motherName}
        </p>
      </div>
    </motion.section>
  );
}
