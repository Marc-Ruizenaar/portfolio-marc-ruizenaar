export function ExperienceSection() {
  return (
    <section id="experience">
      <p className="section-label reveal">Experience</p>
      <h2
        className="reveal"
        style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(2rem,4vw,3.5rem)',
          marginBottom: 0,
        }}
      >
        My experience
      </h2>

      <div className="exp-grid">
        <div className="exp-col reveal">
          <h3>Work</h3>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Hackathon Organizer · Co-Founder</span>
              <span className="exp-period">Sep 2025 — May 2026</span>
            </div>
            <div className="exp-desc">
              Co-founded a hackathon platform connecting companies, developers, and creatives around
              real business challenges. Organized sponsored hackathons with corporate sponsors AWS,
              Google, Miro, PostNL, OutSystems, and Boncode. Managed the relationship with the tech
              community: pre-event communication, on-site support, and post-event follow-up. Led
              strategic partner acquisition from scratch: negotiation, brand activations, and sponsor
              coordination throughout the events. Built AI tools to make the process easier and faster.
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Medior Frontend Developer</span>
              <span className="exp-period">Jan 2025 — now</span>
            </div>
            <div className="exp-company">Happy Horizon</div>
            <div className="exp-desc">
              Developing and maintaining e-commerce platforms for some of the Netherlands&apos; largest
              retailers. Working on large codebases with years of custom functionality, adding and
              improving features while staying in close contact with clients to scope and deliver new
              work.
            </div>
            <div className="exp-subroles">
              <div className="exp-subrole">
                <span className="exp-subrole-title">React / Next.js / Tailwind</span>
                <span className="exp-subrole-company">
                  Headless frontend with Magento 2 as a backend, including custom components and new
                  feature development.
                </span>
              </div>
              <div className="exp-subrole">
                <span className="exp-subrole-title">Magento 2 / Hyvä / PHP / Sass</span>
                <span className="exp-subrole-company">
                  Custom modules, Pagebuilder components, and platform maintenance.
                </span>
              </div>
              <div className="exp-subrole">
                <span className="exp-subrole-title">Shopify / Liquid / JavaScript / Sass</span>
                <span className="exp-subrole-company">Custom theme development.</span>
              </div>
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Cursor Ambassador</span>
              <span className="exp-period">Feb 2025 — now</span>
            </div>
            <div className="exp-company">Cursor</div>
            <div className="exp-desc">
              Organizing events, sharing how teams and developers use Cursor in workflows, providing
              feedback to product, and helping others get productive with AI-assisted development.
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Co-Owner</span>
              <span className="exp-period">2019 — Jul 2024</span>
            </div>
            <div className="exp-company">Marketing Hunters</div>
            <div className="exp-desc">
              As co-owner of this web agency, I led a team of four developers and served as the primary
              client point of contact from initial brief through delivery and follow-up. I scoped
              projects, managed expectations, and kept accounts aligned throughout the cycle, from
              kickoff to ship. My responsibilities included conducting code reviews, improving code
              quality, and refining project structure to ensure maintainability and consistency across
              the team&apos;s output.
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Owner</span>
              <span className="exp-period">2015 — 2019</span>
            </div>
            <div className="exp-company">Marc.</div>
          </div>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Freelance Graphic Designer</span>
              <span className="exp-period">Oct 2018 — Sep 2019</span>
            </div>
            <div className="exp-company">CMIS Group</div>
            <div className="exp-desc">
              CMIS Group is an overarching organization surrounding several major mortgage advisory
              agencies. I was responsible for creating and designing content across various media,
              including social media content, banners, flyers, posters, and animations.
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Freelance Graphic Designer</span>
              <span className="exp-period">Oct 2018 — Nov 2018</span>
            </div>
            <div className="exp-company">VVD Rotterdam</div>
            <div className="exp-desc">
              Contributed to the visibility of VVD Rotterdam in their upcoming campaign by designing a
              range of digital and print media, including social media content, vlogs, banners, flyers,
              posters, and animations.
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Content Maker</span>
              <span className="exp-period">Dec 2017 — Nov 2018</span>
            </div>
            <div className="exp-company">VVD</div>
            <div className="exp-desc">
              Responsible for creating designs for the largest political party in the Netherlands. My
              biggest achievement was my banner campaign, which had over 52 million views.
            </div>
          </div>
        </div>

        <div className="exp-col reveal">
          <h3>Education</h3>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Upskill — Frontend Developer</span>
              <span className="exp-period">2024 — 2025</span>
            </div>
            <div className="exp-company">Hyper Island</div>
          </div>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Packaging &amp; Graphic Design</span>
              <span className="exp-period">2014 — 2017</span>
            </div>
            <div className="exp-company">Grafisch Lyceum Rotterdam</div>
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Skills</h3>

            <div className="exp-item">
              <div className="exp-title" style={{ marginBottom: '0.5rem' }}>
                Frontend
              </div>
              <div className="exp-desc">
                React, Next.js, TypeScript, Alpine.js, Sass, Tailwind CSS
              </div>
            </div>

            <div className="exp-item">
              <div className="exp-title" style={{ marginBottom: '0.5rem' }}>
                Backend &amp; Database
              </div>
              <div className="exp-desc">PHP, Supabase, MongoDB</div>
            </div>

            <div className="exp-item">
              <div className="exp-title" style={{ marginBottom: '0.5rem' }}>
                CMS &amp; E-commerce
              </div>
              <div className="exp-desc">Strapi, WordPress, Magento 2, Shopify</div>
            </div>

            <div className="exp-item">
              <div className="exp-title" style={{ marginBottom: '0.5rem' }}>
                Tools &amp; Workflow
              </div>
              <div className="exp-desc">Git, Bitbucket, Jira, Figma, Adobe</div>
            </div>

            <div className="exp-item">
              <div className="exp-title" style={{ marginBottom: '0.5rem' }}>
                Languages
              </div>
              <div className="exp-desc">Dutch — Native · English — Advanced</div>
            </div>
          </div>

          <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <a
              href="https://nl.linkedin.com/in/marcruizenaar"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              ↗ LinkedIn
            </a>
            <a href="/CV-Marc-Ruizenaar.pdf" target="_blank" rel="noreferrer" className="btn-secondary">
              ↗ Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
