import { useWedding } from '../../../context/WeddingContext';

export function useSouthIndianData() {
  const { config } = useWedding();
  const si = config.southIndian;
  const countdownTarget = new Date(`${config.date}T${config.ceremonyTime}+05:30`);

  return {
    groomName: config.groom,
    brideName: config.bride,
    groomParents: config.groomParents,
    brideParents: config.brideParents,
    weddingDate: config.date,
    weddingCity: config.city,
    weddingState: config.state,
    venues: config.venues,
    timeline: config.timeline,
    loveStory: config.loveStory,
    dresscode: config.dresscode,
    colorPalette: si.colorPalette,
    customPrimaryColor: si.customPrimaryColor,
    customSecondaryColor: si.customSecondaryColor,
    customAccentColor: si.customAccentColor,
    motif: si.motif,
    shloka: si.shloka,
    subEventsDays: si.subEventsDays,
    hashtag: si.hashtag,
    instagramUrl: si.instagramUrl,
    copyrightText: si.copyrightText,
    events: si.events,
    countdownTarget,
  };
}
