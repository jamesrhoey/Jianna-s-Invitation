import React from 'react';
import { motion } from 'framer-motion';
import { Church, Sparkles, MapPin, Navigation } from 'lucide-react';
import { GoldCornerFiligree } from './decorations/WatercolorArtwork';

function getGoogleMapsHref(location) {
  if (location.mapUrl && location.mapUrl.trim()) {
    return location.mapUrl.trim();
  }
  const isPlaceholder = (val) => /^\[.*\]$/.test((val || '').trim());
  const parts = [location.venueName, location.address]
    .filter((v) => v && !isPlaceholder(v))
    .map((v) => v.trim());
  const rawQuery = (parts.length > 0 ? parts.join(' ') : location.venueName || '')
    .replace(/[\[\]]/g, '')
    .trim();
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(rawQuery)}`;
}

function LocationCard({ icon: Icon, location, delay = 0 }) {
  const mapsHref = getGoogleMapsHref(location);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay }}
      className="relative rounded-2xl bg-soft-pink/55 border border-champagne-gold/50 px-5 py-6 text-center shadow-[0_10px_28px_-12px_rgba(128,75,89,0.16)] flex flex-col items-center justify-between"
    >
      <GoldCornerFiligree position="top-left" className="absolute top-1.5 left-1.5 opacity-60 w-6 h-6" />
      <GoldCornerFiligree position="top-right" className="absolute top-1.5 right-1.5 opacity-60 w-6 h-6" />

      <div className="w-full">
        <div className="mx-auto mb-3 w-11 h-11 rounded-full bg-ivory border border-champagne-gold/60 flex items-center justify-center shadow-sm">
          <Icon className="w-5 h-5 text-dusty-rose" strokeWidth={1.7} />
        </div>

        <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-dusty-rose">
          {location.label}
        </p>

        <h3 className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-deep-rose break-words">
          {location.venueName}
        </h3>

        <div className="mt-2 flex items-start justify-center gap-1.5 text-xs sm:text-[13px] leading-relaxed text-deep-rose/80 max-w-xs mx-auto">
          <MapPin className="w-3.5 h-3.5 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.8} />
          <span className="break-words">{location.address}</span>
        </div>
      </div>

      <a
        href={mapsHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-gradient-to-r from-dusty-rose to-deep-rose text-ivory text-xs font-medium tracking-[0.18em] uppercase border border-champagne-gold/60 shadow-[0_6px_18px_-6px_rgba(128,75,89,0.45)] hover:brightness-105 active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
      >
        <Navigation className="w-3.5 h-3.5" strokeWidth={2} />
        <span>Get Directions</span>
      </a>
    </motion.div>
  );
}

/**
 * Section 7: Church & Reception Location Cards with Google Maps Links
 */
export default function LocationSection({ locations }) {
  return (
    <section aria-label="Locations" className="py-6">
      <div className="text-center mb-6">
        <p className="text-[11px] tracking-[0.26em] uppercase text-dusty-rose font-medium">
          Venue Guide
        </p>
        <h2 className="mt-1 font-serif text-2xl sm:text-[26px] font-semibold text-deep-rose">
          Locations
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <LocationCard icon={Church} location={locations.church} delay={0.05} />
        <LocationCard icon={Sparkles} location={locations.reception} delay={0.14} />
      </div>
    </section>
  );
}
