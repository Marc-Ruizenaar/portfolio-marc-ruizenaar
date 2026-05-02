import { EMAIL, MAILTO } from './constants';
import { MailIcon } from './MailIcon';
import { PhoneIcon } from './PhoneIcon';

export function ContactSection() {
  return (
    <section id="contact">
      <div className="contact-inner">
        <div>
          <p className="section-label reveal">Contact</p>
          <h2 className="contact-heading reveal">Let&apos;s connect!</h2>
          <p className="contact-sub reveal">
            Whether you have a project in mind or just want to say hello — I&apos;d love to hear from you.
          </p>
          <div className="contact-links">
            <a href={MAILTO} className="contact-link reveal">
              <span className="contact-link-icon">
                <MailIcon />
              </span>
              <span>{EMAIL}</span>
            </a>
            <a href="tel:+31628672650" className="contact-link reveal">
              <span className="contact-link-icon">
                <PhoneIcon />
              </span>
              <span>+31 6 286 726 50</span>
            </a>
            <a
              href="https://nl.linkedin.com/in/marcruizenaar"
              target="_blank"
              rel="noreferrer"
              className="contact-link reveal"
            >
              <span className="contact-link-icon">in</span>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
