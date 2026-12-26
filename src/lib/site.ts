import type { Metadata } from 'next';
import { routing, type Locale } from '@/i18n/routing';
import { studyPath, type StudySlug } from './studies';

export const SITE_URL = 'https://bethere.cyrildegraeve.dev';
export const SITE_NAME = 'Cyril De Graeve';
export const PERSON_ID = 'https://www.cyrildegraeve.dev/#person';

export const languages = {
  en: `${SITE_URL}/en`,
  fr: `${SITE_URL}/fr`,
  'x-default': `${SITE_URL}/${routing.defaultLocale}`,
};

export function studyLanguages(slug: StudySlug) {
  return {
    fr: SITE_URL + studyPath('fr', slug),
    en: SITE_URL + studyPath('en', slug),
    'x-default': SITE_URL + studyPath(routing.defaultLocale, slug),
  };
}

export function pageMetadata(
  locale: Locale,
  title: string,
  description: string,
  study?: StudySlug
): Metadata {
  const alternates = study ? studyLanguages(study) : languages;
  const url = alternates[locale];
  const images = [
    study
      ? {
          url: `/projects/${study}-desktop.webp`,
          width: 1440,
          height: 960,
          type: 'image/webp',
          alt: title,
        }
      : {
          url: `/bethere-${locale}.jpg`,
          width: 1200,
          height: 630,
          type: 'image/jpeg',
          alt: title,
        },
  ];

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    authors: [{ name: SITE_NAME, url: languages[locale] }],
    robots: {
      index: true,
      follow: true,
      googleBot: { 'max-image-preview': 'large' },
    },
    alternates: { canonical: url, languages: alternates },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      images,
      locale: locale === 'fr' ? 'fr_FR' : 'en_GB',
      type: study ? 'article' : 'website',
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
