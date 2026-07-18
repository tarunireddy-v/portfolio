import { contact } from '../../data/contact';
import Reveal from '../Reveal/Reveal';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <Reveal>
        <div className="eyebrow eyebrow--center">Get in touch</div>
      </Reveal>
      <Reveal>
        <h2 className="contact-title">
          Let&apos;s <span className="accent">connect.</span>
        </h2>
      </Reveal>
      <Reveal>
        <p className="contact-support">
          Whether it&apos;s an internship, full-time opportunity, research, or an
          interesting project, I&apos;d love to hear from you.
        </p>
      </Reveal>
      <Reveal>
        <a href={`mailto:${contact.email}`} className="contact-email">
          {contact.email}
        </a>
      </Reveal>
      <Reveal className="contact-socials">
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a href={contact.resume} target="_blank" rel="noopener noreferrer">
          Resume
        </a>
      </Reveal>
    </section>
  );
}
