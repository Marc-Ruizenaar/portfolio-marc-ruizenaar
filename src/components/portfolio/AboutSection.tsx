import Image from 'next/image';
import { ABOUT_TAGS } from '@/data/profile';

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
            About me
          </h2>
          <p className="reveal">
            I&apos;m a technical customer success manager. At Happy Horizon I look after some of the
            largest Dutch e-commerce brands, on a book above €1M in ARR. The platforms are live. I own
            the relationship, the next scope of work, and whether they keep getting value.
          </p>
          <p className="reveal">
            Before that I ran customer success for Cursor across digital agencies in the Benelux,
            €500K+ ARR and more than 1,000 developer seats.
          </p>
          <div className="about-tags reveal">
            {ABOUT_TAGS.map((tag) => (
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
