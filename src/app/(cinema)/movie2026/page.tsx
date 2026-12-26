import localFont from 'next/font/local';
import { Gallery } from './gallery';

const anton = localFont({ src: './Anton.ttf', variable: '--anton' });
const title = 'Mon top ciné 2026 | Cyril De Graeve';
const description =
  'Mes dix films préférés de 2026, et cinq de plus pour prolonger la séance.';
const images = [
  {
    url: '/movies/2026/top-cine-2026.jpg',
    width: 1200,
    height: 630,
    type: 'image/jpeg',
    alt: 'Mon top ciné 2026 par Cyril De Graeve, avec les cinq premières affiches du classement.',
  },
];

export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    images,
    url: '/movie2026',
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Cyril De Graeve',
  },
  twitter: { card: 'summary_large_image', title, description, images },
};

export default function Movie2026() {
  return (
    <div lang="fr" className={anton.variable}>
      <Gallery />
    </div>
  );
}
