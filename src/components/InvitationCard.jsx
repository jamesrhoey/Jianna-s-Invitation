import React from 'react';
import { motion } from 'framer-motion';
import BabyProfile from './BabyProfile';
import EventDetails from './EventDetails';
import EventTimeline from './EventTimeline';
import ParentsSection from './ParentsSection';
import GodparentsSection from './GodparentsSection';
import LocationSection from './LocationSection';
import ClosingSection from './ClosingSection';
import {
  WatercolorRoseCorner,
  GoldCornerFiligree,
} from './decorations/WatercolorArtwork';

/**
 * Main Invitation Card View (revealed after envelope animation).
 * Centered comfortable reading column on desktop over soft watercolor pink background;
 * full responsive ivory stationery sheet on mobile viewports.
 */
export default function InvitationCard({ data }) {
  return (
    <motion.main
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-[100dvh] w-full py-4 px-2.5 sm:py-10 sm:px-6 overflow-x-hidden"
    >
      {/* Desktop ambient side watercolor roses */}
      <WatercolorRoseCorner
        position="top-left"
        opacity={0.45}
        className="hidden md:block fixed -top-8 -left-8 w-80 h-80 z-0"
      />
      <WatercolorRoseCorner
        position="bottom-right"
        opacity={0.45}
        className="hidden md:block fixed -bottom-8 -right-8 w-80 h-80 z-0"
      />

      {/* Centered Luxury Ivory Stationery Card */}
      <div className="relative z-10 mx-auto w-full max-w-[580px] rounded-[24px] sm:rounded-[28px] ivory-stationery shadow-luxury border border-champagne-gold/55 overflow-hidden">
        {/* Corner Watercolor Pink Roses inside the invitation card */}
        <WatercolorRoseCorner
          position="top-left"
          className="absolute -top-3 -left-3 w-36 h-36 sm:w-52 sm:h-52 z-10"
        />
        <WatercolorRoseCorner
          position="top-right"
          opacity={0.55}
          className="absolute -top-4 -right-4 w-28 h-28 sm:w-40 sm:h-40 z-10"
        />
        <WatercolorRoseCorner
          position="bottom-left"
          opacity={0.55}
          className="absolute -bottom-4 -left-4 w-28 h-28 sm:w-40 sm:h-40 z-10"
        />
        <WatercolorRoseCorner
          position="bottom-right"
          className="absolute -bottom-3 -right-3 w-36 h-36 sm:w-52 sm:h-52 z-10"
        />

        {/* Inner Champagne Gold Stationery Frame */}
        <div className="relative z-20 m-2.5 sm:m-4 rounded-[18px] sm:rounded-[20px] border border-champagne-gold/65 px-4 py-8 sm:px-9 sm:py-12">
          <GoldCornerFiligree position="top-left" className="absolute top-2.5 left-2.5" />
          <GoldCornerFiligree position="top-right" className="absolute top-2.5 right-2.5" />
          <GoldCornerFiligree position="bottom-left" className="absolute bottom-2.5 left-2.5" />
          <GoldCornerFiligree position="bottom-right" className="absolute bottom-2.5 right-2.5" />

          {/* Sections 1 & 2: Baby Profile & Invitation Message */}
          <BabyProfile
            introLead={data.introLead}
            introHeading={data.introHeading}
            babyFullName={data.babyFullName}
            babyPhoto={data.babyPhoto}
            babyPhotoAlt={data.babyPhotoAlt}
            invitationMessage={data.invitationMessage}
          />

          {/* Section 3: Event Details */}
          <EventDetails details={data.eventDetails} />

          {/* Section 4: Event Schedule */}
          <EventTimeline schedule={data.schedule} />

          {/* Section 5: Parents */}
          <ParentsSection title={data.parentsTitle} parents={data.parents} />

          {/* Section 6: Godparents */}
          <GodparentsSection title={data.godparentsTitle} godparents={data.godparents} />

          {/* Section 7: Location Cards */}
          <LocationSection locations={data.locations} />

          {/* Section 8: Closing Message */}
          <ClosingSection
            closingMessage={data.closingMessage}
            closingSignOff={data.closingSignOff}
            familyName={data.familyName}
          />
        </div>
      </div>
    </motion.main>
  );
}
