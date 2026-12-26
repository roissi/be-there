// src/app/[locale]/layout.tsx
import type { ReactNode } from 'react';
import { setRequestLocale } from 'next-intl/server';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { notFound } from 'next/navigation';
import { isValidLocale, routing } from '@/i18n/routing';
import s from './portfolio.module.css';
import { SiteDocument } from '../site-document';

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!isValidLocale(locale)) notFound();

  setRequestLocale(locale);

  return (
    <SiteDocument locale={locale}>
      <div
        id="top"
        className={`${s.page} ${GeistSans.variable} ${GeistMono.variable}`}
      >
        {children}
      </div>
    </SiteDocument>
  );
}
