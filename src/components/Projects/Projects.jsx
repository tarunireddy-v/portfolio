import { useState } from 'react';
import { projects } from '../../data/projects';
import Reveal from '../Reveal/Reveal';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import './Projects.css';

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects">
      <div className="section-head">
        <div>
          <Reveal>
            <div className="eyebrow">Selected Work</div>
          </Reveal>
          <Reveal>
            <h2 className="section-title">Projects</h2>
          </Reveal>
        </div>
        <Reveal>
          <p className="section-note">
            A handful of things I&apos;ve built end to end — reasoning included,
            not just the result.
          </p>
        </Reveal>
      </div>
      <Reveal className="project-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onOpen={setActiveProject}
          />
        ))}
      </Reveal>
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
