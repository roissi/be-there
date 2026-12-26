import type { Locale } from '@/i18n/routing';
import type { StudySlug } from '@/lib/studies';
import en from './en.json';
import fr from './fr.json';

type Article = {
  title: string;
  description: string;
  headline: string[];
  lead: string;
  stack: string[];
  demo?: { href: string; label: string };
  caption: string;
  steps: string[][];
  sections: { label: string; title: string; paragraphs: string[] }[];
};

export const articles: Record<Locale, Record<StudySlug, Article>> = { fr, en };

export const labels = {
  fr: {
    breadcrumb: 'Fil d’Ariane',
    contents: 'Dans cette étude',
    contact: 'Parlons de votre projet',
    back: 'Retour à la fiche',
    next: 'Autre étude de cas',
    by: 'Par',
  },
  en: {
    breadcrumb: 'Breadcrumb',
    contents: 'In this case study',
    contact: 'Discuss your project',
    back: 'Back to project overview',
    next: 'Another case study',
    by: 'By',
  },
};
