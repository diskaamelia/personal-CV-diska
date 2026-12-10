import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'motion/react';
import { Award, Eye, Calendar } from 'lucide-react';
import { CERTIFICATES_DATA } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import PdfPageCanvas from './PdfPageCanvas';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Certificates({ onSelectCertificate }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      const dur = prefersReduced ? 0.35 : 0.76;
      gsap.fromTo(
        '.cert-heading-reveal',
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
        '.cert-card-anim',
        { y: 38, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: dur,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.certificates-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  return (
    <section id="certificates" ref={sectionRef} className="section bg-deep-green paper-grain">
      <div className="container">
        <span className="section-eyebrow eyebrow-peach">06 &bull; KREDENSIAL TERVERIFIKASI</span>
        <h2 className="section-title-display text-yellow cert-heading-reveal">
          SERTIFIKAT &amp; PENCAPAIAN
        </h2>
        <p style={{ maxWidth: '62ch', marginTop: 0, opacity: 0.94 }}>
          Sertifikat kompetensi dan jaringan resmi dari BNSP / LSP Telekomunikasi serta Cisco
          Networking Academy (Politeknik Negeri Semarang). Klik kartu sertifikat untuk melihat pratinjau dan memperbesar dokumen.
        </p>

        <div className="certificates-grid">
          {CERTIFICATES_DATA.map((cert) => (
            <div key={cert.id} className="cert-card-anim">
              <motion.article
                className={`cert-card ${cert.featured ? 'cert-card--featured' : ''}`}
                whileHover={prefersReduced ? undefined : { y: -5 }}
                transition={{ type: 'spring', stiffness: 270, damping: 22 }}
              >
                <motion.div
                  className="cert-thumb-box"
                  role="button"
                  tabIndex={0}
                  aria-label={`Lihat sertifikat ${cert.title}`}
                  whileHover={prefersReduced ? undefined : { scale: 1.018 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  onClick={() => onSelectCertificate(cert)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectCertificate(cert);
                    }
                  }}
                >
                  <PdfPageCanvas url={cert.pdfUrl} pageNumber={1} scale={0.95} />
                </motion.div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      alignItems: 'center',
                    }}
                  >
                    <span className="rf-status-badge status-used">
                      <Award size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }} />
                      {cert.category}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', fontWeight: 700 }}>
                      <Calendar size={12} style={{ display: 'inline', verticalAlign: '-1px', marginRight: '4px' }} />
                      {cert.date}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.18rem',
                      margin: '0.15rem 0 0 0',
                    }}
                  >
                    {cert.title}
                  </h3>

                  <p style={{ margin: 0, fontSize: '0.86rem', fontWeight: 600, opacity: 0.88 }}>
                    {cert.issuer}
                  </p>

                  {cert.id === 'rf-engineer' && (
                    <div className="cert-meta-grid">
                      <div>
                        <strong>Kompetensi:</strong> {cert.details.competency}
                      </div>
                      <div>
                        <strong>No. Sertifikat:</strong> {cert.details.certificateNo}
                      </div>
                      <div>
                        <strong>No. Registrasi:</strong> {cert.details.registrationNo}
                      </div>
                      <div>
                        <strong>Masa Berlaku:</strong> {cert.details.validity}
                      </div>
                    </div>
                  )}

                  <div style={{ marginTop: 'auto', paddingTop: '0.5rem' }}>
                    <motion.button
                      type="button"
                      className="btn-editorial btn-navy"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onSelectCertificate(cert)}
                    >
                      <Eye size={17} />
                      <span>Lihat Detail</span>
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
