/**
 * Verified paths to all 8 Google Flow wedding videos inside /public/wedding videos/.
 * Paths are URI-encoded to handle spaces and parentheses cleanly across Vite dev & build.
 */
export const WEDDING_VIDEOS = {
  heroPalace: {
    id: 'hero-palace',
    title: 'The Floating Palace',
    src: '/wedding%20videos/reference8.mp4.mp4',
    caption: 'Cream & gold palace hovering above mirror waters and floating lotuses',
  },
  dayToNight: {
    id: 'day-to-night',
    title: 'Day to Night Transformation',
    src: '/wedding%20videos/reference6.mp4.mp4',
    caption: 'Sunlit palace transitioning through crescent-moon dusk to illuminated night',
  },
  doors: {
    id: 'doors',
    title: 'The Palace Doors',
    src: '/wedding%20videos/reference1.mp4.mp4',
    caption: 'Carved ivory doors opening into the chandelier-lit marigold hall',
  },
  invitation: {
    id: 'invitation',
    title: 'Royal Invitation Card',
    src: '/wedding%20videos/reference7.mp4.mp4',
    caption: 'Maroon & gold embossed royal invitation reveal',
  },
  mehendi: {
    id: 'mehendi',
    title: 'Mehendi Celebration',
    src: '/wedding%20videos/refernce2.mp4%20(2).mp4',
    caption: 'Floating circular Mehendi pavilion with rose & emerald garlands',
  },
  haldi: {
    id: 'haldi',
    title: 'Haldi Ceremony',
    src: '/wedding%20videos/reference3.mp4.mp4',
    caption: 'Sunlit marigold & saffron Haldi terrace over calm waters',
  },
  mandap: {
    id: 'mandap',
    title: 'Night Wedding Mandap',
    src: '/wedding%20videos/refernce4.mp4.mp4',
    caption: 'Starlit wedding mandap glowing with golden diyas and floating lotuses',
  },
  couple: {
    id: 'couple',
    title: 'The Sacred Union',
    src: '/wedding%20videos/refernce5.mp4.mp4',
    caption: 'Hrithik Shankar & Illa beneath the illuminated mandap amidst falling petals',
  },
};

export const ROYAL_WEDDING_DETAILS = {
  bride: 'Illa',
  groom: 'Hrithik Shankar',
  brideShort: 'Illa',
  groomShort: 'Hrithik Shankar',
  initials: 'H & I',
  weddingDateISO: '2026-12-20T19:30:00+05:30',
  dateLabel: 'December 18 – 20, 2026',
  ceremonyDate: 'Sunday, December 20, 2026',
  ceremonyTime: '7:30 PM IST (Baraat at 5:30 PM)',
  venueName: 'The Floating Palace Pavilion',
  venueAddress: 'Lake Pichola, Pichola, Udaipur, Rajasthan 313001',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur+Rajasthan+313001',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Lake+Pichola+Udaipur+Rajasthan&output=embed',
  story:
    'What began as a chance conversation under monsoon skies in Jaipur blossomed across years of shared journeys, quiet mornings, and family warmth—leading us to the sacred waters of Udaipur to begin forever.',
};

export const EVENT_CARDS = [
  {
    id: 'mehendi',
    name: 'Mehendi Ceremony',
    date: 'Friday, December 18, 2026',
    time: '2:00 PM – 6:30 PM',
    venue: 'Lotus Courtyard · Floating West Pavilion',
    attire: 'Pastel Rose, Emerald Mint & Ivory',
    description:
      'An afternoon of intricate henna artistry, folk melodies by live sitar and dholki artists, rose-petal swings, and chilled saffron coolers over sunlit waters.',
    video: WEDDING_VIDEOS.mehendi.src,
    accent: '#C96D84',
  },
  {
    id: 'haldi',
    name: 'Haldi Terrace',
    date: 'Saturday, December 19, 2026',
    time: '10:30 AM – 1:30 PM',
    venue: 'Saffron Terrace · East Water Pavilion',
    attire: 'Marigold Yellow, Mustard & Cream',
    description:
      'Golden turmeric blessings, showers of fresh marigold petals, brass urlis brimming with blossoms, and joyful morning celebrations.',
    video: WEDDING_VIDEOS.haldi.src,
    accent: '#D69B2B',
  },
  {
    id: 'wedding',
    name: 'Wedding Ceremony & Pheras',
    date: 'Sunday, December 20, 2026',
    time: '5:30 PM Baraat · 7:30 PM Pheras',
    venue: 'Night Mirror Mandap · Lake Pichola',
    attire: 'Royal Heritage Silk, Maroon, Ivory & Gold',
    description:
      'A royal boat baraat followed by the Varmala and sacred seven vows beneath a candlelit floating mandap under moon and stars.',
    video: WEDDING_VIDEOS.mandap.src,
    accent: '#7A1A28',
  },
  {
    id: 'reception',
    name: 'Royal Reception Banquet',
    date: 'Sunday, December 20, 2026',
    time: '9:30 PM Onwards',
    venue: 'Grand Palace Darbar Hall',
    attire: 'Regal Evening Formal / Bandhgala & Sarees',
    description:
      'An illuminated palace dinner featuring royal Mewari cuisine, candlelit lakeside seating, classical fusion music, and celebratory toasts.',
    video: WEDDING_VIDEOS.dayToNight.src,
    accent: '#C9A24D',
  },
];
