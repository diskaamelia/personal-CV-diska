import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { GraduationCap, MapPin, ChevronDown } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Education() {
  const sectionRef = useRef(null);
  const [expandedCard, setExpandedCard] = useState(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      const dur = prefersReduced ? 0.35 : 0.8;
      gsap.fromTo(
        '.edu-heading-reveal',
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
        '.edu-vertical-line-fill',
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.edu-showcase-list',
            start: 'top 76%',
            end: 'bottom 68%',
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        }
      );

      gsap.fromTo(
        '.edu-timeline-marker',
        { top: '0%' },
        {
          top: '96%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.edu-showcase-list',
            start: 'top 76%',
            end: 'bottom 68%',
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        }
      );

      gsap.utils.toArray('.edu-milestone-anim').forEach((card, idx) => {
        gsap.fromTo(
          card,
          { x: prefersReduced ? 0 : idx % 2 === 0 ? -36 : 36, y: 24, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: dur,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );

        const items = card.querySelectorAll('.edu-curriculum-item');
        if (items.length) {
          gsap.fromTo(
            items,
            { y: 14, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: dur * 0.6,
              stagger: 0.04,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  const toggleDetail = (number) => {
    setExpandedCard((prev) => (prev === number ? null : number));
    window.setTimeout(() => ScrollTrigger.refresh(), 320);
  };

  return (
    <section
      id="education"
      ref={sectionRef}
      className="section bg-lavender"
      style={{ borderTop: '2px solid var(--color-navy)', borderBottom: '2px solid var(--color-navy)' }}
    >
      <div className="container">
        <div className="edu-header-row">
          <div>
            <span className="about-index-code about-index-code--navy">02 / PERJALANAN AKADEMIK</span>
            <h2 className="section-title-display text-navy edu-heading-reveal">
              RIWAYAT PENDIDIKAN
            </h2>
          </div>
          <p className="edu-header-note">
            Dari fondasi Teknik Komputer dan Jaringan di SMKN 1 Pati menuju pendidikan vokasi terapan
            D4 Teknik Telekomunikasi di Politeknik Negeri Semarang.
          </p>
        </div>

        <div className="edu-showcase-wrap">
          <div className="edu-vertical-line" aria-hidden="true">
            <div className="edu-vertical-line-fill" />
            <span className="edu-timeline-marker" />
          </div>

          <div className="edu-showcase-list">
            {EDUCATION_DATA.map((item, idx) => {
              const isDarkVariant = idx === 1;
              const isExpanded = expandedCard === item.number;
              return (
                <div key={item.number} className="edu-milestone-anim">
                  <motion.article
                    className={`edu-milestone-card ${isDarkVariant ? 'edu-milestone-card--dark' : ''}`}
                    whileHover={prefersReduced ? undefined : { x: 6 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  >
                    <div className="edu-milestone-meta">
                      <span className="edu-milestone-num">{item.number}</span>
                      <span className="edu-milestone-period">{item.period}</span>
                    </div>

                    <div className="edu-milestone-body">
                      <div className="edu-milestone-head-flex">
                        <div>
                          <h3 className="edu-milestone-school">{item.institution}</h3>
                          <p className="edu-milestone-program">
                            <GraduationCap
                              size={16}
                              style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                            />
                            {item.program}
                          </p>
                          <p className="edu-milestone-loc">
                            <MapPin
                              size={13}
                              style={{ display: 'inline', verticalAlign: '-2px', marginRight: '5px' }}
                            />
                            {item.location}
                          </p>
                        </div>

                        <motion.button
                          type="button"
                          className={`edu-detail-toggle ${isDarkVariant ? 'is-dark' : ''}`}
                          onClick={() => toggleDetail(item.number)}
                          aria-expanded={isExpanded}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                        >
                          <span>{isExpanded ? 'Tutup Detail' : 'Lihat Detail'}</span>
                          <motion.span
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.22 }}
                            style={{ display: 'inline-flex' }}
                          >
                            <ChevronDown size={15} />
                          </motion.span>
                        </motion.button>
                      </div>

                      <p className="edu-milestone-desc">{item.description}</p>

                      <div className="edu-curriculum-grid" aria-label={`Materi ${item.institution}`}>
                        {item.topics.map((topic, tIdx) => (
                          <motion.div
                            key={topic}
                            className="edu-curriculum-item"
                            whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                          >
                            <span className="edu-topic-idx">
                              {String(tIdx + 1).padStart(2, '0')}
                            </span>
                            <span>{topic}</span>
                          </motion.div>
                        ))}
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className={`edu-expanded-note ${isDarkVariant ? 'is-dark' : ''}`}
                          >
                            {idx === 0
                              ? 'Pembelajaran berbasis praktik bengkel jaringan meliputi perancangan topologi, pengalamatan IP, konfigurasi perangkat jaringan Cisco, administrasi server dasar, serta penanganan gangguan konektivitas.'
                              : 'Pendidikan sarjana terapan yang memadukan teori rekayasa telekomunikasi dengan praktik laboratorium intensif pada jaringan optik FTTH, sistem frekuensi radio (RFE), penyiaran, Internet of Things, dan pengembangan perangkat lunak.'}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
