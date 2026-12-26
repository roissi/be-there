import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  async redirects() {
    return ['FR', 'EN'].flatMap((lang) =>
      [`/CV_${lang}_CyrilDeGraeve.pdf`, `/TekFile_${lang}.pdf`].map(
        (source) => ({
          source,
          destination: `/Cyril-De-Graeve-CV-${lang}.pdf`,
          permanent: true,
        })
      )
    );
  },
  async headers() {
    return [
      {
        source: '/movies/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
