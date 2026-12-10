// ---- Site settings: swap placeholders here when the info arrives ----
export const site = {
  name: 'EPIC Academy Inc.',
  email: 'drmepicacademy@gmail.com',
  charityNo: 'CT0298542',
  donateUrl: '#', // TODO: donation platform link (PayPal Giving Fund, Givebutter, Zeffy, etc.)
  waiverUrl: '', // optional: link to a full PDF waiver; the form has an inline waiver either way
  social: {
    instagram: '#', // TODO
    facebook: '#', // TODO
    youtube: '#', // TODO
  },
  location: 'Perfect Pointe Dance, Covina, CA',
  serviceArea:
    'West Covina and the surrounding San Gabriel Valley, plus greater Los Angeles County and neighboring counties.',
};

export const pathways = [
  {
    id: 'visual',
    name: 'Visual Arts',
    color: 'coral',
    blurb: 'Painting, drawing, crafts and maker projects.',
    items: ['Painting', 'Drawing', 'Crafts', 'Maker projects'],
  },
  {
    id: 'performing',
    name: 'Performing Arts',
    color: 'gold',
    blurb: 'Acting, dance, musical theatre and vocals.',
    items: ['Acting', 'Dance', 'Musical theatre', 'Vocals'],
  },
  {
    id: 'movement',
    name: 'Movement & Wellness',
    color: 'teal',
    blurb: 'Flexibility, yoga, mindfulness and movement basics.',
    items: ['Flexibility', 'Yoga', 'Mindfulness', 'Movement basics'],
  },
  {
    id: 'academic',
    name: 'Academic Enrichment',
    color: 'violet',
    blurb: 'Creative writing, Spanish, public speaking, STEAM and more.',
    items: [
      'Creative writing',
      'Spanish language',
      'Public speaking',
      'STEAM projects',
      'Financial literacy',
      'YouTube channel creation & video storytelling',
    ],
  },
];

// Ages and prices weren't in the brief; edit `ages` / `price` when known.
export const classes = [
  { id: 'musical-theatre', name: 'Musical Theatre Workshop', pathway: 'performing', day: 'Thursday', time: '4:00 – 5:00 pm', note: 'New semester starts in January', ages: 'Grade school & youth', price: 'Contact us' },
  { id: 'acting', name: 'Acting', pathway: 'performing', day: 'Friday', time: '9:00 – 9:50 am', ages: 'Grade school & youth', price: 'Contact us' },
  { id: 'voice', name: 'Voice', pathway: 'performing', day: 'Friday', time: '9:55 – 10:45 am', ages: 'Grade school & youth', price: 'Contact us' },
  { id: 'spanish', name: 'Spanish', pathway: 'academic', day: 'Friday', time: '10:50 – 11:40 am', ages: 'Grade school & youth', price: 'Contact us' },
  { id: 'drawing-painting', name: 'Drawing & Painting', pathway: 'visual', day: 'Friday', time: '12:40 – 1:30 pm', ages: 'Grade school & youth', price: 'Contact us' },
  { id: 'hip-hop', name: 'Hip Hop Dance Crew', pathway: 'performing', day: 'Friday', time: '1:35 – 2:25 pm', ages: 'Grade school & youth', price: 'Contact us' },
];
