import { fallbackLocale, isLocale, type Locale } from '../i18n/config';

export const demoOrigin = 'https://clogfather.jupiterthewarlock.com';
const regions: Record<Locale, string> = {
  'zh-CN': 'zh', 'zh-TW': 'zh-tw', 'en-US': 'en', 'ja-JP': 'ja',
};

function demoRegion(locale: string) {
  return regions[isLocale(locale) ? locale : fallbackLocale];
}

export function sewerKingDemo(locale: string) {
  return `${demoOrigin}/${demoRegion(locale)}/`;
}

// Both Chinese editions use the same official capsule.
export function sewerKingArtwork(locale: string) {
  const region = demoRegion(locale);
  return `/images/games/clogfather-${region === 'zh-tw' ? 'zh' : region}.jpg`;
}
