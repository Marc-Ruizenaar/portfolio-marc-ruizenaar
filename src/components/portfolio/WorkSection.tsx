'use client';

import { PROJECTS } from '@/data/projects';

export function WorkSection() {
  return (
    <section id="work">
      <div className="work-inner">
        <p className="section-label reveal">Work</p>
        <h2
          className="reveal"
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2rem,4vw,3.5rem)',
            marginBottom: 0,
          }}
        >
          Websites I&apos;ve created
        </h2>

        <div className="projects-list">
          {PROJECTS.map((project) =>
            project.liveUrl ? (
              <a
                key={project.slug}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-row reveal"
                aria-label={`${project.title} — opens live site in a new tab`}
              >
                <span className="project-num">{project.num}</span>
                <span className="project-name">{project.title}</span>
                <span className="project-desc">{project.summary}</span>
                <span className="project-tech">{project.tech}</span>
              </a>
            ) : (
              <div key={project.slug} className="project-row reveal">
                <span className="project-num">{project.num}</span>
                <span className="project-name">{project.title}</span>
                <span className="project-desc">{project.summary}</span>
                <span className="project-tech">{project.tech}</span>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
