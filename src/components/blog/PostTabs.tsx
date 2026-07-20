'use client';

import { useState } from 'react';
import type { PostContentBlock } from '@/data/posts';
import { renderPostText } from '@/components/blog/renderPostText';

type Tab = {
  id: string;
  label: string;
  content: PostContentBlock[];
};

type PostTabsProps = {
  tabs: Tab[];
};

function renderBlock(block: PostContentBlock, index: number) {
  if (block.type === 'blockquote') {
    return (
      <blockquote key={index}>
        {renderPostText(block.text)}
      </blockquote>
    );
  }

  return (
    <p key={index}>
      {renderPostText(block.text)}
    </p>
  );
}

export function PostTabs({ tabs }: PostTabsProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? '');

  if (tabs.length === 0) {
    return null;
  }

  const activeTab = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <div className="post-tabs reveal">
      <div className="post-tab-list" role="tablist" aria-label="Skill breakdown">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              className={`post-tab${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        className="post-tab-panel"
        role="tabpanel"
        id={`panel-${activeTab.id}`}
        aria-labelledby={`tab-${activeTab.id}`}
      >
        {activeTab.content.map((block, index) => renderBlock(block, index))}
      </div>
    </div>
  );
}
