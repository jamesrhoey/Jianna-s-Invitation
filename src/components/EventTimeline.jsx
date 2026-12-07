import React from 'react';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

/**
 * Section 4: Event Schedule Vertical Timeline
 */
export default function EventTimeline({ schedule }) {
  return (
    <motion.section
      aria-label="Event Schedule"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7 }}
      className="py-6"
    >
      <div className="text-center mb-6">
        <p className="text-[11px] tracking-[0.26em] uppercase text-dusty-rose font-medium">
          Order of Celebration
        </p>
        <h2 className="mt-1 font-serif text-2xl sm:text-[26px] font-semibold text-deep-rose">
          Event Schedule
        </h2>
      </div>

      <div className="relative max-w-sm mx-auto pl-7 sm:pl-8 pr-2">
        {/* Vertical Champagne Gold Line */}
        <div
          aria-hidden="true"
          className="absolute left-3 sm:left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-champagne-gold/25 via-champagne-gold to-champagne-gold/25"
        />

        <ol className="space-y-5">
          {schedule.map((item, idx) => (
            <motion.li
              key={`${item.title}-${idx}`}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[24px] top-1.5 w-3.5 h-3.5 rounded-full bg-ivory border-2 border-champagne-gold shadow-sm flex items-center justify-center"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-dusty-rose" />
              </span>

              <div className="rounded-xl bg-ivory/90 border border-blush-pink px-4 py-3.5 shadow-[0_6px_18px_-8px_rgba(128,75,89,0.14)]">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-dusty-rose">
                  <Clock className="w-3.5 h-3.5 text-champagne-gold" strokeWidth={1.8} />
                  <span>{item.time}</span>
                </div>
                <h3 className="mt-1 font-serif text-lg font-semibold text-deep-rose">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="mt-0.5 text-xs sm:text-[13px] text-deep-rose/75">
                    {item.subtitle}
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </motion.section>
  );
}
