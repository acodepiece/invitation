export interface WeddingEvent {
  id: string;
  name: string;
  day: string;
  date: string;
  venue: string;
  time: string;
  mapUrl: string;
}

export interface WeddingData {
  blessing: string;
  groomName: string;
  brideName: string;
  groomFamilyBlessing: string;
  groomParents: string;
  brideParents: string;
  inviteText: string;
  events: WeddingEvent[];
  hashtag: string;
  weather: string;
  hotelRecommendation: string;
  parking: string;
  whatsappNumber: string;
  instagramUrl: string;
  countdownTarget: Date;
  copyrightText: string;
}

export const weddingData: WeddingData = {
  blessing: 'ॐ श्री गणेशाय नम',
  groomName: 'Abhishek',
  brideName: 'Kanika',
  groomFamilyBlessing: 'With the heavenly blessings of Smt. Lata Devi & Sm. Kamal Kapoor',
  groomParents: 'Mrs. Reena & Mr. Rajiv Kapoor',
  brideParents: 'Mrs. Shalini & Mr. Aakash Mittal',
  inviteText: 'You to join us in the wedding celebrations of',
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
  hashtag: '#abkan',
  weather: 'It will be mostly sunny with temperature reaching up to 28 degrees at the venue',
  hotelRecommendation: 'We recommend the nearby hotel called Bhola Bhawan near the venue',
  parking: 'Valet parking for all our guests will be available at the venue',
  whatsappNumber: '91XXXXXXXXXX',
  instagramUrl: 'https://www.instagram.com/',
  countdownTarget: new Date('2026-03-09T18:00:00+05:30'),
  copyrightText: '© Missing Piece 2025',
}
