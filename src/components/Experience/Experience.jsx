import {
  professionalExperience,
  leadershipExperience,
} from '../../data/experience';
import Reveal from '../Reveal/Reveal';
import './Experience.css';

function TimelineItem({ item }) {
  return (
    <div className={`tl-item${item.minor ? ' minor' : ''}`}>
      <div className="tl-dot" aria-hidden="true" />
      <div className="tl-date">{item.date}</div>
      <div className="tl-role">{item.role}</div>
      <div className="tl-org">{item.org}</div>
      <p className="tl-desc">{item.description}</p>
    </div>
  );
}

function ExperienceSubsection({ title, items }) {
  return (
    <div className="experience-subsection">
      <h3 className="experience-subtitle">{title}</h3>
      <div className="timeline">
        {items.map((item) => (
          <TimelineItem key={`${item.date}-${item.role}`} item={item} />
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-head">
        <div>
          <Reveal>
            <div className="eyebrow">Journey</div>
          </Reveal>
          <Reveal>
            <h2 className="section-title">Experience</h2>
          </Reveal>
        </div>
        <Reveal>
          <p className="section-note">
            Roles, communities and work that shaped how I build.
          </p>
        </Reveal>
      </div>
      <Reveal className="experience-sections">
        <ExperienceSubsection
          title="Professional Experience"
          items={professionalExperience}
        />
        <ExperienceSubsection
          title="Leadership & Activities"
          items={leadershipExperience}
        />
      </Reveal>
    </section>
  );
}
