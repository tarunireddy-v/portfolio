import { skills } from '../../data/skills';
import Reveal from '../Reveal/Reveal';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills">
      <Reveal>
        <div className="eyebrow">Toolkit</div>
      </Reveal>
      <Reveal>
        <h2 className="section-title section-title--spaced">Skills</h2>
      </Reveal>
      <Reveal className="skills-grid">
        {skills.map((group) => (
          <div key={group.label}>
            <div className="skill-group-label">{group.label}</div>
            <div className="skill-tags">
              {group.tags.map((tag) => (
                <span key={tag} className="skill-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
