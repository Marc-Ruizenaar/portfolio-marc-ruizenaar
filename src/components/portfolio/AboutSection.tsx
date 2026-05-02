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
            Before diving into web development, I worked as a designer, mainly packaging design. Building a
            website is a lot like designing a carton box: instead of folding it into shape, you assemble
            pages so everything fits together seamlessly.
          </p>
          <div className="about-tags reveal">
            {[
              'React',
              'Next.js',
              'JavaScript',
              'TypeScript',
              'Tailwind',
              'WordPress',
              'Magento 2',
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
