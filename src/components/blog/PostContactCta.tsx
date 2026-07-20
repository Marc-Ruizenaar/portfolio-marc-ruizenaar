import { EMAIL, MAILTO } from '@/components/portfolio/constants';
import { renderPostText } from '@/components/blog/renderPostText';

const LINKEDIN = 'https://nl.linkedin.com/in/marcruizenaar';

type PostContactCtaProps = {
  label?: string;
  heading?: string;
  text?: string;
};

export function PostContactCta({
  label,
  heading = "Let's chat",
  text = 'Stuck setting up your AI workflow? Want to talk through token costs or just say hi? I am happy to help or grab a virtual coffee.',
}: PostContactCtaProps) {
  return (
    <aside className="post-contact reveal" aria-label="Get in touch">
      {label ? <span className="post-contact-label">{label}</span> : null}
      <span className="post-contact-heading h3">{heading}</span>
      <p className="post-contact-text post-contact-text-dark">{renderPostText(text)}</p>
      <div className="post-contact-links">
        <a href={MAILTO} className="post-contact-link">
          {EMAIL}
        </a>
        <a
          href={LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          className="post-contact-link"
        >
          LinkedIn
        </a>
      </div>
    </aside>
  );
}
