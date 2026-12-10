import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import { ArrowDown, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from './MagneticButton';
import { StarSticker } from './DecorativeElements';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero({ onExplore }) {
  const heroRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      const dur = prefersReduced ? 0.3 : 0.62;
      const dist = prefersReduced ? 14 : 44;
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-eyebrow-line',
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: dur * 0.65 }
      )
        .fromTo(
          '.hero-word-reveal',
          { y: dist, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
          { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)', duration: dur, stagger: 0.1 },
          '-=0.22'
        )
        .fromTo(
          '.hero-tagline',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: dur * 0.7 },
          '-=0.3'
        )
        .fromTo(
          '.hero-description',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: dur * 0.7 },
          '-=0.28'
        )
        .fromTo(
          '.hero-action-btn',
          { y: 16, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: dur * 0.65, stagger: 0.09 },
          '-=0.25'
        )
        .fromTo(
          '.hero-backdrop-plane',
          { scale: 0.88, opacity: 0 },
          { scale: 1, opacity: 1, duration: dur, stagger: 0.08 },
          '-=0.55'
        )
        .fromTo(
          '.hero-portrait-reveal',
          { y: 32, opacity: 0, clipPath: 'inset(12% 0% 12% 0%)' },
          { y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: dur },
          '-=0.52'
        )
        .fromTo(
          '.hero-portrait-img',
          { scale: 1.12 },
          { scale: 1, duration: dur * 1.2, ease: 'power2.out' },
          '<'
        )
        .fromTo(
          '.hero-float-ornament',
          { scale: 0, opacity: 0, rotation: -25 },
          { scale: 1, opacity: 1, rotation: 0, duration: dur * 0.7, stagger: 0.12, ease: 'back.out(1.7)' },
          '-=0.5'
        );

      // Scroll-linked subtle parallax out of hero
      gsap.to('.hero-parallax-layer', {
        yPercent: prefersReduced ? -4 : -15,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      gsap.to('.hero-content-parallax', {
        yPercent: prefersReduced ? 0 : 8,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      if (!prefersReduced) {
        gsap.to('.hero-scroll-pulse', {
          y: 8,
          duration: 1.25,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.hero-ambient-glow', {
          scale: 1.14,
          opacity: 0.72,
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to('.hero-signal-ring', {
          scale: 1.07,
          opacity: 0.28,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          transformOrigin: 'center center',
        });

        gsap.to('.hero-float-ornament', {
          y: -10,
          rotation: 8,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          stagger: 0.5,
          ease: 'sine.inOut',
        });
      }
    },
    { scope: heroRef, dependencies: [prefersReduced] }
  );

  return (
    <section id="home" ref={heroRef} className="section hero-section bg-deep-green paper-grain">
      <div className="hero-ambient-glow" aria-hidden="true" />
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content hero-content-parallax">
            <div className="hero-eyebrow-line">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>{PROFILE.roleLabel}</span>
            </div>

            <h1 className="hero-title" aria-label={PROFILE.name}>
              <span className="hero-word-reveal">DISKA</span>
              <span className="hero-word-reveal hero-word-indent">AMELIA</span>
            </h1>

            <p className="hero-tagline">&ldquo;{PROFILE.tagline}&rdquo;</p>

            <p className="hero-description">{PROFILE.description}</p>

            <div className="hero-actions">
              <div className="hero-action-btn">
                <MagneticButton
                  className="btn-editorial btn-yellow"
                  onClick={() => onExplore('#about')}
                >
                  <span>Jelajahi Profil Saya</span>
                  <ArrowDown size={18} />
                </MagneticButton>
              </div>

              <div className="hero-action-btn">
                <MagneticButton
                  as="a"
                  href={PROFILE.cvUrl}
                  download="CV_Diska_Amelia.pdf"
                  className="btn-editorial btn-lavender"
                >
                  <Download size={18} />
                  <span>Unduh CV</span>
                </MagneticButton>
              </div>
            </div>

            <motion.a
              href="#about"
              className="hero-scroll-cue"
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => {
                e.preventDefault();
                onExplore('#about');
              }}
            >
              <span className="hero-scroll-track" aria-hidden="true">
                <span className="hero-scroll-pulse" />
              </span>
              <span>Gulir untuk menjelajah</span>
            </motion.a>
          </div>

          {/* Single Formal Red-Background Portrait — Editorial Layered Frame */}
          <div className="hero-portrait-stage" aria-label="Foto formal Diska Amelia">
            <div className="hero-parallax-layer" aria-hidden="true">
              <svg className="hero-telecom-arcs" viewBox="0 0 460 540" fill="none">
                <circle
                  className="hero-signal-ring"
                  cx="245"
                  cy="265"
                  r="195"
                  stroke="rgba(241, 230, 106, 0.28)"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                />
                <circle
                  cx="245"
                  cy="265"
                  r="225"
                  stroke="rgba(208, 208, 240, 0.16)"
                  strokeWidth="1.2"
                />
                <path
                  d="M28 84 H86 M57 55 V113"
                  stroke="#EFA58E"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="408" cy="462" r="5" fill="#F1E66A" />
              </svg>
              <div className="hero-backdrop-plane hero-backdrop-plane--lavender" />
              <div className="hero-backdrop-plane hero-backdrop-plane--yellow" />
              <div className="hero-float-ornament hero-float-ornament--top">
                <StarSticker color="#F1E66A" size={38} />
              </div>
              <div className="hero-float-ornament hero-float-ornament--bottom">
                <StarSticker color="#EFA58E" size={28} />
              </div>
            </div>

            <div className="hero-portrait-reveal">
              <motion.figure
                className="hero-portrait-frame"
                whileHover={
                  prefersReduced
                    ? undefined
                    : { y: -6, rotate: -0.6, transition: { type: 'spring', stiffness: 260, damping: 20 } }
                }
              >
                <div className="hero-portrait-photo">
                  <img
                    src={PROFILE.formalPhoto.src}
                    alt={PROFILE.formalPhoto.alt}
                    className="hero-portrait-img"
                    loading="eager"
                  />
                </div>
                <figcaption className="hero-portrait-caption-only">
                  {PROFILE.formalPhoto.caption}
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
