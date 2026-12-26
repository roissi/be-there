import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from 'next-intl/server';
import { isValidLocale } from '@/i18n/routing';
import { pageMetadata } from '@/lib/site';
import HomePage from './home';
import { profileData } from './profile-data';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata(locale, t('title'), t('description'));
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  setRequestLocale(locale);
  const profile = await profileData(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profile).replace(/</g, '\\u003c'),
        }}
      />
      <NextIntlClientProvider
        locale={locale}
        messages={await getMessages({ locale })}
      >
        <HomePage />
      </NextIntlClientProvider>
    </>
  );
}
