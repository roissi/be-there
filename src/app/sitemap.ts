import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { languages, studyLanguages } from '@/lib/site';
import { studySlugs } from '@/lib/studies';

export default function sitemap(): MetadataRoute.Sitemap {
  return [languages, ...studySlugs.map(studyLanguages)].flatMap((urls) =>
    routing.locales.map((locale) => ({
      url: urls[locale],
      alternates: { languages: urls },
    }))
  );
}
