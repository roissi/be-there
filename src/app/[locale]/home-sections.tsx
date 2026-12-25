'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import ThemeToggle from '@/components/theme-toggle';
import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Download,
  Github,
  Plus,
  Minus,
  ArrowUp,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ArrowDown,
} from 'lucide-react';
import type { CaseStudy, Experience, HeroStat, SkillGroup } from './home-types';
import {
  Card,
  GhostButton,
  LocaleToggle,
  Pill,
  PrimaryButton,
  Reveal,
  Section,
} from './home-ui';

import { useLocale, useTranslations } from 'next-intl';
import { ProjectPreview } from './project-preview';
import s from './portfolio.module.css';

const profileImage = '/000001.JPG';

export function TopBar({
  nav,
}: {
  nav: {
    sections: string;
    experiences: string;
    skills: string;
    caseStudies: string;
    contact: string;
  };
}) {
  const [active, setActive] = useState('');
  const backLabel = useTranslations('nav')('backToTop');
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    function updateSection() {
      const bottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const section = sections
        .filter((el) => el.getBoundingClientRect().top <= 110)
        .pop();
      setActive(bottom ? '#contact' : section ? '#' + section.id : '');
    }
    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    return () => {
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
    };
  }, []);
  const mobileMenu = useRef<HTMLDetailsElement>(null);
  const mobileSummary = useRef<HTMLElement>(null);

  useEffect(() => {
    function closeOnOutsideClick(event: MouseEvent) {
      const menu = mobileMenu.current;

      if (menu?.open && !event.composedPath().includes(menu)) {
        menu.open = false;
      }
    }

    document.addEventListener('click', closeOnOutsideClick, true);
    return () =>
      document.removeEventListener('click', closeOnOutsideClick, true);
  }, []);

  const links = [
    { href: '#case-studies', label: nav.caseStudies },
    { href: '#experiences', label: nav.experiences },
    { href: '#competences', label: nav.skills },
    { href: '#contact', label: nav.contact },
  ];

  return (
    <>
      <header className={s.header}>
        <div className={s.bar}>
          <a href="#top" className={s.brand}>
            <svg
              width="76"
              height="32"
              viewBox="0 0 76 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="4.5"
              aria-hidden="true"
            >
              <path d="M17 10.5a8.5 8.5 0 1 0 0 11" />
              <path d="M22 7.5h6a8.5 8.5 0 0 1 0 17h-6z" />
              <path d="M56.5 10.5A8.5 8.5 0 1 0 57 21v-4h-7" />
              <path d="M73 2 62 30" stroke="var(--green)" />
            </svg>
            <span>Cyril De Graeve</span>
          </a>
          <nav
            aria-label={nav.sections}
            className="hidden items-center gap-6 text-sm text-neutral-600 dark:text-neutral-300 lg:flex"
          >
            {links.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                aria-current={active === href ? 'location' : undefined}
                className="hover:text-neutral-900 dark:hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className={s.tools}>
            <details
              ref={mobileMenu}
              className="group lg:hidden"
              onKeyDown={(event) => {
                if (event.key === 'Escape' && mobileMenu.current?.open) {
                  mobileMenu.current.open = false;
                  mobileSummary.current?.focus();
                }
              }}
            >
              <summary
                ref={mobileSummary}
                className="flex min-h-11 cursor-pointer list-none items-center gap-1 rounded-full px-2 text-sm font-medium [&::-webkit-details-marker]:hidden"
              >
                {nav.sections}
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 group-open:rotate-180"
                />
              </summary>
              <nav
                aria-label={nav.sections}
                className="absolute inset-x-4 top-full rounded-xl border border-neutral-200 bg-white p-2 shadow-lg dark:border-neutral-700 dark:bg-neutral-900 sm:left-auto sm:right-6 sm:min-w-52"
              >
                {links.map(({ href, label }) => (
                  <a
                    key={href}
                    href={href}
                    aria-current={active === href ? 'location' : undefined}
                    className="flex min-h-11 items-center rounded-lg px-3 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800"
                    onClick={() => {
                      if (mobileMenu.current) mobileMenu.current.open = false;
                    }}
                  >
                    {label}
                  </a>
                ))}
                <div className="mt-1 flex border-t border-neutral-200 pt-1 dark:border-neutral-700 sm:hidden">
                  <a
                    href="https://www.linkedin.com/in/cyril-de-graeve/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center rounded-lg px-3 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/roissi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-11 items-center rounded-lg px-3 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  >
                    GitHub
                  </a>
                </div>
              </nav>
            </details>
            <LocaleToggle />
            <ThemeToggle />
            <a
              href="https://www.linkedin.com/in/cyril-de-graeve/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full p-2 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white sm:inline-flex"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/roissi"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full p-2 text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white sm:inline-flex"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>
      </header>
      {active && (
        <a
          href="#top"
          className={s.backTop}
          aria-label={backLabel}
          title={backLabel}
        >
          <ArrowUp size={20} aria-hidden />
        </a>
      )}
    </>
  );
}

