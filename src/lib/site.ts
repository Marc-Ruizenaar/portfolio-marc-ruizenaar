export const SITE_NAME = 'Marc Ruizenaar';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'https://marcruizenaar.com');

export const SITE_DESCRIPTION =
  'Technical Customer Success Manager. Onboarding, adoption, renewals, and expansion for e-commerce brands and developer tools. Current book above €1M ARR.';

export const AUTHOR = {
  name: SITE_NAME,
  url: SITE_URL,
  email: 'info@marcruizenaar.com',
} as const;

export const DEFAULT_OG_IMAGE = '/Marc-Ruizenaar.jpeg';

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
