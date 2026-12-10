import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles, ArrowUpRight, ChevronRight, Radio } from 'lucide-react';
import { SKILL_CATEGORIES, RFE_CAPABILITY } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Skills({ onOpenRFModal }) {
  const sectionRef = useRef(null);
  const [activeTabId, setActiveTabId] = useState(SKILL_CATEGORIES[1].id);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      const dur = prefersReduced ? 0.35 : 0.78;
      gsap.fromTo(
        '.skills-heading-reveal',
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
        '.skill-rail-btn',
        { x: -24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: dur * 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-interactive-shell',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.skills-spotlight-panel',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: dur,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-interactive-shell',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.rfe-cap-heading',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: dur,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.rfe-capability-block',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.rfe-cap-photo-reveal',
        { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.3 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: dur * 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.rfe-capability-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.rfe-cap-photo-img',
        { scale: 1.1 },
        {
          scale: 1,
          duration: dur * 1.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.rfe-capability-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.rfe-cap-item',
        { x: 24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: dur * 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.rfe-capability-list',
            start: 'top 84%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  const handleTabSelect = (catId) => {
    setActiveTabId(catId);
    window.setTimeout(() => ScrollTrigger.refresh(), 280);
  };

  const activeCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === activeTabId) || SKILL_CATEGORIES[0];

  return (
    <section id="skills" ref={sectionRef} className="section bg-deep-green paper-grain">
      <div className="container">
        <span className="about-index-code">03 / KOMPETENSI &amp; KEAHLIAN</span>
        <h2 className="section-title-display text-yellow skills-heading-reveal">
          KETERAMPILAN
        </h2>

        {/* Interactive Skill Category Showcase */}
        <div className="skills-interactive-shell">
          <div className="skills-tabs-rail" role="tablist" aria-label="Kategori Keterampilan">
            {SKILL_CATEGORIES.map((cat) => {
              const isSelected = cat.id === activeTabId;
              return (
                <motion.button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleTabSelect(cat.id)}
                  whileHover={prefersReduced ? undefined : { x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`skill-rail-btn ${isSelected ? 'is-selected' : ''}`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeSkillTabPill"
                      className="skill-rail-active-bg"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    />
                  )}
                  <span className="skill-rail-code">{cat.code}</span>
                  <span className="skill-rail-label">{cat.title}</span>
                  <ChevronRight size={16} className="skill-rail-arrow" />
                </motion.button>
              );
            })}
          </div>

          <div className="skills-spotlight-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="skill-spotlight-head">
                  <span className="skill-spotlight-code">{activeCategory.code}</span>
                  <div>
                    <h3 className="skill-spotlight-title">{activeCategory.title}</h3>
                    <p className="skill-spotlight-desc">{activeCategory.summary}</p>
                  </div>
                </div>

                <div className="skill-spotlight-list">
                  {activeCategory.skills.map((skill, idx) => (
                    <motion.div
                      key={skill}
                      className="skill-spotlight-item"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                      transition={{ delay: idx * 0.025 }}
                    >
                      <span className="skill-spotlight-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{skill}</span>
                    </motion.div>
                  ))}
                </div>

                {activeCategory.id === 'rf-engineering' && (
                  <div style={{ marginTop: '1.35rem' }}>
                    <MagneticButton className="btn-editorial btn-navy" onClick={onOpenRFModal}>
                      <Sparkles size={16} />
                      <span>Lihat 14 Unit Kompetensi RFE</span>
                      <ArrowUpRight size={16} />
                    </MagneticButton>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bagian Kemampuan RFE yang Dipertahankan (Bukan Section Software) */}
        <div className="rfe-capability-block">
          <div className="rfe-cap-heading">
            <span className="about-index-code">{RFE_CAPABILITY.eyebrow}</span>
            <h3 className="rfe-capability-title">{RFE_CAPABILITY.heading}</h3>
            <p className="rfe-capability-intro">{RFE_CAPABILITY.intro}</p>
          </div>

          <div className="rfe-capability-grid">
            <div className="rfe-cap-photo-reveal">
              <motion.figure
                className="rfe-photo-card"
                whileHover={prefersReduced ? undefined : { y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <div className="rfe-photo-wrap">
                  <img
                    src={RFE_CAPABILITY.photo.src}
                    alt={RFE_CAPABILITY.photo.alt}
                    className="rfe-cap-photo-img"
                    loading="lazy"
                  />
                </div>
                <figcaption className="rfe-photo-caption">
                  <Radio size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{RFE_CAPABILITY.photo.caption}</span>
                </figcaption>
              </motion.figure>
            </div>

            <div className="rfe-capability-body">
              <ol className="rfe-capability-list">
                {RFE_CAPABILITY.capabilities.map((cap, idx) => (
                  <li key={cap.title} className="rfe-cap-item">
                    <span className="rfe-cap-num">{String(idx + 1).padStart(2, '0')}</span>
                    <div>
                      <h4 className="rfe-cap-item-title">{cap.title}</h4>
                      <p className="rfe-cap-item-desc">{cap.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div style={{ marginTop: '1.35rem' }}>
                <MagneticButton className="btn-editorial btn-yellow" onClick={onOpenRFModal}>
                  <Sparkles size={16} />
                  <span>Lihat Detail Kompetensi BNSP RFE</span>
                  <ArrowUpRight size={16} />
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
