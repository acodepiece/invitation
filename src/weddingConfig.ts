export interface VenueConfig {
  label: string;
  name: string;
  location: string;
  note: string;
}

export interface EventConfig {
  time: string;
  title: string;
  subtitle: string;
}

export interface HotelConfig {
  name: string;
  location: string;
  tag: string;
  note: string;
}

export interface AirportConfig {
  code: string;
  name: string;
  distanceNote: string;
  shuttleNote: string;
}

export interface StoryConfig {
  year: string;
  title: string;
  description: string;
}

export interface DresscodeConfig {
  ladies: string[];
  gents: string[];
  colors: string[];
  paletteNote: string;
}

export interface FooterConfig {
  tagline: string;
  slug: string;
}

export interface PalaceEventConfig {
  id: string;
  name: string;
  day: string;
  date: string;
  venue: string;
  time: string;
  mapUrl: string;
}

export interface SouthIndianEventConfig {
  id: string;
  name: string;
  day: string;
  date: string;
  venue: string;
  time: string;
  description: string;
  mapUrl: string;
}

export interface SouthIndianConfig {
  colorPalette: 'muhurtham' | 'kanjeevaram' | 'temple' | 'peacock';
  customPrimaryColor: string;
  customSecondaryColor: string;
  customAccentColor: string;
  motif: 'kolam' | 'lotus' | 'temple' | 'mango';
  shloka: string;
  subEventsDays: string;
  hashtag: string;
  instagramUrl: string;
  copyrightText: string;
  events: SouthIndianEventConfig[];
}

export interface PalaceConfig {
  blessing: string;
  inviteText: string;
  hashtag: string;
  weather: string;
  hotelRecommendation: string;
  parking: string;
  whatsappNumber: string;
  instagramUrl: string;
  copyrightText: string;
  events: PalaceEventConfig[];
}

export interface WeddingConfig {
  groom: string;
  bride: string;
  groomParents: string;
  brideParents: string;
  groomFamilyBlessing: string;
  date: string; // ISO date string e.g. "2026-10-25"
  ceremonyTime: string; // e.g. "16:00:00"
  city: string;
  state: string;
  venues: VenueConfig[];
  timeline: EventConfig[];
  hotels: HotelConfig[];
  airport: AirportConfig;
  loveStory: StoryConfig[];
  dresscode: DresscodeConfig;
  footer: FooterConfig;
  palace: PalaceConfig;
  southIndian: SouthIndianConfig;
}

