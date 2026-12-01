import { PRACTICES } from '@/data/profile';

export function ApproachSection() {
  return (
    <section id="approach">
      <p className="section-label reveal">How I work</p>
      <h2 className="section-heading reveal">What I do with an account</h2>
      <p className="section-intro reveal">
        The same sequence on a retailer platform and on a developer tool. Get them live, get them using it, review it in the open, then grow it from a problem they already have.
      </p>

      <div className="approach-grid">
        {PRACTICES.map((practice) => (
          <article key={practice.num} className="approach-card reveal">
            <p className="approach-index">{practice.num}</p>
            <h3>{practice.title}</h3>
            <p>{practice.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
