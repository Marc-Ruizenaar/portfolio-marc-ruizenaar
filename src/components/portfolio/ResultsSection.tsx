import { ACCOUNTS } from '@/data/profile';

export function ResultsSection() {
  return (
    <section id="results">
      <p className="section-label reveal">Accounts</p>
      <h2 className="section-heading reveal">Books I&apos;ve run</h2>
      <p className="section-intro reveal">
        Three stretches of account work, and what moved while I owned them.
      </p>

      <div className="results-list">
        {ACCOUNTS.map((account) => (
          <article key={account.company} className="result reveal">
            <header className="result-head">
              <span className="result-num">{account.num}</span>
              <h3 className="result-company">{account.company}</h3>
              <p className="result-meta">{account.meta}</p>
            </header>
            <p className="result-lead">{account.lead}</p>
            <ul className="result-points">
              {account.points.map((point) => (
                <li key={point.figure}>
                  <strong>{point.figure}</strong>
                  <span>{point.text}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
