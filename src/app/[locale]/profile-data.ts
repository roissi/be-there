import { getTranslations } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { CONTACT_EMAIL, cvPath, PROFILE_IMAGE, profiles } from '@/lib/profile';
import { languages, PERSON_ID, SITE_NAME, SITE_URL } from '@/lib/site';
import { hasArticle, studyPath } from '@/lib/studies';
import type { CaseStudy } from './home-types';

// Both portfolios describe the same person, but are separate websites.
const person = { '@id': PERSON_ID };
const services = ['applications', 'ecommerce', 'mvp', 'migration'] as const;
type Service = (typeof services)[number];
const studyTopics: Record<string, Service[]> = {
  'anne-lamort': ['applications', 'migration'],
  'hugues-de-bourbon': ['ecommerce', 'applications'],
  'numero-k': ['mvp', 'ecommerce'],
  'pierre-saunier': ['migration', 'ecommerce'],
  'assistant-genai': ['applications'],
};

function serviceId(service: Service) {
  return SITE_URL + '/#service-' + service;
}

export async function profileData(locale: Locale) {
  const t = await getTranslations({ locale });
  const url = languages[locale];
  const cv = SITE_URL + cvPath(locale);
  const studies: CaseStudy[] = t.raw('caseStudies');

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': url + '#profile',
    url,
    name: t('meta.title'),
    description: t('meta.description'),
    inLanguage: locale,
    isPartOf: {
      '@type': 'WebSite',
      '@id': SITE_URL + '/#website',
      url: SITE_URL + '/',
      name: SITE_NAME,
      inLanguage: routing.locales,
      author: person,
    },
    mainEntity: {
      '@type': 'Person',
      ...person,
      name: SITE_NAME,
      jobTitle: t('meta.jobTitle'),
      description: t('hero.lead'),
      url: 'https://www.cyrildegraeve.dev',
      image: SITE_URL + PROFILE_IMAGE,
      email: CONTACT_EMAIL,
      workLocation: { '@type': 'City', name: 'Paris' },
      knowsLanguage: ['fr', 'en'],
      knowsAbout: t('hero.stack').split(' · '),
      sameAs: Object.values(profiles),
      subjectOf: {
        '@type': 'DigitalDocument',
        '@id': cv,
        url: cv,
        name: 'CV - ' + SITE_NAME,
        inLanguage: locale,
        encodingFormat: 'application/pdf',
      },
      makesOffer: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          '@id': serviceId(service),
          name: t(`meta.services.${service}`),
          provider: person,
        },
      })),
    },
    mentions: {
      '@type': 'ItemList',
      '@id': url + '#case-studies',
      name: t('sections.caseStudies.title'),
      numberOfItems: studies.length,
      itemListElement: studies.map((study, index) => {
        const studyUrl = hasArticle(study.slug)
          ? SITE_URL + studyPath(locale, study.slug)
          : url + '#' + study.slug;
        return {
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'CreativeWork',
            '@id': studyUrl,
            url: studyUrl,
            name: study.name,
            description: study.summary + ' ' + study.outcome[0],
            image: SITE_URL + '/projects/' + study.slug + '-desktop.webp',
            inLanguage: locale,
            author: person,
            about: studyTopics[study.slug]?.map((service) => ({
              '@id': serviceId(service),
            })),
          },
        };
      }),
    },
  };
}
