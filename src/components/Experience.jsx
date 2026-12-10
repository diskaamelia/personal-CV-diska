import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Maximize2,
  X,
  Briefcase,
  Wrench,
  Video,
  Check,
} from 'lucide-react';
import { EXPERIENCE_CATEGORIES } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Experience() {
  const sectionRef = useRef(null);
  const [expandedId, setExpandedId] = useState('internship');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      const dur = prefersReduced ? 0.35 : 0.78;
      gsap.fromTo(
        '.exp-heading-reveal',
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

      gsap.utils.toArray('.exp-showcase-block').forEach((block, idx) => {
        gsap.fromTo(
          block,
          { y: 38, x: prefersReduced ? 0 : idx % 2 === 0 ? -18 : 18, opacity: 0 },
          {
            y: 0,
            x: 0,
            opacity: 1,
            duration: dur,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray('.exp-gallery-reveal').forEach((item) => {
        gsap.fromTo(
          item,
          { clipPath: 'inset(14% 0% 14% 0%)', opacity: 0.3 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: dur * 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxPhoto]);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
    window.setTimeout(() => ScrollTrigger.refresh(), 320);
  };

  const internship = EXPERIENCE_CATEGORIES[0];
  const practicum = EXPERIENCE_CATEGORIES[1];
  const broadcasting = EXPERIENCE_CATEGORIES[2];

  return (
    <section id="experience" ref={sectionRef} className="section bg-forest-dark">
      <div className="container">
        <div className="exp-header-split">
          <div>
            <span className="about-index-code">04 / LAPANGAN, LABORATORIUM &amp; MEDIA</span>
            <h2 className="section-title-display text-yellow exp-heading-reveal">
              PENGALAMAN
            </h2>
          </div>
          <p className="exp-header-summary">
            Perpaduan pengalaman lapangan infrastruktur jaringan FTTH industri, praktikum teknik
            telekomunikasi dan jaringan komputer, serta peran produksi penyiaran.
          </p>
        </div>

        <div className="exp-editorial-stack">
          {/* 01 — MAGANG PT MEGA DATA PERKASA */}
          <article className="exp-showcase-block exp-block-internship">
            <div className="exp-block-top-bar">
              <div className="exp-num-tag">
                <span className="exp-big-num">01</span>
                <div>
                  <span className="exp-cat-kicker">
                    <Briefcase size={13} />
                    {internship.badge}
                  </span>
                  <h3 className="exp-block-title">{internship.title}</h3>
                  <p className="exp-block-sub">{internship.subtitle}</p>
                </div>
              </div>

              <motion.button
                type="button"
                className="exp-expand-btn"
                aria-expanded={expandedId === 'internship'}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => toggleExpand('internship')}
              >
                <span>{expandedId === 'internship' ? 'Tutup Detail' : 'Lihat Detail'}</span>
                <motion.span
                  animate={{ rotate: expandedId === 'internship' ? 180 : 0 }}
                  transition={{ duration: 0.22 }}
                  style={{ display: 'inline-flex' }}
                >
                  <ChevronDown size={16} />
                </motion.span>
              </motion.button>
            </div>

            <div className="exp-asymmetric-grid">
              <div className="exp-photo-trio">
                {internship.photos.map((photo, pIdx) => (
                  <div
                    key={photo.id}
                    className={`exp-gallery-reveal ${pIdx === 2 ? 'exp-gallery-span-2' : ''}`}
                  >
                    <motion.figure
                      className="exp-gallery-card"
                      whileHover={prefersReduced ? undefined : { y: -5 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                      onClick={() => setLightboxPhoto(photo)}
                      tabIndex={0}
                      role="button"
                      aria-label={`Perbesar foto: ${photo.caption}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setLightboxPhoto(photo);
                        }
                      }}
                    >
                      <div className="exp-gallery-img-wrap">
                        <img src={photo.src} alt={photo.alt} loading="lazy" />
                        <span className="exp-zoom-hint">
                          <Maximize2 size={14} />
                        </span>
                      </div>
                      <figcaption className="exp-gallery-caption">{photo.caption}</figcaption>
                    </motion.figure>
                  </div>
                ))}
              </div>

              <div className="exp-detail-column">
                <p className="exp-detail-lead">{internship.description}</p>

                <AnimatePresence initial={false}>
                  {expandedId === 'internship' && (
                    <motion.ul
                      className="exp-numbered-activities"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {internship.activities.map((act, idx) => (
                        <li key={act} className="exp-activity-row">
                          <span className="exp-activity-num">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{act}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </article>

          {/* 02 — PRAKTIKUM DAN PRAKTIK TEKNIK */}
          <article className="exp-showcase-block exp-block-practicum">
            <div className="exp-block-top-bar">
              <div className="exp-num-tag">
                <span className="exp-big-num exp-big-num--yellow">02</span>
                <div>
                  <span className="exp-cat-kicker exp-cat-kicker--peach">
                    <Wrench size={13} />
                    {practicum.badge}
                  </span>
                  <h3 className="exp-block-title exp-block-title--light">{practicum.title}</h3>
                  <p className="exp-block-sub exp-block-sub--light">{practicum.subtitle}</p>
                </div>
              </div>

              <motion.button
                type="button"
                className="exp-expand-btn exp-expand-btn--light"
                aria-expanded={expandedId === 'practicum'}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => toggleExpand('practicum')}
              >
                <span>{expandedId === 'practicum' ? 'Tutup Detail' : 'Lihat Detail'}</span>
                <motion.span
                  animate={{ rotate: expandedId === 'practicum' ? 180 : 0 }}
                  transition={{ duration: 0.22 }}
                  style={{ display: 'inline-flex' }}
                >
                  <ChevronDown size={16} />
                </motion.span>
              </motion.button>
            </div>

            <div className="exp-asymmetric-grid exp-asymmetric-grid--reverse">
              <div className="exp-detail-column">
                <p className="exp-detail-lead exp-detail-lead--light">
                  {practicum.description}
                </p>

                <div className="exp-practicum-checklist">
                  {practicum.activities.map((act) => (
                    <div key={act} className="exp-practicum-line">
                      <Check size={15} color="#F1E66A" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>

                <AnimatePresence initial={false}>
                  {expandedId === 'practicum' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28 }}
                      className="exp-practicum-note"
                    >
                      Catatan: Perancangan antena mikrostrip dan praktik penyelarasan antena parabola
                      merupakan bagian dari praktikum terapan bidang Teknik Telekomunikasi.
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className={practicum.photos.length === 1 ? 'exp-photo-single' : 'exp-photo-pair'}>
                {practicum.photos.map((photo) => (
                  <div key={photo.id} className="exp-gallery-reveal">
                    <motion.figure
                      className="exp-gallery-card"
                      whileHover={prefersReduced ? undefined : { y: -5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setLightboxPhoto(photo)}
                      tabIndex={0}
                      role="button"
                      aria-label={`Perbesar foto: ${photo.caption}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setLightboxPhoto(photo);
                        }
                      }}
                    >
                      <div className="exp-gallery-img-wrap">
                        <img src={photo.src} alt={photo.alt} loading="lazy" />
                        <span className="exp-zoom-hint">
                          <Maximize2 size={14} />
                        </span>
                      </div>
                      <figcaption className="exp-gallery-caption">{photo.caption}</figcaption>
                    </motion.figure>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* 03 — PENYIARAN DAN MEDIA */}
          <article className="exp-showcase-block exp-block-broadcasting">
            <div className="exp-block-top-bar">
              <div className="exp-num-tag">
                <span className="exp-big-num">03</span>
                <div>
                  <span className="exp-cat-kicker">
                    <Video size={13} />
                    {broadcasting.badge}
                  </span>
                  <h3 className="exp-block-title">{broadcasting.title}</h3>
                  <p className="exp-block-sub">{broadcasting.subtitle}</p>
                </div>
              </div>
            </div>

            <div className="exp-broadcasting-split">
              <div className="exp-broadcasting-roles">
                {broadcasting.roles.map((role) => (
                  <motion.div
                    key={role.number}
                    className="broadcasting-role-card"
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  >
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.65rem' }}>
                      <span className="broadcasting-role-num">{role.number}</span>
                      <h4
                        style={{
                          margin: 0,
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.1rem',
                          color: 'var(--color-navy)',
                        }}
                      >
                        {role.roleTitle}
                      </h4>
                    </div>

                    {role.interviewTheme && (
                      <blockquote className="broadcasting-theme-quote">
                        Tema Wawancara: &ldquo;{role.interviewTheme}&rdquo;
                      </blockquote>
                    )}

                    <p style={{ margin: '0.55rem 0 0 0', fontSize: '0.9rem', color: '#242a64' }}>
                      {role.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className={practicum.photos.length === 1 ? 'exp-photo-single' : 'exp-photo-pair'}>
                {broadcasting.photos.map((photo) => (
                  <div key={photo.id} className="exp-gallery-reveal">
                    <motion.figure
                      className="exp-gallery-card"
                      whileHover={prefersReduced ? undefined : { y: -5 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setLightboxPhoto(photo)}
                      tabIndex={0}
                      role="button"
                      aria-label={`Perbesar foto: ${photo.caption}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setLightboxPhoto(photo);
                        }
                      }}
                    >
                      <div className="exp-gallery-img-wrap">
                        <img src={photo.src} alt={photo.alt} loading="lazy" />
                        <span className="exp-zoom-hint">
                          <Maximize2 size={14} />
                        </span>
                      </div>
                      <figcaption className="exp-gallery-caption">{photo.caption}</figcaption>
                    </motion.figure>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Modal Lightbox Foto Dokumentasi */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxPhoto(null)}
          >
            <motion.div
              className="modal-panel"
              style={{ maxWidth: '780px', padding: '1.15rem' }}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Tutup pratinjau foto"
              >
                <X size={20} />
              </button>
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.alt}
                style={{
                  width: '100%',
                  maxHeight: '72vh',
                  objectFit: 'contain',
                  borderRadius: '12px',
                  border: '2px solid var(--color-navy)',
                  backgroundColor: '#0e1d10',
                }}
              />
              <p
                style={{
                  margin: '0.75rem 0 0 0',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '0.96rem',
                }}
              >
                {lightboxPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
