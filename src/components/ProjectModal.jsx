import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, CheckCircle2, Layers, Target } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import ProjectVisual from './ProjectVisual';

export default function ProjectModal({ project, onClose }) {
  const prefersReduced = useReducedMotion();
  const [showDiagram, setShowDiagram] = useState(false);

  useEffect(() => {
    setShowDiagram(false);
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Tutup detail proyek"
            >
              <X size={20} />
            </button>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span className="section-eyebrow eyebrow-navy" style={{ marginBottom: 0 }}>
                PROYEK {project.number}
              </span>
              <span className="project-badge">{project.badge}</span>
            </div>

            <h3
              id="project-modal-title"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.5rem, 3vw, 2.15rem)',
                margin: '0 0 0.35rem 0',
              }}
            >
              {project.name}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: 'var(--color-green)',
                margin: '0 0 1.25rem 0',
              }}
            >
              {project.category}
            </p>

            {/* Toggle untuk Proyek IoT antara Foto Lab Asli dan Diagram Arsitektur */}
            {project.visualType === 'iot-health' && (
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.9rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`filter-tab-light ${!showDiagram ? 'is-active' : ''}`}
                  onClick={() => setShowDiagram(false)}
                >
                  Foto Dokumentasi Lab
                </button>
                <button
                  type="button"
                  className={`filter-tab-light ${showDiagram ? 'is-active' : ''}`}
                  onClick={() => setShowDiagram(true)}
                >
                  Diagram Arsitektur IoT
                </button>
              </div>
            )}

            {/* Visual Utama atau Foto Dokumentasi Asli */}
            {project.photos && project.photos.length > 0 && !showDiagram ? (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '1rem',
                  marginBottom: '1.35rem',
                }}
              >
                {project.photos.map((photo, idx) => (
                  <figure
                    key={idx}
                    style={{
                      margin: 0,
                      borderRadius: '14px',
                      overflow: 'hidden',
                      border: '2px solid var(--color-navy)',
                      backgroundColor: '#fff',
                    }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', objectPosition: 'center 28%' }}
                    />
                    <figcaption
                      style={{
                        padding: '0.55rem 0.75rem',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                      }}
                    >
                      {photo.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (project.visualType === 'iot-health' || project.visualType === 'water-web') ? (
              <div
                style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '2px solid var(--color-navy)',
                  marginBottom: '1.35rem',
                }}
              >
                <ProjectVisual project={project} preferDiagram={showDiagram} />
              </div>
            ) : null}

            <div style={{ display: 'grid', gap: '1.15rem' }}>
              <div>
                <h4 style={{ fontFamily: 'var(--font-heading)', margin: '0 0 0.35rem 0' }}>
                  Ringkasan Proyek
                </h4>
                <p style={{ margin: 0, fontSize: '0.96rem' }}>{project.fullDesc}</p>
              </div>

              {project.objective && (
                <div
                  style={{
                    backgroundColor: 'var(--color-lavender-soft)',
                    border: '1.5px solid var(--color-navy)',
                    borderRadius: '12px',
                    padding: '0.95rem 1.1rem',
                  }}
                >
                  <h4
                    style={{
                      fontFamily: 'var(--font-heading)',
                      margin: '0 0 0.35rem 0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                    }}
                  >
                    <Target size={17} color="#006008" />
                    <span>Tujuan Proyek</span>
                  </h4>
                  <p style={{ margin: 0, fontSize: '0.92rem' }}>{project.objective}</p>
                </div>
              )}

              {project.process && (
                <div>
                  <h4
                    style={{
                      fontFamily: 'var(--font-heading)',
                      margin: '0 0 0.5rem 0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                    }}
                  >
                    <Layers size={17} color="#006008" />
                    <span>Proses Pengerjaan</span>
                  </h4>
                  <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.4rem' }}>
                    {project.process.map((step) => (
                      <li key={step} style={{ fontSize: '0.92rem' }}>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 style={{ fontFamily: 'var(--font-heading)', margin: '0 0 0.5rem 0' }}>
                  Sorotan Utama &amp; Teknologi
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.65rem' }}>
                  {project.highlights.map((hl) => (
                    <span
                      key={hl}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        padding: '0.35rem 0.7rem',
                        borderRadius: '8px',
                        backgroundColor: '#fff',
                        border: '1.5px solid rgba(37,42,133,0.28)',
                      }}
                    >
                      <CheckCircle2 size={14} color="#006008" />
                      {hl}
                    </span>
                  ))}
                </div>
                <div className="project-tech-row">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
