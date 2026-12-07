import React from 'react';
import { motion } from 'framer-motion';
import { GoldCornerFiligree } from './decorations/WatercolorArtwork';

function GodparentGroup({ heading, names }) {
  return (
    <div className="relative rounded-2xl bg-soft-pink/55 border border-champagne-gold/45 px-5 py-6 text-center">
      <GoldCornerFiligree position="top-left" className="absolute top-1.5 left-1.5 opacity-60 w-6 h-6" />
      <GoldCornerFiligree position="bottom-right" className="absolute bottom-1.5 right-1.5 opacity-60 w-6 h-6" />

      <h3 className="font-serif text-xs sm:text-[13px] font-semibold tracking-[0.24em] uppercase text-dusty-rose mb-3.5">
        {heading}
      </h3>

      <ul className="space-y-2">
        {names.map((name, idx) => (
          <li
            key={`${heading}-${idx}`}
            className="font-serif text-[15px] sm:text-base text-deep-rose leading-relaxed break-words"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Section 6: Godparents ("Our Beloved Godparents")
 * Two columns on desktop, one column on smaller screens.
 */
export default function GodparentsSection({ title, godparents }) {
  return (
    <motion.section
      aria-label="Godparents"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="py-6"
    >
      <div className="text-center mb-6">
        <p className="text-[11px] tracking-[0.26em] uppercase text-dusty-rose font-medium">
          Guiding Hands in Faith
        </p>
        <h2 className="mt-1 font-serif text-2xl sm:text-[26px] font-semibold text-deep-rose">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GodparentGroup heading="Ninongs" names={godparents.ninongs} />
        <GodparentGroup heading="Ninangs" names={godparents.ninangs} />
      </div>
    </motion.section>
  );
}
