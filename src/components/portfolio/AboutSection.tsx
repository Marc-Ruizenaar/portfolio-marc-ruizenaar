import Image from 'next/image';

export function AboutSection() {
  return (
    <section id="about">
      <div className="about-grid">
        <div className="about-img-wrap reveal">
          <Image src="/Marc-Ruizenaar.jpeg" alt="Marc Ruizenaar" width={500} height={500} />
          <div className="about-img-overlay" id="about-overlay" />
        </div>
        <div className="about-content">
          <h2 className="reveal">
            Marc Ruizenaar <em>frontend developer</em>
          </h2>
          <p className="reveal">
            With experience as a business owner, designer, and developer, I&apos;ve worked on most parts of
            agency projects, from the first meeting to delivery. I&apos;m used to talking to clients, running
            a team, and writing code myself. This has given me the soft skills to lead conversations and run
            events, and the hard skills to keep up with developers on real projects.
          </p>
          <div className="about-tags reveal">
            {[
              'React',
              'Next.js',
              'TypeScript',
              'Tailwind',
              'Magento 2',
              'Shopify',
              'PHP',
              'Supabase',
            ].map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
