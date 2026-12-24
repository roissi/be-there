import localFont from 'next/font/local';
import { Gallery } from './gallery';

const anton = localFont({ src: './Anton.ttf', variable: '--anton' });
const title = 'Mon top ciné 2026 | Cyril De Graeve';
const description =
  'Mes dix films préférés de 2026, et cinq de plus pour prolonger la séance.';
const images = ['/movies/2026/gradiva.jpg'];

export const metadata = {
  title,
  description,
  openGraph: { title, description, images, locale: 'fr_FR' },
  twitter: { card: 'summary_large_image', title, description, images },
};

export default function Movie2026() {
  return (
    <div lang="fr" className={anton.variable}>
      <Gallery />
    </div>
  );
}
