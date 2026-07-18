import { contact } from '../../data/contact';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <h1 className="name">
        Taruni Reddy
        <span className="last">Veeraballi</span>
      </h1>
      <div className="role-line">Computer Science Engineer</div>
      <p className="hero-statement">
        Building thoughtful solutions that solve real-world problems across AI,
        cloud, and beyond.
      </p>
      <div className="hero-links">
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
      </div>
    </section>
  );
}
