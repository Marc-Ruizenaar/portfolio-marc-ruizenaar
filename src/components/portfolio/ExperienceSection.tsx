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
              <span className="exp-title">Frontend Developer</span>
              <span className="exp-period">Jan 2025 — now</span>
            </div>
            <div className="exp-company">Happy Horizon</div>
            <div className="exp-desc">
              Building and maintaining Magento 2 sites: custom Magento Page Builder components, custom
              modules, and a custom headless React frontend.
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Co-Owner</span>
              <span className="exp-period">2019 — Jul 2024</span>
            </div>
            <div className="exp-company">Marketing Hunters</div>
            <div className="exp-desc">
              As co-owner, I led the design and development team, collaborated closely with clients, and built
              custom WordPress websites and plugins.
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Owner · Freelance Designer</span>
              <span className="exp-period">2015 — 2019</span>
            </div>
            <div className="exp-company">Marc.</div>
            <div className="exp-desc">Graphic designer and freelancer.</div>
            <div className="exp-subroles">
              <div className="exp-subrole">
                <span className="exp-subrole-title">Freelance - Graphic Designer</span>
                <span className="exp-subrole-company">CMIS Group</span>
              </div>
              <div className="exp-subrole">
                <span className="exp-subrole-title">Freelance - Graphic Designer</span>
                <span className="exp-subrole-company">VVD Rotterdam</span>
              </div>
            </div>
          </div>
        </div>

        <div className="exp-col reveal">
          <h3>Education</h3>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Upskill - Frontend Developer Course</span>
              <span className="exp-period">2024 — 2025</span>
            </div>
            <div className="exp-company">Hyper Island · Stockholm</div>
            <div className="exp-desc">
              Upskill programme — frontend developer track — focused on modern frontend development.
            </div>
          </div>

          <div className="exp-item">
            <div className="exp-item-header">
              <span className="exp-title">Packaging &amp; Graphic Design</span>
              <span className="exp-period">2014 — 2017</span>
            </div>
            <div className="exp-company">Grafisch Lyceum Rotterdam</div>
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
            <a
              href="https://drive.google.com/file/d/1e7HJZZn6QVpmINveHaW21iVmJpxJlWs7/view"
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              ↗ Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
