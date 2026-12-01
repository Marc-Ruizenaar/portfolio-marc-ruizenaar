import { EDUCATION, ROLES, SKILL_GROUPS } from '@/data/profile';

const LINKEDIN = 'https://nl.linkedin.com/in/marcruizenaar';

export function ExperienceSection() {
  return (
    <section id="experience">
      <p className="section-label reveal">Experience</p>
      <h2 className="section-heading reveal">Where the work happened</h2>

      <div className="exp-grid">
        <div className="exp-col reveal">
          <h3>Work</h3>

          {ROLES.map((role) => (
            <article key={`${role.company}-${role.period}`} className="exp-item">
              <div className="exp-item-header">
                <h4 className="exp-title">{role.title}</h4>
                <span className="exp-period">{role.period}</span>
              </div>
              {role.company ? <div className="exp-company">{role.company}</div> : null}
              {role.summary ? <p className="exp-desc">{role.summary}</p> : null}
              {role.points ? (
                <ul className="exp-points">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>

        <div className="exp-col reveal">
          <h3>Education</h3>

          {EDUCATION.map((item) => (
            <article key={item.title} className="exp-item">
              <div className="exp-item-header">
                <h4 className="exp-title">{item.title}</h4>
                <span className="exp-period">{item.period}</span>
              </div>
              <div className="exp-company">{item.company}</div>
            </article>
          ))}

          <div className="exp-skills">
            <h3>Skills</h3>

            {SKILL_GROUPS.map((group) => (
              <article key={group.title} className="exp-item">
                <h4 className="exp-title exp-skill-title">{group.title}</h4>
                <p className="exp-desc">{group.text}</p>
              </article>
            ))}
          </div>

          <div className="exp-actions">
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="btn-secondary">
              ↗ LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
