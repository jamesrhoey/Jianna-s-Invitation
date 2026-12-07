import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Church, MapPin, Sparkles } from 'lucide-react';
import { GoldCornerFiligree, GoldDivider } from './decorations/WatercolorArtwork';

function DetailRow({ icon: Icon, label, value }) {
  return (
    <div className="flex flex-col items-center text-center py-2.5 px-2">
      <div className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.2em] uppercase text-dusty-rose mb-1">
        <Icon className="w-3.5 h-3.5 text-champagne-gold shrink-0" strokeWidth={1.8} />
        <span>{label}</span>
      </div>
      <p className="font-serif text-[15px] sm:text-base font-medium text-deep-rose leading-snug break-words">
        {value}
      </p>
    </div>
  );
}

/**
 * Section 3: Event Details Card
 * Displays Date, Time, Church, Church Address, Reception, and Reception Address.
 */
export default function EventDetails({ details }) {
  return (
    <motion.section
      aria-label="Event Details"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="py-6"
    >
      <div className="text-center mb-5">
        <p className="text-[11px] tracking-[0.26em] uppercase text-dusty-rose font-medium">
          Celebration Details
        </p>
        <h2 className="mt-1 font-serif text-2xl sm:text-[26px] font-semibold text-deep-rose">
          When &amp; Where
        </h2>
      </div>

      <div className="relative rounded-2xl bg-soft-pink/55 border border-champagne-gold/55 px-4 py-6 sm:px-7 sm:py-7 shadow-[inset_0_0_24px_rgba(244,221,226,0.45)]">
        <GoldCornerFiligree position="top-left" className="absolute top-2 left-2 opacity-75" />
        <GoldCornerFiligree position="top-right" className="absolute top-2 right-2 opacity-75" />
        <GoldCornerFiligree position="bottom-left" className="absolute bottom-2 left-2 opacity-75" />
        <GoldCornerFiligree position="bottom-right" className="absolute bottom-2 right-2 opacity-75" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <DetailRow icon={Calendar} label="Date" value={details.date} />
          <DetailRow icon={Clock} label="Time" value={details.time} />
        </div>

        <GoldDivider variant="cross" className="my-4" />

        <div className="space-y-1">
          <DetailRow icon={Church} label="Church" value={details.churchName} />
          <DetailRow icon={MapPin} label="Church Address" value={details.churchAddress} />
        </div>

        <GoldDivider variant="rose" className="my-4" />

        <div className="space-y-1">
          <DetailRow icon={Sparkles} label="Reception" value={details.receptionVenue} />
          <DetailRow icon={MapPin} label="Reception Address" value={details.receptionAddress} />
        </div>
      </div>
    </motion.section>
  );
}
