'use client';

import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import s from './portfolio.module.css';
import Script from 'next/script';
import { useState } from 'react';
import { CodeXml, Network, Rocket, Target } from 'lucide-react';
import { useMessages, useTranslations } from 'next-intl';
import {
  CaseStudiesSection,
  ContactSection,
  ExperiencesSection,
  HeroSection,
  SkillsSection,
  TopBar,
} from './home-sections';
import type { MessagesShape } from './home-types';
import { Section } from './home-ui';

export default function HomePage() {
  const t = useTranslations();
  const [origin, setOrigin] = useState<{
    slug: string;
    link: HTMLAnchorElement;
    offset: number;
  } | null>(null);

  function returnToExperience() {
    if (!origin) return;
    const { link, offset } = origin;
    setOrigin(null);
    requestAnimationFrame(() => {
      const target = link.getClientRects().length
        ? link
        : document.getElementById('experiences');
      if (!target) return;
      const y =
        target === link
          ? Math.max(90, Math.min(offset, window.innerHeight - 60))
          : 96;
      window.history.replaceState(window.history.state, '', '#experiences');
      target.focus({ preventScroll: true });
      window.scrollBy({ top: target.getBoundingClientRect().top - y });
    });
  }
  const stack = t('hero.stack');
  const technologies = stack.split(' · ');
  const messages = useMessages() as unknown as MessagesShape;

  const experiences = messages.experiences ?? [];
  const caseStudies = messages.caseStudies ?? [];
  const skillGroups = messages.skillGroups ?? [];
  const heroStats = messages.hero.stats.map((stat, index) => ({
    ...stat,
    k: t(`hero.stats.${index}.k`, { count: experiences.length }),
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Cyril De Graeve',
    jobTitle: 'Développeur Fullstack JavaScript (React / Next.js / Node)',
    url: 'https://bethere.cyrildegraeve.dev',
    sameAs: [
      'https://www.linkedin.com/in/cyril-de-graeve/',
      'https://github.com/roissi',
      'https://x.com/roissi',
    ],
  };

  return (
    <>
      <Script
        id="jsonld-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div
        id="top"
        className={`${s.page} ${GeistSans.variable} ${GeistMono.variable}`}
      >
        <TopBar
          nav={{
            sections: t('nav.sections'),
            experiences: t('nav.experiences'),
            skills: t('nav.skills'),
            caseStudies: t('nav.caseStudies'),
            contact: t('nav.contact'),
          }}
        />

        <main className={s.wrap}>
          <HeroSection
            headline={t('hero.headline')}
            emphasis={t('hero.emphasis')}
            stack={stack}
            lead={t('hero.lead')}
            ctaPrimary={t('hero.ctaPrimary')}
            ctaSecondary={t('hero.ctaSecondary')}
            availability={t('contactCard.pillAvailability')}
            remote={t('contactCard.pillRemote')}
            stats={heroStats}
          />

          <div className="mt-12 space-y-20 sm:mt-16">
            <CaseStudiesSection
              eyebrow={t('sections.caseStudies.eyebrow')}
              title={t('sections.caseStudies.title')}
              viewLabel={t('caseStudy.view')}
              columnContext={t('caseStudy.columns.context')}
              columnDeliverables={t('caseStudy.columns.deliverables')}
              columnOutcome={t('caseStudy.columns.outcome')}
              caseStudies={caseStudies}
              returnSlug={origin?.slug}
              onReturn={returnToExperience}
            />

            <ExperiencesSection
              eyebrow={t('sections.experiences.eyebrow')}
              title={t('sections.experiences.title')}
              experiences={experiences}
              onStudy={(slug, link) =>
                setOrigin({
                  slug,
                  link,
                  offset: link.getBoundingClientRect().top,
                })
              }
            />

            <SkillsSection
              eyebrow={t('sections.skills.eyebrow')}
              title={t('sections.skills.title')}
              groups={skillGroups}
            />

            <Section
              id="methode"
              eyebrow={t('method.eyebrow')}
              title={t('method.title')}
            >
              <ol className={s.method}>
                {[
                  { step: 'scope', Icon: Target },
                  { step: 'design', Icon: Network },
                  { step: 'build', Icon: CodeXml },
                  { step: 'launch', Icon: Rocket },
                ].map(({ step, Icon }) => (
                  <li key={step}>
                    <h3>
                      <Icon size={20} strokeWidth={1.75} aria-hidden />
                      {t(`method.${step}.title`)}
                    </h3>
                    <p>{t(`method.${step}.description`)}</p>
                  </li>
                ))}
              </ol>
            </Section>

            <ContactSection
              eyebrow={t('sections.contact.eyebrow')}
              title={t('sections.contact.title')}
              headline={t('contactSection.headline')}
              lead={t('contactSection.lead')}
              ctaCalendly={t('contactSection.ctaCalendly')}
              ctaEmail={t('contactSection.ctaEmail')}
            />

            <footer className={s.footer}>
              <span>{t('footer', { year: new Date().getFullYear() })}</span>
              <span className={s.footerStack}>
                <span>{technologies.slice(0, 3).join(' · ')}</span>
                <span>{technologies.slice(3).join(' · ')}</span>
              </span>
              <span>Paris / France</span>
            </footer>
          </div>
        </main>
      </div>
    </>
  );
}
