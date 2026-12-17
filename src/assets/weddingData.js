export const WEDDING_INFO = {
  coupleNames: 'Hrithik Shankar & Illa',
  bride: 'Illa',
  groom: 'Hrithik Shankar',
  dateRange: 'December 18 – 20, 2026',
  weddingDate: 'December 20, 2026 · 7:30 PM IST',
  venueName: 'The Floating Palace Pavilion',
  venueCity: 'Lake Pichola, Udaipur, Rajasthan',
  hashtag: '#HrithikAndIlla',
};

export const WORLD_SECTIONS = [
  {
    id: 'home',
    navLabel: 'Home',
    title: 'The Floating Palace',
    subtitle: 'A Royal Celebration Above Sacred Waters',
    description:
      'Step across shimmering waters into an ethereal palace suspended between sky and reflection, celebrating the union of Hrithik Shankar & Illa.',
    progressStart: 0.0,
    progressEnd: 0.14,
    targetPos: [0, 3.2, 0],
    themeColor: '#C9A24D',
  },
  {
    id: 'entrance',
    navLabel: 'Explore',
    title: 'Grand Palace Entrance',
    subtitle: 'Torana of Marigold & Royal Welcome',
    description:
      'Pass beneath hand-carved sandstone arches draped in jasmine and marigold garlands, welcoming loved ones onto our floating court.',
    progressStart: 0.14,
    progressEnd: 0.27,
    targetPos: [0, 3.5, 18],
    themeColor: '#D9A74A',
  },
  {
    id: 'mehendi',
    navLabel: 'Mehendi',
    title: 'Mehendi Pavilion',
    subtitle: 'December 18 · 2:00 PM · Lotus Courtyard',
    description:
      'Soft rose blossoms, emerald foliage, folk melodies, and intricate henna artistry floating gently over sunlit lotus waters.',
    progressStart: 0.27,
    progressEnd: 0.40,
    targetPos: [-20, 2.8, -6],
    themeColor: '#C96D84',
    eventDetails: {
      date: 'Friday, December 18, 2026',
      time: '2:00 PM – 6:30 PM',
      attire: 'Pastel Rose, Mint & Ivory Ethnic',
      highlights: 'Live Sitar & Dholki, Bridal Henna Artistry, Floral Swing',
    },
  },
  {
    id: 'haldi',
    navLabel: 'Haldi',
    title: 'Haldi Terrace',
    subtitle: 'December 19 · 10:30 AM · Sunlit Pavilion',
    description:
      'Golden turmeric blessings, cascades of saffron marigolds, and joyous morning rituals beneath warm Rajasthani skies.',
    progressStart: 0.40,
    progressEnd: 0.53,
    targetPos: [20, 2.8, -12],
    themeColor: '#E3A72F',
    eventDetails: {
      date: 'Saturday, December 19, 2026',
      time: '10:30 AM – 1:30 PM',
      attire: 'Marigold Yellow, Mustard & Cream',
      highlights: 'Floral Petal Shower, Brass Urli Ritual, Chilled Thandai',
    },
  },
  {
    id: 'wedding',
    navLabel: 'Experience',
    title: 'Twilight Transformation',
    subtitle: 'From Sunlit Sky to Starlit Sanctuary',
    description:
      'As afternoon surrenders to twilight, golden diyas awaken across the water, stars pierce the indigo vault, and the royal mandap glows.',
    progressStart: 0.53,
    progressEnd: 0.68,
    targetPos: [0, 3.4, -34],
    themeColor: '#C9A24D',
    eventDetails: {
      date: 'Sunday, December 20, 2026',
      time: '5:30 PM Baraat · 7:30 PM Pheras',
      attire: 'Royal Heritage Silk, Maroon, Ivory & Gold',
      highlights: 'Floating Baraat Procession, Twilight Lantern Release',
    },
  },
  {
    id: 'mandap',
    navLabel: 'Gallery',
    title: 'Night Wedding Mandap',
    subtitle: 'Sacred Fire Beneath Moon & Stars',
    description:
      'Four carved gold pillars veiled in cream tuberoses and ivory jasmine float upon obsidian mirror waters under a silver moon.',
    progressStart: 0.68,
    progressEnd: 0.80,
    targetPos: [0, 3.4, -64],
    themeColor: '#E7C878',
  },
  {
    id: 'couple',
    navLabel: 'Events / Info',
    title: 'Hrithik Shankar & Illa',
    subtitle: 'The Sacred Union · Varmala & Pheras',
    description:
      'Standing hand in hand beneath the illuminated mandap, surrounded by floating lotuses, blessing petals, and eternal vows.',
    progressStart: 0.80,
    progressEnd: 0.90,
    targetPos: [0, 3.1, -64],
    themeColor: '#DFB164',
  },
  {
    id: 'rsvp',
    navLabel: 'Contact',
    title: 'Royal Invitation & RSVP',
    subtitle: 'Join Us on Lake Pichola',
    description:
      'Your presence is our greatest blessing. Confirm your attendance or explore complete ceremony timings and travel details.',
    progressStart: 0.90,
    progressEnd: 1.0,
    targetPos: [0, 3.4, -92],
    themeColor: '#7A1A28',
  },
];

export const TOP_NAV_ITEMS = [
  { label: 'Home', sectionId: 'home', action: 'scroll' },
  { label: 'Explore', sectionId: 'entrance', action: 'scroll' },
  { label: 'Experience', sectionId: 'wedding', action: 'scroll' },
  { label: 'Gallery', sectionId: 'mandap', action: 'scroll' },
  { label: 'Events / Info', sectionId: 'events', action: 'modal' },
  { label: 'Contact', sectionId: 'rsvp', action: 'scroll' },
];
