/**
 * ============================================================================
 * CHRISTENING INVITATION CONFIGURATION
 * ============================================================================
 * Edit all details below to personalize the digital invitation.
 * Replace placeholder values (in brackets) with your actual event details.
 */

export const invitationData = {
  // Envelope & Page Metadata
  envelopePrompt: 'You have received a special invitation.',

  // Section 1: Baby Profile & Introduction
  introLead: "With grateful hearts and God's\nendless blessings,",
  introHeading: 'WE INVITE YOU TO CELEBRATE\nTHE CHRISTENING OF',
  babyFullName: "[Baby's Full Name]",
  // Replace with your baby's photo path in /public/images/ (e.g., '/images/baby-photo.jpg')
  babyPhoto: '/images/baby-placeholder.svg',
  babyPhotoAlt: 'Baby portrait in christening frame',

  // Section 2: Invitation Message
  invitationMessage:
    'Every child is a precious gift from above.\nJoin us as we celebrate this special milestone\nand welcome our little angel into the Christian faith.',

  // Section 3: Event Details
  eventDetails: {
    date: '[Christening Date]',
    time: '[Christening Time]',
    churchName: '[Church Name]',
    churchAddress: '[Church Address]',
    receptionVenue: '[Reception Venue]',
    receptionAddress: '[Reception Address]',
  },

  // Section 4: Event Schedule (add, remove, or edit items freely)
  schedule: [
    {
      time: '[Time]',
      title: 'Holy Baptism',
      subtitle: '[Arrival & Sacrament Ceremony]',
    },
    {
      time: '[Time]',
      title: 'Family Photos',
      subtitle: '[Portraits with Family & Godparents]',
    },
    {
      time: '[Time]',
      title: 'Reception and Lunch',
      subtitle: '[Celebration Meal & Fellowship]',
    },
  ],

  // Section 5: Parents
  parentsTitle: 'With Love From',
  parents: {
    fatherName: "[Father's Name]",
    motherName: "[Mother's Name]",
  },

  // Section 6: Godparents
  godparentsTitle: 'Our Beloved Godparents',
  godparents: {
    ninongs: [
      '[Ninong 1]',
      '[Ninong 2]',
      '[Ninong 3]',
      '[Ninong 4]',
    ],
    ninangs: [
      '[Ninang 1]',
      '[Ninang 2]',
      '[Ninang 3]',
      '[Ninang 4]',
    ],
  },

  // Section 7: Locations & Google Maps Directions
  // Optional: set mapUrl to an exact Google Maps share link (e.g. 'https://maps.app.goo.gl/...').
  // If mapUrl is empty, "GET DIRECTIONS" opens Google Maps search using the venue name + address.
  locations: {
    church: {
      label: 'Church Location',
      venueName: '[Church Name]',
      address: '[Church Address]',
      mapUrl: '',
    },
    reception: {
      label: 'Reception Location',
      venueName: '[Reception Venue]',
      address: '[Reception Address]',
      mapUrl: '',
    },
  },

  // Section 8: Closing Message
  closingMessage:
    'Your presence and prayers will make\nthis special day even more meaningful.\n\nThank you for celebrating this beautiful\nblessing with our family.',
  closingSignOff: 'With Love,',
  familyName: '[Family Name]',

  // Background Music (placed in /public/audio/)
  music: {
    src: '/audio/christening-piano.wav',
    title: 'Soft Instrumental Piano',
  },
};