export function HeroSection({
  headline,
  emphasis,
  stack,
  lead,
  ctaPrimary,
  ctaSecondary,
  availability,
  remote,
  stats,
}: {
  headline: string;
  emphasis: string;
  stack: string;
  lead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  availability: string;
  remote: string;
  stats: HeroStat[];
}) {
  const locale = useLocale();
  const t = useTranslations('contactCard');
  return (
    <>
      <div className={s.hero}>
        <div className={s.intro}>
          <p className={s.available}>{availability}</p>
          <h1>
            {headline}
            <br />
            <span>{emphasis}</span>
          </h1>
          <p className={s.stack}>{stack}</p>
          <p className={s.lead}>{lead}</p>
          <div className={s.actions}>
            <PrimaryButton
              href="https://calendly.com/cyrildegraeve/30min"
              icon={<Calendar size={17} />}
            >
              {ctaPrimary}
            </PrimaryButton>
            <GhostButton href="#case-studies" icon={<ArrowDown size={17} />}>
              {ctaSecondary}
            </GhostButton>
          </div>
        </div>
        <div className={s.profile}>
          <div className={s.portrait}>
            <Image
              src={profileImage}
              alt="Cyril De Graeve"
              width={664}
              height={755}
              sizes="(max-width: 760px) 96px, 360px"
              priority
            />
          </div>
          <address className={s.details}>
            <span>
              <MapPin size={16} />
              {remote}
            </span>
            <a href="mailto:contact@cyrildegraeve.dev">
              <Mail size={16} />
              contact@cyrildegraeve.dev
            </a>
            <a href="tel:+33676045431">
              <Phone size={16} />
              06 76 04 54 31
            </a>
            <a
              className={s.cv}
              href={`/Cyril-De-Graeve-CV-${locale.toUpperCase()}.pdf`}
              download
              hrefLang={locale}
              type="application/pdf"
            >
              <Download size={16} aria-hidden />
              {t('downloadCV')}
              <small>PDF</small>
            </a>
          </address>
        </div>
      </div>
      <dl className={s.stats}>
        {stats.map((stat) => (
          <div key={stat.v}>
            <dt>{stat.v}</dt>
            <dd>{stat.k}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export function ExperiencesSection({
  eyebrow,
  title,
  experiences,
  onStudy,
}: {
  eyebrow: string;
  title: string;
  experiences: Experience[];
  onStudy: (slug: string, link: HTMLAnchorElement) => void;
}) {
  const t = useTranslations('timeline');
  const limit = 5;
  const [expanded, setExpanded] = useState(false);
  const firstExtra = useRef<HTMLElement>(null);
  const moreButton = useRef<HTMLButtonElement>(null);

  function toggleList() {
    setExpanded(!expanded);
    requestAnimationFrame(() => {
      const target = expanded ? moreButton.current : firstExtra.current;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'nearest' });
    });
  }

  return (
    <Section id="experiences" eyebrow={eyebrow} title={title}>
      <ol className={s.timeline} id="experience-list">
        {experiences.map((xp, index) => (
          <li key={xp.org + xp.period} hidden={!expanded && index >= limit}>
            <details className={s.mission}>
              <summary ref={index === limit ? firstExtra : undefined}>
                <span className={s.date}>{xp.period}</span>
                <span className={s.job}>
                  <strong>{xp.org}</strong>
                  <span>{xp.title}</span>
                </span>
                <Plus size={20} aria-hidden />
                <Minus size={20} aria-hidden />
                <span className={s.toolsList}>
                  {xp.tech.slice(0, 4).join(' · ')}
                </span>
              </summary>
              <div className={s.missionBody}>
                <ul>
                  {xp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {xp.tech.slice(4).map((tech) => (
                    <Pill key={tech}>{tech}</Pill>
                  ))}
                </div>
              </div>
            </details>
            {(xp.study || xp.link) && (
              <div className={s.missionLinks}>
                {xp.study && (
                  <a
                    href={'#' + xp.study}
                    onClick={(event) => {
                      if (
                        event.metaKey ||
                        event.ctrlKey ||
                        event.shiftKey ||
                        event.altKey
                      )
                        return;
                      if (!xp.study) return;
                      onStudy(xp.study, event.currentTarget);
                      const details = document
                        .getElementById(xp.study)
                        ?.querySelector('details');
                      if (details) details.open = true;
                    }}
                  >
                    <ArrowUp size={15} aria-hidden />
                    {t('study')}
                  </a>
                )}
                {xp.link && (
                  <a
                    href={xp.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {xp.link.label}
                    <ArrowUpRight size={15} aria-hidden />
                  </a>
                )}
              </div>
            )}
          </li>
        ))}
      </ol>
      {experiences.length > limit && (
        <button
          className={s.more}
          ref={moreButton}
          onClick={toggleList}
          aria-expanded={expanded}
          aria-controls="experience-list"
        >
          {expanded
            ? t('less', { count: limit })
            : t('more', { count: experiences.length - limit })}
          <ChevronDown size={18} aria-hidden />
        </button>
      )}
    </Section>
  );
}

export function SkillsSection({
  eyebrow,
  title,
  groups,
}: {
  eyebrow: string;
  title: string;
  groups: SkillGroup[];
}) {
  return (
    <Section id="competences" eyebrow={eyebrow} title={title}>
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((g) => (
          <Reveal key={g.title}>
            <Card>
              <div className="text-sm font-semibold">{g.title}</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <Pill key={it}>{it}</Pill>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function CaseStudiesSection({
  eyebrow,
  title,
  viewLabel,
  columnContext,
  columnDeliverables,
  columnOutcome,
  caseStudies,
  returnSlug,
  onReturn,
}: {
  eyebrow: string;
  title: string;
  viewLabel: string;
  columnContext: string;
  columnDeliverables: string;
  columnOutcome: string;
  caseStudies: CaseStudy[];
  returnSlug?: string;
  onReturn: () => void;
}) {
  const t = useTranslations('caseStudy');
  return (
    <Section id="case-studies" eyebrow={eyebrow} title={title}>
      <div className="grid gap-6">
        {caseStudies.map((cs) => (
          <Reveal key={cs.slug}>
            <article tabIndex={-1} id={cs.slug} className={s.study}>
              <div className={s.studyIntro}>
                <div className={s.studyTitle}>
                  <span className={s.period}>{cs.period}</span>
                  <h3>{cs.name}</h3>
                </div>
                <ProjectPreview slug={cs.slug} name={cs.name} />
                <div className={s.studyText}>
                  <p>{cs.summary}</p>
                  <p className={s.result}>{cs.outcome[0]}</p>
                  <div className="flex flex-wrap gap-2">
                    {cs.tech.slice(0, 4).map((tech) => (
                      <Pill key={tech}>{tech}</Pill>
                    ))}
                  </div>
                </div>
              </div>
              <div className={s.studyActions}>
                {cs.href && (
                  <a
                    href={cs.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={s.external}
                  >
                    {viewLabel}
                    <ArrowUpRight size={16} />
                  </a>
                )}
                <details>
                  <summary>
                    <span>{t('expand')}</span>
                    <span>{t('collapse')}</span>
                    <ChevronDown size={17} aria-hidden />
                  </summary>
                  <div className={s.studyBody}>
                    <h4>{cs.client}</h4>
                    <div className="grid gap-6 md:grid-cols-3">
                      {[
                        { label: columnContext, items: cs.context },
                        { label: columnDeliverables, items: cs.build },
                        { label: columnOutcome, items: cs.outcome.slice(1) },
                      ].map(({ label, items }) => (
                        <div key={label}>
                          <h5>{label}</h5>
                          <ul>
                            {items.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    {cs.tech.length > 4 && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {cs.tech.slice(4).map((tech) => (
                          <Pill key={tech}>{tech}</Pill>
                        ))}
                      </div>
                    )}
                  </div>
                </details>
                {returnSlug === cs.slug && (
                  <button className={s.returnLink} onClick={onReturn}>
                    {t('backToExperience')} <ArrowDown size={16} aria-hidden />
                  </button>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function ContactSection({
  eyebrow,
  title,
  headline,
  lead,
  ctaCalendly,
  ctaEmail,
}: {
  eyebrow: string;
  title: string;
  headline: string;
  lead: string;
  ctaCalendly: string;
  ctaEmail: string;
}) {
  return (
    <Section id="contact" eyebrow={eyebrow} title={title}>
      <Reveal>
        <Card className="sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-lg font-semibold tracking-tight">
                {headline}
              </div>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                {lead}
              </p>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-200">
                  <Mail className="h-4 w-4" /> contact@cyrildegraeve.dev
                </div>
                <div className="flex items-center gap-2 text-neutral-700 dark:text-neutral-200">
                  <Phone className="h-4 w-4" /> 06 76 04 54 31
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <PrimaryButton
                href="https://calendly.com/cyrildegraeve/30min"
                icon={<Calendar className="h-4 w-4" />}
              >
                {ctaCalendly}
              </PrimaryButton>
              <GhostButton
                href="mailto:contact@cyrildegraeve.dev"
                icon={<Mail className="h-4 w-4" />}
              >
                {ctaEmail}
              </GhostButton>
            </div>
          </div>
        </Card>
      </Reveal>
    </Section>
  );
}
