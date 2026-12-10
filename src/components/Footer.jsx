import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import { Mail, Linkedin, Github, Instagram } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SOCIAL_ICONS = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
};

const FOOTER_LINKS = [
  { id: 'home', label: 'Beranda' },
  { id: 'about', label: 'Tentang Saya' },
  { id: 'education', label: 'Pendidikan' },
  { id: 'skills', label: 'Keterampilan' },
  { id: 'experience', label: 'Pengalaman' },
  { id: 'work', label: 'Proyek' },
  { id: 'certificates', label: 'Sertifikat' },
  { id: 'contact', label: 'Kontak' },
];

export default function Footer({ onNavigate }) {
  const footerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      gsap.fromTo(
        '.footer-gentle-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: prefersReduced ? 0.35 : 0.72,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    },
    { scope: footerRef, dependencies: [prefersReduced] }
  );

  const handleLink = (e, id) => {
    e.preventDefault();
    onNavigate(`#${id}`);
  };

  return (
    <footer ref={footerRef} className="bg-lavender site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-top footer-gentle-reveal">
          <ul className="footer-nav-row" aria-label="Navigasi Footer">
            {FOOTER_LINKS.map((link) => (
              <li key={link.id}>
                <motion.a
                  href={`#${link.id}`}
                  className="footer-nav-link"
                  whileHover={{ y: -2 }}
                  onClick={(e) => handleLink(e, link.id)}
                >
                  {link.label}
                </motion.a>
              </li>
            ))}
          </ul>

          <div className="footer-follow-col">
            <h2 className="footer-follow-title">IKUTI SAYA</h2>

            <div className="footer-social-list" aria-label="Tautan Media Sosial">
              {PROFILE.socials.map((item) => {
                const Icon = SOCIAL_ICONS[item.id] || Mail;
                const isExternal = item.href.startsWith('http');
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="footer-social-btn"
                    aria-label={item.label}
                    title={item.label}
                    whileHover={prefersReduced ? undefined : { y: -3, scale: 1.07 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="footer-brand-mega footer-gentle-reveal">
          <div className="footer-da-stamp" aria-label="Monogram DA">
            DA
          </div>

          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              fontWeight: 700,
              margin: 0,
              maxWidth: '46ch',
              textAlign: 'left',
            }}
          >
            TEKNIK TELEKOMUNIKASI &bull; RF ENGINEER &bull; FTTH &bull; IOT &bull; PENGEMBANGAN WEB
          </p>
        </div>

        <div className="footer-bottom-bar footer-gentle-reveal">
          <span>Dirancang &amp; Dikembangkan oleh Diska Amelia</span>
          <span>&copy; 2026 &mdash; Seluruh Hak Dilindungi.</span>
        </div>
      </div>
    </footer>
  );
}
