import { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { equilibriumSpring } from '../../lib/motion';
import './ProjectCard.css';

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function ProjectCard({ project, onOpen }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [light, setLight] = useState({ x: 50, y: 50 });

  const rotateX = useSpring(0, equilibriumSpring);
  const rotateY = useSpring(0, equilibriumSpring);
  const lift = useSpring(0, equilibriumSpring);

  const onMove = (e) => {
    const el = cardRef.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-y * 2);
    rotateY.set(x * 2);
    setLight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const onEnter = () => {
    setHovered(true);
    if (!prefersReducedMotion()) lift.set(-4);
  };

  const onLeave = () => {
    setHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    lift.set(0);
    setLight({ x: 50, y: 50 });
  };

  const tags = project.tags ?? project.quickStack.slice(0, 3);

  return (
    <motion.div
      className="project-card-wrap"
      style={{
        rotateX: prefersReducedMotion() ? 0 : rotateX,
        rotateY: prefersReducedMotion() ? 0 : rotateY,
        y: prefersReducedMotion() ? 0 : lift,
        transformStyle: 'preserve-3d',
      }}
    >
      <button
        type="button"
        ref={cardRef}
        onClick={() => onOpen(project)}
        onMouseMove={onMove}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        className="project-card-link"
      >
        <article
          className="project-card"
          data-hovered={hovered}
          style={{
            backgroundImage: hovered
              ? `radial-gradient(ellipse 80% 60% at ${light.x}% ${light.y}%, rgba(140, 175, 225, 0.09) 0%, transparent 70%)`
              : undefined,
          }}
        >
          <div
            className={`project-preview ${project.coverImage ? 'project-preview--photo' : `project-preview--${project.theme}`}`}
            aria-hidden="true"
          >
            {project.coverImage ? (
              <img
                src={project.coverImage}
                alt=""
                className="project-preview-image"
              />
            ) : (
              <div className="project-preview-media" />
            )}
            <div className="project-preview-shade" />
          </div>

          <div className="project-body">
            <div className="project-body-top">
              <h3 className="project-name">{project.title}</h3>
              <p className="project-desc">{project.description}</p>
            </div>

            <div className="project-body-bottom">
              <div className="project-meta">
                {tags.map((tag) => (
                  <span key={tag} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="project-footer">
                <span className="project-link">
                  View Details
                  <span className="project-link-arrow" aria-hidden="true">
                    →
                  </span>
                </span>
              </div>
            </div>
          </div>
        </article>
      </button>
    </motion.div>
  );
}
