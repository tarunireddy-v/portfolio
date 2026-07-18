import { education } from '../../data/education';
import Reveal from '../Reveal/Reveal';
import './Education.css';

export default function Education() {
  return (
    <section id="education">
      <Reveal>
        <div className="eyebrow">Education</div>
      </Reveal>
      <Reveal>
        <h2 className="section-title section-title--spaced">Education</h2>
      </Reveal>
      <Reveal className="edu-list">
        {education.map((entry) => (
          <article key={entry.id} className="edu-item">
            <div className="edu-main">
              <h3 className="edu-degree">{entry.degree}</h3>
              <p className="edu-institution">{entry.institution}</p>
            </div>
            <div className="edu-meta">
              {entry.meta.map((item) => (
                <div key={item.label} className="edu-meta-row">
                  <span className="edu-meta-key">{item.label}</span>
                  <span className="edu-meta-value">{item.value}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
