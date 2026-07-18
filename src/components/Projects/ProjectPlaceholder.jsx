import './ProjectModal.css';

export default function ProjectPlaceholder({ theme = 'systems', label = 'Screenshot' }) {
  return (
    <div className={`project-placeholder project-placeholder--${theme}`}>
      <div className="project-placeholder-media" aria-hidden="true" />
      <span className="project-placeholder-label">{label}</span>
    </div>
  );
}
