import type { Locale } from '@/i18n/routing';

export const studySlugs = [
  'anne-lamort',
  'hugues-de-bourbon',
  'numero-k',
  'pierre-saunier',
  'assistant-genai',
] as const;
export type StudySlug = (typeof studySlugs)[number];

export function hasArticle(slug: string): slug is StudySlug {
  return studySlugs.some((value) => value === slug);
}

export const studyCollection = {
  fr: 'etudes-de-cas',
  en: 'case-studies',
};

export function studyPath(locale: Locale, slug: StudySlug) {
  return `/${locale}/${studyCollection[locale]}/${slug}`;
}
