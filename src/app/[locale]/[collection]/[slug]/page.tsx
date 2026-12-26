import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Mail,
} from 'lucide-react';
import ThemeToggle from '@/components/theme-toggle';
import { isValidLocale } from '@/i18n/routing';
import { CONTACT_EMAIL, cvPath } from '@/lib/profile';
import {
  hasArticle,
  studyCollection,
  studyPath,
  studySlugs,
} from '@/lib/studies';
import {
  languages,
  pageMetadata,
  PERSON_ID,
  SITE_NAME,
  SITE_URL,
  studyLanguages,
} from '@/lib/site';
import { Brand } from '../../brand';
import type { CaseStudy } from '../../home-types';
import { LocaleToggle } from '../../home-ui';
import { ProjectPreview } from '../../project-preview';
import base from '../../portfolio.module.css';
import { articles, labels } from './articles';
import s from './study.module.css';

type Params = { locale: string; collection: string; slug: string };
type Props = { params: Promise<Params> };

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;
  if (!isValidLocale(locale)) return [];
  return studySlugs.map((slug) => ({
    collection: studyCollection[locale],
    slug,
  }));
}

function resolveArticle({ locale, collection, slug }: Params) {
  if (
    !isValidLocale(locale) ||
    collection !== studyCollection[locale] ||
    !hasArticle(slug)
  ) {
    notFound();
  }
  return { locale, slug, article: articles[locale][slug] };
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug, article } = resolveArticle(await params);
  return pageMetadata(
    locale,
    article.title + ' | ' + SITE_NAME,
    article.description,
    slug
  );
}

export default async function StudyPage({ params }: Props) {
  const { locale, slug, article } = resolveArticle(await params);
  setRequestLocale(locale);
  const t = await getTranslations({ locale });
  const ui = labels[locale];
  const cards: CaseStudy[] = t.raw('caseStudies');
  const card = cards.find((entry) => entry.slug === slug);
  if (!card) notFound();
  const next = studySlugs[(studySlugs.indexOf(slug) + 1) % studySlugs.length];
  const home = '/' + locale;
  const url = studyLanguages(slug)[locale];
  const crumbs = [
    { name: SITE_NAME, href: home },
    { name: t('sections.caseStudies.title'), href: home + '#case-studies' },
    { name: card.name, href: studyPath(locale, slug) },
  ];
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': url,
        url,
        inLanguage: locale,
        headline: article.headline.join(' '),
        description: article.description,
        image: SITE_URL + '/projects/' + slug + '-desktop.webp',
        author: {
          '@type': 'Person',
          '@id': PERSON_ID,
          name: SITE_NAME,
          url: languages[locale],
        },
        isPartOf: {
          '@type': 'WebSite',
          '@id': SITE_URL + '/#website',
          url: SITE_URL + '/',
          name: SITE_NAME,
        },
        articleSection: article.sections.map((section) => section.title),
        about: { '@type': 'Thing', name: card.name, url: card.href },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, i) => ({
          '@type': 'ListItem',
          name: crumb.name,
          position: i + 1,
          item: SITE_URL + crumb.href,
        })),
      },
    ],
  };

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={{ caseStudy: t.raw('caseStudy') }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(data).replace(/</g, '\\u003c'),
        }}
      />
      <header className={base.header}>
        <div className={base.bar}>
          <Brand href={home} />
          <div className={base.tools}>
            <LocaleToggle
              href={studyPath(locale === 'fr' ? 'en' : 'fr', slug)}
            />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className={base.wrap}>
        <nav className={s.crumbs} aria-label={ui.breadcrumb}>
          {crumbs.map(({ name, href }, i) =>
            i === crumbs.length - 1 ? (
              <span key={href} aria-current="page">
                {name}
              </span>
            ) : (
              <a key={href} href={href}>
                {name}
              </a>
            )
          )}
        </nav>

        <article>
          <div className={s.hero}>
            <div>
              <p className={s.kicker}>
                {card.name} · {card.period}
              </p>
              <h1>
                {article.headline[0]} <span>{article.headline[1]}</span>
              </h1>
              <p className={s.lead}>{article.lead}</p>
              <p className={s.byline}>
                {ui.by} <a href={home}>{SITE_NAME}</a>
              </p>
            </div>
            <div className={s.visual}>
              <ProjectPreview name={card.name} slug={slug} priority />
              <div className={s.meta}>
                <span>{article.stack.join(' · ')}</span>
                {(article.demo || card.href) && (
                  <a
                    href={article.demo?.href ?? card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {article.demo?.label ?? t('caseStudy.view')}{' '}
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                )}
              </div>
            </div>
          </div>

          <figure className={s.flow}>
            <figcaption>{article.caption}</figcaption>
            <ol>
              {article.steps.map(([value, detail], i) => (
                <li key={detail}>
                  {i > 0 && <ArrowRight size={20} aria-hidden />}
                  <strong>{value}</strong>
                  {detail}
                </li>
              ))}
            </ol>
          </figure>

          <div className={s.reading}>
            <nav aria-label={ui.contents} className={s.contents}>
              <p className={s.kicker}>{ui.contents}</p>
              {article.sections.map(({ label }, i) => (
                <a key={label} href={'#part-' + (i + 1)}>
                  {label}
                </a>
              ))}
              <a href={home + '#' + slug}>
                <ArrowLeft size={16} aria-hidden />
                {ui.back}
              </a>
            </nav>
            <div>
              {article.sections.map(({ title, paragraphs }, i) => (
                <section key={title} id={'part-' + (i + 1)}>
                  <h2>{title}</h2>
                  {paragraphs.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </section>
              ))}
              <div className={base.actions}>
                <a className={base.primary} href={`mailto:${CONTACT_EMAIL}`}>
                  <Mail size={17} aria-hidden />
                  {ui.contact}
                </a>
                <a
                  className={base.secondary}
                  href={cvPath(locale)}
                  hrefLang={locale}
                  type="application/pdf"
                  download
                >
                  <Download size={17} aria-hidden />
                  {t('contactCard.downloadCV')}
                </a>
              </div>
            </div>
          </div>
        </article>
        <footer className={s.end}>
          <a href={home + '#' + slug}>
            <ArrowLeft size={17} aria-hidden />
            {ui.back}
          </a>
          <a href={studyPath(locale, next)}>
            <span>
              <small>{ui.next}</small>
              {cards.find((entry) => entry.slug === next)?.name}
            </span>
            <ArrowRight size={22} aria-hidden />
          </a>
        </footer>
      </main>
    </NextIntlClientProvider>
  );
}
