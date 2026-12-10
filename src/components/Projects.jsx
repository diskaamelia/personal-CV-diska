import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import ProjectVisual from './ProjectVisual';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Projects({ onSelectProject }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      const dur = prefersReduced ? 0.35 : 0.78;
      gsap.fromTo(
        '.proj-heading-reveal',
        { y: 34, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0 0 0% 0)',
          duration: dur,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.project-stagger',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: dur,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.utils.toArray('.project-visual-frame').forEach((frame) => {
        gsap.fromTo(
          frame,
          { clipPath: 'inset(10% 0% 10% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: dur * 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: frame,
              start: 'top 86%',
              once: true,
            },
          }
        );

        const inner = frame.firstElementChild;
        if (inner && !prefersReduced) {
          gsap.fromTo(
            inner,
            { yPercent: 4 },
            {
              yPercent: -4,
              ease: 'none',
              scrollTrigger: {
                trigger: frame,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  return (
    <section id="work" ref={sectionRef} className="section bg-offwhite">
      <div className="container">
        <span className="section-eyebrow eyebrow-navy">05 &bull; KARYA PILIHAN (3 PROYEK UNGGULAN)</span>
        <h2 className="section-title-display text-navy proj-heading-reveal">
          PROYEK &amp; EKSPLORASI
        </h2>
        <p style={{ maxWidth: '60ch', marginTop: 0, fontSize: '1.05rem', color: 'var(--color-green)', fontWeight: 700 }}>
          &ldquo;Menjelajahi teknologi, mengubah ide menjadi solusi nyata.&rdquo;
        </p>

        <div className="projects-grid">
          {PROJECTS_DATA.map((project, idx) => {
            const hasVisual =
              Boolean(project.photos?.length) ||
              project.visualType === 'iot-health' ||
              project.visualType === 'water-web';

            return (
              <div
                key={project.id}
                className="project-stagger"
                style={idx === 0 ? { gridColumn: '1 / -1' } : undefined}
              >
                <motion.article
                  className={`project-card ${idx === 0 ? 'project-card--wide' : ''} ${
                    !hasVisual ? 'project-card--no-visual' : ''
                  }`}
                  whileHover={
                    prefersReduced
                      ? undefined
                      : { y: -6, rotate: idx % 2 === 0 ? 0.3 : -0.3 }
                  }
                  whileTap={{ scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                >
                  {hasVisual && (
                    <div className="project-visual-frame">
                      <ProjectVisual project={project} />
                    </div>
                  )}

                  <div className="project-card-body">
                    <div className="project-meta-row">
                      <span className="project-num-badge">{project.number}</span>
                      <span className="project-badge">{project.badge}</span>
                    </div>

                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          color: 'var(--color-green)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {project.category}
                      </span>
                      <h3 className="project-title" style={{ marginTop: '0.25rem' }}>
                        {project.name}
                      </h3>
                    </div>

                    <p style={{ margin: 0, fontSize: '0.94rem', color: '#242962' }}>
                      {project.shortDesc}
                    </p>

                    {!hasVisual && project.highlights?.length > 0 && (
                      <div className="project-highlights-box">
                        <span className="project-highlights-label">RUANG LINGKUP KEGIATAN</span>
                        <ul className="project-highlights-list">
                          {project.highlights.map((hl) => (
                            <li key={hl} className="project-highlight-item">
                              <CheckCircle2 size={15} color="#006008" style={{ flexShrink: 0 }} />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="project-tech-row">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="project-tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div style={{ paddingTop: '0.35rem', marginTop: !hasVisual ? 'auto' : undefined }}>
                      <motion.button
                        type="button"
                        className="btn-editorial btn-navy"
                        whileHover={{ x: 3, scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onSelectProject(project)}
                      >
                        <span>Lihat Proyek</span>
                        <ArrowUpRight size={17} />
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
