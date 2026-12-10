import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import { ABOUT_DATA } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function About() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      const dur = prefersReduced ? 0.35 : 0.8;
      gsap.fromTo(
        '.about-heading-reveal',
        { x: -36, opacity: 0, clipPath: 'inset(0 100% 0 0)' },
        {
          x: 0,
          opacity: 1,
          clipPath: 'inset(0 0% 0 0)',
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
        '.about-stagger-text',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: dur * 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-editorial-body',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-list-item',
        { x: -16, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: dur * 0.65,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about-index-columns',
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-photo-frame',
        { clipPath: 'inset(0% 16% 0% 16%)', opacity: 0.2 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: dur * 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-visual-col',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-photo-img',
        { scale: 1.12 },
        {
          scale: 1,
          duration: dur * 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about-visual-col',
            start: 'top 82%',
            once: true,
          },
        }
      );

      // Subtle scroll-linked parallax on the About visual column
      gsap.fromTo(
        '.about-editorial-frame',
        { yPercent: 5 },
        {
          yPercent: prefersReduced ? 0 : -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );

      gsap.fromTo(
        '.about-wave-path',
        { strokeDashoffset: 320 },
        {
          strokeDashoffset: 0,
          duration: prefersReduced ? 0.5 : 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.about-visual-col',
            start: 'top 80%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  return (
    <section id="about" ref={sectionRef} className="section bg-offwhite">
      <div className="container">
        <div className="about-editorial-header">
          <span className="about-index-code about-index-code--green">01 / IDENTITAS &amp; FOKUS</span>
          <h2 className="section-title-display text-navy about-heading-reveal">
            {ABOUT_DATA.heading}
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-editorial-body">
            {ABOUT_DATA.paragraphs.map((text, idx) => (
              <p key={idx} className="about-lead about-lead--dark about-stagger-text">
                {text}
              </p>
            ))}

            <div className="about-index-columns about-index-columns--dark about-stagger-text">
              <div>
                <h3 className="about-col-title about-col-title--green">Bidang Minat</h3>
                <ul className="about-clean-list about-clean-list--navy">
                  {ABOUT_DATA.interests.map((interest) => (
                    <li key={interest} className="about-list-item">
                      {interest}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="about-col-title about-col-title--green">Karakter Pribadi</h3>
                <ul className="about-clean-list about-clean-list--navy-peach">
                  {ABOUT_DATA.traits.map((trait) => (
                    <li key={trait} className="about-list-item">
                      {trait}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="about-visual-col">
            <motion.div
              className="about-editorial-frame about-editorial-frame--green"
              whileHover={prefersReduced ? undefined : { y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
              <div className="about-photo-frame">
                <img
                  src={ABOUT_DATA.photo}
                  alt="Potret candid Diska Amelia di luar ruangan"
                  className="about-photo-img"
                  loading="lazy"
                />
              </div>

              <div className="about-signal-strip" aria-hidden="true">
                <svg viewBox="0 0 360 44" width="100%" height="44" fill="none">
                  <path
                    className="about-wave-path"
                    d="M4 22 C 34 4, 64 40, 94 22 C 124 4, 154 40, 184 22 C 214 4, 244 40, 274 22 C 304 4, 334 36, 356 22"
                    stroke="#F1E66A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="320"
                  />
                </svg>
                <div className="about-caption-bar about-caption-bar--light">
                  <strong>DISKA AMELIA</strong>
                  <span>POLITEKNIK NEGERI SEMARANG</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
