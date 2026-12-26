// src/i18n/request.ts
import { getRequestConfig } from 'next-intl/server';
import type { GetRequestConfigParams } from 'next-intl/server';
import { isValidLocale, routing } from './routing';

export default getRequestConfig(
  async ({ requestLocale }: GetRequestConfigParams) => {
    const requested = await requestLocale;

    // Sécurité : fallback si locale absente / invalide
    const locale =
      requested && isValidLocale(requested) ? requested : routing.defaultLocale;

    return {
      locale,
      messages: (await import(`../messages/${locale}.json`)).default,
    };
  }
);
