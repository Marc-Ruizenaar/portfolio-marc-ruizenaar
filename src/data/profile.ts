export const PROOF = [
  { value: '€1M+', label: 'ARR in the current book' },
  { value: '20+', label: 'key accounts' },
  { value: '18%', label: 'upsell across that book' },
  { value: '95%+', label: 'retention at Cursor' },
] as const;

export const ABOUT_TAGS = [
  'Onboarding',
  'Adoption',
  'QBRs',
  'Renewals',
  'Expansion',
  'HubSpot',
  'Salesforce',
  'Magento 2',
] as const;

export type AccountPoint = {
  figure: string;
  text: string;
};

export type Account = {
  num: string;
  company: string;
  meta: string;
  lead: string;
  points: AccountPoint[];
};

export const ACCOUNTS: Account[] = [
  {
    num: '01',
    company: 'Happy Horizon',
    meta: 'Technical Customer Success Manager · Sep 2025 — now',
    lead: 'Some of the largest Dutch retailers, on e-commerce platforms that have been custom-built for years. I stay in contact with the stakeholders, scope the next piece of work, and make sure it gets used.',
    points: [
      {
        figure: '€1M+',
        text: 'ARR across 20+ key accounts. Onboarding, adoption, retention, and growth of the platform.',
      },
      {
        figure: '18%',
        text: 'Upsell from feature work scoped with the people who own the commercial number.',
      },
      {
        figure: '4 stacks',
        text: 'Adoption on live headless React / Next.js, Magento 2, Hyvä, and Shopify builds.',
      },
    ],
  },
  {
    num: '02',
    company: 'Cursor',
    meta: 'Customer Success Manager · Mar 2024 — Sep 2025',
    lead: 'Primary contact for digital agencies in the Benelux. The job was to take a pilot and turn it into the way a team writes software.',
    points: [
      {
        figure: '€500K+',
        text: 'ARR across 30+ agencies and 1,000+ developer seats.',
      },
      {
        figure: '40%',
        text: 'Seat expansion through hands-on onboarding and AI coding workshops.',
      },
      {
        figure: '95%+',
        text: 'Account retention, with 85%+ of seats active. Kept there with regular feedback roundtables.',
      },
    ],
  },
  {
    num: '03',
    company: 'Marketing Hunters',
    meta: 'Owner · 2015 — Aug 2023',
    lead: 'Nine years as the person the client called. The practice started as freelance design and became a 10-person agency of developers, designers, and sales.',
    points: [
      {
        figure: '9 yrs',
        text: 'Lead, scope, expectations, delivery, tickets, and the follow-up after go-live.',
      },
      {
        figure: '10',
        text: 'People at the peak, including a 4-developer team and a 2-person sales team.',
      },
      {
        figure: '2023',
        text: 'Sold my shares, then spent the next stretch on AI and retrieval-augmented generation.',
      },
    ],
  },
];

export const PRACTICES = [
  {
    num: '01',
    title: 'Onboarding',
    text: 'A written plan with an owner and a date the team is actually using the product. The first stretch decides whether the account becomes a habit.',
  },
  {
    num: '02',
    title: 'Adoption',
    text: 'I watch the workflows the account bought the product for, and I treat real usage as the health score.',
  },
  {
    num: '03',
    title: 'QBRs',
    text: 'Once a quarter we name what changed in the business, what the product did about it, and what we commit to next. The notes have to be useful to someone who missed the meeting.',
  },
  {
    num: '04',
    title: 'Expansion',
    text: 'New revenue starts from a problem the account already feels. That is the 18% upsell on the Happy Horizon book, and the 40% seat growth at Cursor.',
  },
] as const;

export type Role = {
  title: string;
  period: string;
  company?: string;
  summary?: string;
  points?: string[];
};

export const ROLES: Role[] = [
  {
    title: 'Technical Customer Success Manager',
    period: 'Sep 2025 — now',
    company: 'Happy Horizon · Remote',
    summary:
      'Customer success for some of the Netherlands’ largest retailers. I own the relationship, the next scope of work, and whether the platform is still earning its place.',
    points: [
      'Book of 20+ key accounts, above €1M ARR.',
      '18% upsell from feature work scoped with enterprise stakeholders.',
      'Adoption across headless React / Next.js, Magento 2, Hyvä, and Shopify.',
    ],
  },
  {
    title: 'Hackathon Organizer · Co-Founder',
    period: 'Jun 2025 — May 2026',
    company: 'Triverra · Amsterdam',
    summary:
      'Built a hackathon company from scratch. Companies brought real problems. Developers and creatives worked them in the room.',
    points: [
      'Owned the partnership side: AWS, Google, Miro, PostNL, and OutSystems.',
      'Sponsor negotiations, commercial coordination, and brand presence through each event.',
      'Built small AI tools for the operational work we kept repeating.',
    ],
  },
  {
    title: 'Customer Success Manager',
    period: 'Mar 2024 — Sep 2025',
    company: 'Cursor · Remote',
    summary:
      'Customer success for digital agencies in the Benelux. I was the technical and commercial contact for the account.',
    points: [
      '€500K+ ARR across 30+ agencies and 1,000+ developer seats.',
      '40% seat expansion, from pilot to daily use, through onboarding and workshops.',
      '95%+ retention and 85%+ active seats, held with feedback roundtables.',
    ],
  },
  {
    title: 'Independent study',
    period: 'Aug 2023 — Mar 2024',
    summary:
      'After the share sale I spent this stretch on retrieval-augmented generation, then took the work into hackathons in Sweden, Denmark, and the Netherlands. Six top-4 finishes.',
  },
  {
    title: 'Owner',
    period: '2015 — Aug 2023',
    company: 'Marketing Hunters · Gouda',
    summary:
      'Grew a solo design practice into a 10-person agency and stayed the main client contact the whole way.',
    points: [
      'Full commercial cycle with a 2-person sales team, from lead to post-project follow-up.',
      'Led a 4-developer team: reviews, quality, and a structure the next project could reuse.',
      'Ran day-to-day operations and the finances through the sale of my shares.',
    ],
  },
  {
    title: 'Content Creator',
    period: 'Dec 2017 — Nov 2018',
    company: 'VVD · The Hague',
    summary:
      'Campaign assets for the March 2018 municipal elections. The banner campaign I made was seen 52+ million times.',
  },
];

export const EDUCATION = [
  {
    title: 'Upskill — Frontend Developer',
    period: '2024',
    company: 'Hyper Island',
  },
  {
    title: 'Packaging / Graphic Designer',
    period: '2017',
    company: 'Grafisch Lyceum Rotterdam',
  },
] as const;

export const SKILL_GROUPS = [
  {
    title: 'Customer success',
    text: 'Onboarding, adoption, success plans, QBRs, health scores, renewals, upsell and expansion, churn prevention, stakeholder management',
  },
  {
    title: 'Tools',
    text: 'HubSpot, Salesforce, Zendesk, Jira, Slack, Notion, Google Workspace',
  },
  {
    title: 'Technical',
    text: 'Magento 2, Hyvä, Shopify, WooCommerce, React / Next.js, AI tooling (Cursor, RAG)',
  },
  {
    title: 'Languages',
    text: 'Dutch — Native · English — Advanced · Spanish — A1',
  },
] as const;
