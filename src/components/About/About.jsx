import Reveal from '../Reveal/Reveal';
import './About.css';

const currentFocus = [
  'Artificial Intelligence',
  'Cloud Engineering',
  'Scalable Systems',
];

const exploring = [
  'Product Thinking',
  'Cross-Domain Applications',
  'Design & User Experience',
];

function FocusGroup({ label, items }) {
  return (
    <div className="about-group">
      <div className="about-group-label">{label}</div>
      <ul className="about-list">
        {items.map((item) => (
          <li key={item} className="about-list-item">
            <span className="about-list-bullet" aria-hidden="true">
              •
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  return (
    <section id="about">
      <Reveal>
        <div className="eyebrow">About</div>
      </Reveal>
      <Reveal>
        <h2 className="about-heading">About Me</h2>
      </Reveal>
      <div className="about-grid">
        <Reveal className="about-text">
          <p>
            I&apos;m a final-year Computer Science student at VIT Vellore who
            enjoys turning ideas into practical solutions. I like understanding
            problems, exploring different approaches, and building systems that
            are reliable, intuitive, and enjoyable to use.
          </p>
          <p>
          Through internships, research, and personal projects, I've explored how AI and software engineering can be applied across domains such as healthcare, cybersecurity, education, and productivity. I&apos;m most interested in applying
            computer science across different domains while continuously
            learning new technologies and building solutions that create
            meaningful impact.
          </p>
        </Reveal>
        <Reveal className="about-facts">
          <FocusGroup label="Current Focus" items={currentFocus} />
          <FocusGroup label="Exploring" items={exploring} />
        </Reveal>
      </div>
    </section>
  );
}
