'use client';

import Link from 'next/link';
import { formatPostDate, getAllPosts } from '@/data/posts';
import { PortfolioShell } from '@/components/portfolio/PortfolioShell';
import { SiteFooter } from '@/components/portfolio/SiteFooter';

export function BlogIndex() {
  return (
    <PortfolioShell>
      <section id="blog" className="blog-page">
        <div className="blog-inner">
          <p className="section-label reveal">Writing</p>
          <h1
            className="blog-heading reveal"
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem,4vw,3.5rem)',
              marginBottom: 0,
            }}
          >
            Notes
          </h1>
          <p className="blog-intro reveal">
            Writing on AI tools, the docs teams trust, and the cost of getting either
            wrong.
          </p>

          <div className="posts-list">
            {getAllPosts().map((post, index) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="post-row reveal"
              >
                <span className="post-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="post-name">{post.title}</span>
                <span className="post-desc">{post.excerpt}</span>
                <span className="post-meta">
                  <span>{formatPostDate(post.date)}</span>
                  <span>{post.readingTime}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </PortfolioShell>
  );
}
