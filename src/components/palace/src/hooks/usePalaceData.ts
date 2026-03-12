import { useWedding } from '../../../../context/WeddingContext';

export function usePalaceData() {
  const { config } = useWedding();
  const p = config.palace;
  const countdownTarget = new Date(`${config.date}T${config.ceremonyTime}+05:30`);

  return {
    groomName: config.groom,
    brideName: config.bride,
    groomParents: config.groomParents,
    brideParents: config.brideParents,
    groomFamilyBlessing: config.groomFamilyBlessing,
    blessing: p.blessing,
    inviteText: p.inviteText,
    hashtag: p.hashtag,
    weather: p.weather,
    hotelRecommendation: p.hotelRecommendation,
    parking: p.parking,
    whatsappNumber: p.whatsappNumber,
    instagramUrl: p.instagramUrl,
    copyrightText: p.copyrightText,
    events: p.events,
    countdownTarget,
  };
}
