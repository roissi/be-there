export const PROFILE_IMAGE = '/000001.JPG';
export const CONTACT_EMAIL = 'contact@cyrildegraeve.dev';
export const profiles = {
  linkedIn: 'https://www.linkedin.com/in/cyril-de-graeve/',
  github: 'https://github.com/roissi',
  malt: 'https://www.malt.fr/profile/cyrildegraeve',
  x: 'https://x.com/roissi',
};

export function cvPath(locale: string) {
  return `/Cyril-De-Graeve-CV-${locale.toUpperCase()}.pdf`;
}
