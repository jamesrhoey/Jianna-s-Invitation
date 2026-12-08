import babyPortrait from './image1.jpeg';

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
  babyFullName: 'Jianna Louise',
  // Imported from src/data/image1.jpeg (or use a path in /public/images/)
  babyPhoto: babyPortrait,
  babyPhotoAlt: 'Jianna Louise portrait in christening frame',
  babyPhotoPosition: '56% 65%',

  // Section 2: Invitation Message
  invitationMessage:
    'Every child is a precious gift from above.\nJoin us as we celebrate this special milestone\nand welcome our little angel into the Christian faith.',

  // Section 3: Event Details
  eventDetails: {
    date: 'December 20, 2026',
    time: '8:00 AM',
    churchName: 'Parokya ng Mahal na Poon ng Banal na Krus',
    churchAddress: 'Matingain I, Lemery, Batangas',
    receptionVenue: 'Dayapan Ibaba, Magsino`s Residence',
    receptionAddress: 'Dayapan Ibaba, Lemery, Batangas',
  },

  // Section 5: Parents
  parentsTitle: 'With Love From',
  parents: {
    fatherName: "John Loyd",
    motherName: "Jerramae",
  },

  // Section 7: Locations & Google Maps Directions
  // Optional: set mapUrl to an exact Google Maps share link (e.g. 'https://maps.app.goo.gl/...').
  // If mapUrl is empty, "GET DIRECTIONS" opens Google Maps search using the venue name + address.
  locations: {
    church: {
      label: 'Church Location',
      venueName: 'Parokya ng Mahal na Poon ng Banal na Krus',
      address: 'Matingain I, Lemery, Batangas',
      mapUrl: '',
    },
    reception: {
      label: 'Reception Location',
      venueName: 'Dayapan Ibaba',
      address: 'Dayapan Ibaba, Lemery, Batangas',
      mapUrl: 'https://maps.app.goo.gl/pwefkqLFdvf3XL9bA',
    },
  },

  // Section 8: Closing Message
  closingMessage:
    'Your presence and prayers will make\nthis special day even more meaningful.\n\nThank you for celebrating this beautiful\nblessing with our family.',
  closingSignOff: 'With Love,',
  familyName: 'Magsino Family',

  // Background Music (placed in /public/audio/)
  music: {
    src: '/audio/bg.mp3',
    title: 'Soft Instrumental Piano',
  },
};
