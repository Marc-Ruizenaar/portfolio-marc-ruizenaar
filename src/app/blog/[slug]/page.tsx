import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BlogPost } from '@/components/blog/BlogPost';
import { JsonLd } from '@/components/JsonLd';
import { getAllPostSlugs, getPostBySlug } from '@/data/posts';
import { AUTHOR, DEFAULT_OG_IMAGE } from '@/lib/site';
import { blogPostingJsonLd } from '@/lib/structured-data';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: 'Post not found — Marc Ruizenaar' };
  }

  const url = `/blog/${post.slug}`;

  return {
    title: `${post.title} — Marc Ruizenaar`,
    description: post.excerpt,
    authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
    keywords: post.tags,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url,
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: [AUTHOR.name],
      tags: post.tags,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          alt: AUTHOR.name,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <JsonLd data={blogPostingJsonLd(post)} />
      <BlogPost post={post} />
    </>
  );
}
