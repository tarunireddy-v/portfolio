import { Fragment, useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import ProjectPlaceholder from './ProjectPlaceholder';
import './ProjectModal.css';

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15.3 15.3 0 0 1 4 9 15.3 15.3 0 0 1-4 9 15.3 15.3 0 0 1-4-9 15.3 15.3 0 0 1 4-9z" />
    </svg>
  );
}

function SectionLabel({ children }) {
  return <div className="section-label">{children}</div>;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightText({ text, keywords }) {
  const parts = useMemo(() => {
    if (!keywords.length) return [{ text, highlight: false }];

    const pattern = new RegExp(`(${keywords.map(escapeRegExp).join('|')})`, 'gi');
    return text.split(pattern).filter(Boolean).map((part) => ({
      text: part,
      highlight: keywords.some((keyword) => keyword.toLowerCase() === part.toLowerCase()),
    }));
  }, [text, keywords]);

  return (
    <>
      {parts.map((part, index) =>
        part.highlight ? (
          <span key={`${part.text}-${index}`} className="highlight-keyword">
            {part.text}
          </span>
        ) : (
          <Fragment key={`${part.text}-${index}`}>{part.text}</Fragment>
        ),
      )}
    </>
  );
}

function collectKeywords(project) {
  const fromStack = Object.values(project.stack).flat();
  return [...new Set([...project.quickStack, ...fromStack])].sort(
    (a, b) => b.length - a.length,
  );
}

function ScreenshotGallery({ project }) {
  const shots = project.screenshots.slice(0, 3);
  const [primary, ...secondary] = shots;

  if (!primary) return null;

  const renderShot = (shot) =>
    shot.src ? (
      <img src={shot.src} alt={shot.alt} className="gallery-image" />
    ) : (
      <ProjectPlaceholder theme={project.theme} label={shot.alt} />
    );

  return (
    <div className="gallery" aria-label="Project screenshots">
      <div className="gallery-shot gallery-main">
        {renderShot(primary)}
      </div>
      {secondary.length > 0 && (
        <div className="gallery-sub-stack">
          {secondary.map((shot) => (
            <div key={shot.src ?? shot.alt} className="gallery-shot gallery-sub">
              {renderShot(shot)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const STACK_COLUMN_ORDER = ['Frontend', 'Backend', 'AI / Agent', 'Cloud'];

const AI_AGENT_CATEGORIES = new Set([
  'Agent Framework',
  'AI & Research',
  'AI',
  'ML / NLP',
  'Machine Learning',
  'AI & NLP',
]);

const CLOUD_CATEGORIES = new Set(['Cloud', 'Database', 'Deployment']);

function normalizeStackColumns(stack) {
  const columns = {
    Frontend: [],
    Backend: [],
    'AI / Agent': [],
    Cloud: [],
  };

  for (const [category, items] of Object.entries(stack)) {
    if (category === 'Frontend') {
      columns.Frontend.push(...items);
    } else if (category === 'Backend') {
      columns.Backend.push(...items);
    } else if (AI_AGENT_CATEGORIES.has(category)) {
      columns['AI / Agent'].push(...items);
    } else if (CLOUD_CATEGORIES.has(category)) {
      columns.Cloud.push(...items);
    } else {
      columns.Cloud.push(...items);
    }
  }

  return STACK_COLUMN_ORDER.map((category) => [
    category,
    [...new Set(columns[category])],
  ]).filter(([, items]) => items.length > 0);
}

function TechnologyStack({ stack }) {
  const columns = useMemo(() => normalizeStackColumns(stack), [stack]);

  return (
    <div className="stack-grid">
      {columns.map(([category, items]) => (
        <div key={category} className="stack-group">
          <div className="stack-cat">{category}</div>
          <ul className="stack-items">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function HighlightList({ items, keywords }) {
  return (
    <div className="highlight-list">
      {items.map((item) => (
        <div key={item} className="highlight-item">
          <span>
            {keywords ? <HighlightText text={item} keywords={keywords} /> : item}
          </span>
        </div>
      ))}
    </div>
  );
}

function LearningsList({ items }) {
  return (
    <div className="learnings-list">
      {items.map((item) => (
        <div key={item} className="learnings-item">
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

export default function ProjectModal({ project, onClose }) {
  useLockBodyScroll(Boolean(project));

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!project) return;
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, handleKeyDown]);

  if (typeof document === 'undefined') return null;

  const highlights = project?.highlights?.slice(0, 5) ?? [];
  const keywords = project ? collectKeywords(project) : [];

  return createPortal(
    <AnimatePresence>
      {project && (
        <div className="project-modal-root" role="presentation">
          <motion.button
            type="button"
            className="project-modal-backdrop"
            aria-label="Close project details"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <header className="modal-header">
              <div className="header-left">
                <h2 id="project-modal-title" className="proj-title">
                  {project.title}
                </h2>
                <p className="proj-subtitle">{project.subtitle}</p>
                <div className="chip-row">
                  {project.quickStack.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="header-actions">
                {project.githubRepos?.map((repo) => (
                  <a
                    key={repo.label}
                    href={repo.url}
                    className="icon-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub — ${repo.label}`}
                    title={`GitHub — ${repo.label}`}
                  >
                    <GitHubIcon />
                  </a>
                ))}
                {!project.githubRepos && project.github && (
                  <a
                    href={project.github}
                    className="icon-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                  >
                    <GitHubIcon />
                  </a>
                )}
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    className="icon-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Live Demo"
                    title="Live Demo"
                  >
                    <GlobeIcon />
                  </a>
                )}
                <button
                  type="button"
                  className="icon-btn"
                  onClick={onClose}
                  aria-label="Close"
                >
                  ×
                </button>
              </div>
            </header>

            <div className="modal-body">
              <div className="case-study">
                <section className="case-section">
                  <ScreenshotGallery project={project} />
                </section>

                <section className="case-section">
                  <SectionLabel>Overview</SectionLabel>
                  <div className="case-prose">
                    {project.overview.map((paragraph, index) => (
                      <p key={index} className="body-text">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>

                <section className="case-section">
                  <div className="ps-grid">
                    <div className="ps-cell">
                      <SectionLabel>Problem</SectionLabel>
                      <p className="body-text">{project.problem}</p>
                    </div>
                    <div className="ps-cell">
                      <SectionLabel>Solution</SectionLabel>
                      <p className="body-text">{project.solution}</p>
                    </div>
                  </div>
                </section>

                <section className="case-section">
                  <SectionLabel>Technology Stack</SectionLabel>
                  <div className="stack-panel">
                    <TechnologyStack stack={project.stack} />
                  </div>
                </section>

                <section className="case-section">
                  <div className="notes-grid">
                    <div className="notes-col">
                      <SectionLabel>Engineering Highlights</SectionLabel>
                      <HighlightList items={highlights} keywords={keywords} />
                    </div>
                    <div className="notes-col">
                      <SectionLabel>Key Learnings</SectionLabel>
                      <LearningsList items={project.learnings} />
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