export const defaultConfig: WeddingConfig = {
  groom: 'Siddharth',
  bride: 'Anjali',
  groomParents: '',
  brideParents: '',
  groomFamilyBlessing: '',
  date: '2026-10-25',
  ceremonyTime: '16:00:00',
  city: 'Mahabalipuram',
  state: 'Tamil Nadu',
  venues: [
    {
      label: 'Muhurtham',
      name: 'The Beachfront Mandapam',
      location: "Taj Fisherman's Cove, Covelong Beach",
      note: 'Traditional Nadaswaram will welcome guests from 3:00 PM. Complimentary shuttle from lobby.',
    },
    {
      label: 'Reception',
      name: 'The Grand Ballroom',
      location: "Taj Fisherman's Cove, Mahabalipuram",
      note: 'Sangeet & dinner to follow. Valet parking and shuttle service available.',
    },
  ],
  timeline: [
    {
      time: '3:00 PM',
      title: 'Mangala Vadhyam & Arrival',
      subtitle: 'Traditional Nadaswaram welcomes guests at the mandapam',
    },
    {
      time: '4:00 PM',
      title: 'Sunset Muhurtham',
      subtitle: "Beachfront Mandapam, Taj Fisherman's Cove",
    },
    {
      time: '5:30 PM',
      title: 'Kalyana Virundhu',
      subtitle: 'Traditional feast — banana leaf dining by the shore',
    },
    {
      time: '7:30 PM',
      title: 'Sangeet & Evening Reception',
      subtitle: 'The Grand Ballroom — music, dance & celebration',
    },
  ],
  hotels: [
    {
      name: "Taj Fisherman's Cove Resort & Spa",
      location: 'Covelong Beach, Mahabalipuram',
      tag: 'Official Venue Hotel',
      note: 'Our recommended base — set on a private beach with heritage cottages. Special rates for wedding guests.',
    },
    {
      name: 'InterContinental Chennai Mahabalipuram',
      location: 'East Coast Road, Mahabalipuram',
      tag: 'Beachfront Resort',
      note: 'Elegant resort with direct beach access and panoramic Bay of Bengal views. 10 minutes from the venue.',
    },
    {
      name: 'Sheraton Grand Chennai Resort & Spa',
      location: 'East Coast Road, Chennai',
      tag: 'Luxury Alternative',
      note: 'A grand resort retreat with world-class spa facilities. For guests seeking a premium Chennai base.',
    },
  ],
  airport: {
    code: 'MAA',
    name: 'Chennai International Airport',
    distanceNote: 'Approx. 1 hour via East Coast Road — recommended',
    shuttleNote:
      'Shuttle transfers from Chennai will be arranged. Details will be shared closer to the date — please reach out with any travel questions.',
  },
  loveStory: [
    {
      year: '2019',
      title: 'The First Meeting',
      description:
        "We found each other at a friend's gathering in Chennai — a quiet conversation over filter coffee that somehow stretched into hours.",
    },
    {
      year: '2021',
      title: 'The First Trip Together',
      description:
        'A spontaneous journey through the Kerala backwaters sealed everything. Between misty mornings on the houseboat and the scent of spiced rice, we knew.',
    },
    {
      year: '2024',
      title: 'The Proposal',
      description:
        'Amid the coffee estates of Coorg, with mist rolling through the hills and lanterns glowing softly — a question asked, a forever answered.',
    },
  ],
  dresscode: {
    ladies: [
      'Kanjeevaram or Banarasi silk saree',
      'Lehenga or elegant salwar in heritage colours',
      'Traditional jewellery warmly embraced',
    ],
    gents: [
      'Veshti with silk shirt or kurta — traditional preferred',
      'Sherwani or Bandhgala for the reception',
      'Pocket square or stole in celebration colours',
    ],
    colors: ['Deep Ruby', 'Marigold', 'Emerald', 'Temple Gold', 'Peacock Blue'],
    paletteNote: 'Kindly avoid pure black or pure white — as per South Indian tradition',
  },
  footer: {
    tagline: 'Made with love — for the beginning of forever',
    slug: 'siddharth-anjali',
  },
  palace: {
    blessing: 'ॐ श्री गणेशाय नम',
    inviteText: 'You to join us in the wedding celebrations of',
    hashtag: '#abkan',
    weather: 'It will be mostly sunny with temperature reaching up to 28 degrees at the venue',
    hotelRecommendation: 'We recommend the nearby hotel called Bhola Bhawan near the venue for the staff members',
    parking: 'Valet parking for all our guests will be available at the venue',
    whatsappNumber: '91XXXXXXXXXX',
    instagramUrl: 'https://www.instagram.com/',
    copyrightText: '© Missing Piece 2025',
    events: [
      {
        id: 'mehendi',

        name: 'Mehendi',
        day: 'Friday',
        date: 'March 9th 2026',
        venue: 'Rambagh, Jaipur',
        time: '6pm Onwards',
        mapUrl: 'https://maps.google.com/?q=Rambagh+Palace+Jaipur',
      },
      {
        id: 'haldi',
        name: 'Haldi',
        day: 'Friday',
        date: 'March 10th 2026',
        venue: 'Rambagh, Jaipur',
        time: '6pm Onwards',
        mapUrl: 'https://maps.google.com/?q=Rambagh+Palace+Jaipur',
      },
      {
        id: 'cocktail',
        name: 'Cocktail',
        day: 'Friday',
        date: 'March 10th 2026',
        venue: 'Rambagh, Jaipur',
        time: '6pm Onwards',
        mapUrl: 'https://maps.google.com/?q=Rambagh+Palace+Jaipur',
      },
      {
        id: 'engagement',
        name: 'Engagement',
        day: 'Friday',
        date: 'March 11th 2026',
        venue: 'Rambagh, Jaipur',
        time: '6pm Onwards',
        mapUrl: 'https://maps.google.com/?q=Rambagh+Palace+Jaipur',
      },
      {
        id: 'shaadi',
        name: 'Shaadi',
        day: 'Friday',
        date: 'March 12th 2026',
        venue: 'Rambagh, Jaipur',
        time: '6pm Onwards',
        mapUrl: 'https://maps.google.com/?q=Rambagh+Palace+Jaipur',
      },
      {
        id: 'reception',
        name: 'Reception',
        day: 'Friday',
        date: 'March 17th 2026',
        venue: 'Rambagh, Jaipur',
        time: '6pm Onwards',
        mapUrl: 'https://maps.google.com/?q=Rambagh+Palace+Jaipur',
      },
    ],
  },
  southIndian: {
    colorPalette: 'muhurtham',
    customPrimaryColor: '',
    customSecondaryColor: '',
    customAccentColor: '',
    motif: 'kolam',
    shloka: 'வாழ்க வளமுடன் | ॐ श्री गणेशाय नमः',
    subEventsDays: 'Celebrations across two auspicious days — 24th & 25th October',
    hashtag: '#SiddharthWedAnjali',
    instagramUrl: 'https://www.instagram.com/',
    copyrightText: '© Made with love 2026',
    events: [
      {
        id: 'nalangu',
        name: 'Nalangu',
        day: 'Friday',
        date: 'October 24th 2026',
        venue: 'The Beachfront Mandapam',
        time: '4:00 PM',
        description: 'A joyful pre-wedding ritual with turmeric, flowers and playful games',
        mapUrl: "https://maps.google.com/?q=Taj+Fisherman's+Cove",
      },
      {
        id: 'muhurtham',
        name: 'Muhurtham',
        day: 'Saturday',
        date: 'October 25th 2026',
        venue: 'The Beachfront Mandapam',
        time: '4:00 PM',
        description: 'The sacred wedding ceremony under the auspicious hour',
        mapUrl: "https://maps.google.com/?q=Taj+Fisherman's+Cove",
      },
      {
        id: 'reception',
        name: 'Reception',
        day: 'Saturday',
        date: 'October 25th 2026',
        venue: 'The Grand Ballroom',
        time: '7:30 PM',
        description: 'Dinner, music and celebration — banana leaf feast by the shore',
        mapUrl: "https://maps.google.com/?q=Taj+Fisherman's+Cove+Ballroom",
      },
    ],
  },
};
