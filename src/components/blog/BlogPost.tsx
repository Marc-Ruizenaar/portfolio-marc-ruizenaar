'use client';

import Link from 'next/link';
import type { Post, PostContentBlock } from '@/data/posts';
import { formatPostDate } from '@/data/posts';
import { PortfolioShell } from '@/components/portfolio/PortfolioShell';
import { SiteFooter } from '@/components/portfolio/SiteFooter';
import { PostTabs } from '@/components/blog/PostTabs';
import { PostContactCta } from '@/components/blog/PostContactCta';
import { renderPostText } from '@/components/blog/renderPostText';

type BlogPostProps = {
  post: Post;
};

function renderContentBlock(block: PostContentBlock, index: number) {
  if (block.type === 'blockquote') {
    return (
      <blockquote key={index} className="reveal">
        {renderPostText(block.text)}
      </blockquote>
    );
  }

  return (
    <p key={index} className="reveal">
      {renderPostText(block.text)}
    </p>
  );
}

export function BlogPost({ post }: BlogPostProps) {
  return (
    <PortfolioShell>
      <article className="blog-post-page">
        <div className="blog-post-inner">
          <Link href="/blog" className="post-back reveal">
            ← All posts
          </Link>

          <header className="post-header reveal">
            <h1 className="post-title">{post.title}</h1>
            <div className="post-byline">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.readingTime}</span>
            </div>
          </header>

          <div className="post-content">
            {post.content.map((block, index) => {
              if (block.type === 'h2') {
                return (
                  <h2 key={index} className="reveal">
                    {block.text}
                  </h2>
                );
              }

              if (block.type === 'tabs') {
                return <PostTabs key={index} tabs={block.tabs} />;
              }

              if (block.type === 'contact') {
                return (
                  <PostContactCta
                    key={index}
                    label={block.label}
                    heading={block.heading}
                    text={block.text}
                  />
                );
              }

              return renderContentBlock(block, index);
            })}
          </div>
        </div>
      </article>
      <SiteFooter />
    </PortfolioShell>
  );
}
