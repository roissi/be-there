import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { SITE_URL } from '@/lib/site';
import { SiteDocument } from '../site-document';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Mes tops cinéma | Cyril De Graeve',
  robots: { index: false, follow: false, noimageindex: true },
};

export default function CinemaLayout({ children }: { children: ReactNode }) {
  return <SiteDocument locale="fr">{children}</SiteDocument>;
}
