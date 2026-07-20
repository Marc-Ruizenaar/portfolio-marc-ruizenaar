import type { Metadata } from 'next';
import { BlogIndex } from '@/components/blog/BlogIndex';
import { JsonLd } from '@/components/JsonLd';
import { getAllPosts } from '@/data/posts';
import { AUTHOR, DEFAULT_OG_IMAGE } from '@/lib/site';
import { blogIndexJsonLd } from '@/lib/structured-data';

const BLOG_DESCRIPTION =
  'Notes on frontend development, product decisions, and building useful interfaces.';

export const metadata: Metadata = {
  title: 'Blog — Marc Ruizenaar',
  description: BLOG_DESCRIPTION,
  authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    type: 'website',
    title: 'Blog — Marc Ruizenaar',
    description: BLOG_DESCRIPTION,
    url: '/blog',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: AUTHOR.name,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog — Marc Ruizenaar',
    description: BLOG_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function BlogPage() {
  return (
    <>
      <JsonLd data={blogIndexJsonLd(getAllPosts())} />
      <BlogIndex />
    </>
  );
}
