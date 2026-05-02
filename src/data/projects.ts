export type Project = {
  slug: string;
  num: string;
  title: string;
  summary: string;
  tech: string;
  liveUrl: string | null;
};

export const PROJECTS: Project[] = [
  {
    slug: 'un-order',
    num: '01',
    title: 'Un-Order',
    summary:
      'A WooCommerce plugin that adds a compliant EU right of withdrawal flow to your store.',
    tech: 'WooCommerce · PHP',
    liveUrl: 'https://www.un-order.com/',
  },
  {
    slug: 'meet-sammy',
    num: '02',
    title: 'Meet-Sammy',
    summary:
      'A platform for artists to showcase their work and connect with fans.',
    tech: 'Next.js · Supabase',
    liveUrl: 'https://meet-sammy.com/',
  },
  {
    slug: 'terms-scanners',
    num: '03',
    title: 'Terms Scanners',
    summary:
      'A Chrome extension that scans terms and conditions for compliance with GDPR and other privacy laws.',
    tech: 'Chrome Extension · TypeScript',
    liveUrl: 'https://www.termsscanner.com/',
  },
];
