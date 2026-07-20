import type { ReactNode } from 'react';

type Segment =
  | { type: 'text'; value: string }
  | { type: 'link'; label: string; href: string };

const LINK_PATTERN =
  /\[([^\]]+)\]\((mailto:[^\s)]+|https?:\/\/[^\s)]+|\/[^\s)]+)\)|<a\s+href="([^"]+)"(?:\s+target="_blank")?>([^<]+)<\/a>/g;

function parseSegments(text: string): Segment[] {
  const segments: Segment[] = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const index = match.index ?? 0;

    if (index > lastIndex) {
      segments.push({ type: 'text', value: text.slice(lastIndex, index) });
    }

    if (match[1] && match[2]) {
      segments.push({ type: 'link', label: match[1], href: match[2] });
    } else if (match[3] && match[4]) {
      segments.push({ type: 'link', label: match[4], href: match[3] });
    }

    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return segments.length > 0 ? segments : [{ type: 'text', value: text }];
}

export function renderPostText(text: string): ReactNode {
  return parseSegments(text).map((segment, index) => {
    if (segment.type === 'text') {
      return segment.value;
    }

    const isExternal = segment.href.startsWith('http');

    return (
      <a
        key={`link-${index}-${segment.href}`}
        href={segment.href}
        {...(isExternal
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {segment.label}
      </a>
    );
  });
}
