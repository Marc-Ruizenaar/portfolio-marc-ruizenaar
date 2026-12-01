import type { Post } from '@/data/posts';
import { AUTHOR, SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from '@/lib/site';

type JsonLd = Record<string, unknown>;

function personSchema(): JsonLd {
  return {
    '@type': 'Person',
    name: AUTHOR.name,
    jobTitle: 'Technical Customer Success Manager',
    url: AUTHOR.url,
    email: AUTHOR.email,
    telephone: '+31-6-28672650',
    sameAs: ['https://nl.linkedin.com/in/marcruizenaar'],
  };
}

export function profileJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: `${SITE_NAME} — Technical Customer Success Manager`,
    description: SITE_DESCRIPTION,
    url: AUTHOR.url,
    mainEntity: personSchema(),
  };
}

function publisherSchema(): JsonLd {
  return {
    '@type': 'Person',
    name: AUTHOR.name,
    url: AUTHOR.url,
  };
}

export function blogPostingJsonLd(post: Post): JsonLd {
  const url = absoluteUrl(`/blog/${post.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    author: personSchema(),
    publisher: publisherSchema(),
    image: absoluteUrl('/Marc-Ruizenaar.jpeg'),
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    keywords: post.tags.join(', '),
    inLanguage: 'en-GB',
  };
}

export function blogIndexJsonLd(posts: Post[]): JsonLd {
  const url = absoluteUrl('/blog');

  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${SITE_NAME} — Blog`,
    description:
      'Notes on AI tools, the docs teams trust, and the cost of getting either wrong.',
    url,
    author: personSchema(),
    publisher: publisherSchema(),
    inLanguage: 'en-GB',
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      url: absoluteUrl(`/blog/${post.slug}`),
    })),
  };
}
