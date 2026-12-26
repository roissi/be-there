'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { useLocale } from 'next-intl';
import s from './portfolio.module.css';

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function LocaleToggle({ href }: { href?: string }) {
  const locale = useLocale();
  const nextLocale = locale === 'fr' ? 'en' : 'fr';
  const label =
    nextLocale === 'fr' ? 'FR · Passer en français' : 'EN · Switch to English';

  return (
    <a
      href={href ?? `/${nextLocale}`}
      hrefLang={nextLocale}
      lang={nextLocale}
      onClick={(event) => {
        event.currentTarget.hash = window.location.hash;
      }}
      className={s.locale}
      aria-label={label}
      title={nextLocale === 'fr' ? 'FR' : 'EN'}
    >
      {nextLocale.toUpperCase()}
    </a>
  );
}

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className={s.sectionHeading}>
        <p>{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

export function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn(s.reveal, className)}>{children}</div>;
}

export function Pill({ children }: { children: ReactNode }) {
  return <span className={s.tag}>{children}</span>;
}

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn(s.card, className)}>{children}</div>;
}

export function PrimaryButton({
  href,
  icon,
  children,
}: {
  href: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={s.primary}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {icon}
      {children}
    </Link>
  );
}

export function GhostButton({
  href,
  icon,
  children,
}: {
  href: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={s.secondary}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {icon}
      {children}
    </Link>
  );
}
