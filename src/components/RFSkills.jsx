import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, Award, Radio } from 'lucide-react';
import { RF_COMPETENCY_UNITS } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function RFSkills({ isOpen, onClose }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rf-modal-title"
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
              aria-label="Tutup modal Teknik Frekuensi Radio"
            >
              <X size={20} />
            </button>

            <span className="section-eyebrow eyebrow-navy">
              <Award size={14} />
              <span>BNSP / LSP TELEKOMUNIKASI</span>
            </span>

            <h3
              id="rf-modal-title"
              className="section-title-display text-navy"
              style={{ fontSize: 'clamp(2rem, 4.2vw, 3rem)', marginBottom: '0.5rem' }}
            >
              TEKNIK FREKUENSI RADIO (RFE)
            </h3>
            <p style={{ marginTop: 0, fontSize: '0.94rem', maxWidth: '64ch' }}>
              Teknik Frekuensi Radio berkaitan dengan pemahaman sinyal radio, pengukuran
              jaringan seluler, analisis kualitas sinyal, serta perencanaan dan optimasi jaringan.
              Sertifikat Kompetensi No. <strong>61200 2153 0002410 2025</strong> (Reg.{' '}
              <strong>TEL 229 00082 2025</strong>), tanggal 10 September 2025.
            </p>

            {/* 14 Unit Kompetensi Resmi */}
            <div style={{ marginTop: '1.35rem' }}>
              <h4
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.08rem',
                  marginBottom: '0.7rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <Radio size={18} color="#006008" />
                <span>14 Unit Kompetensi Sertifikat RF Engineer</span>
              </h4>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))',
                  gap: '0.55rem',
                }}
              >
                {RF_COMPETENCY_UNITS.map((unit) => (
                  <div
                    key={unit.code}
                    style={{
                      backgroundColor: 'var(--color-lavender-soft)',
                      border: '1.5px solid rgba(37,42,133,0.28)',
                      borderRadius: '10px',
                      padding: '0.6rem 0.78rem',
                    }}
                  >
                    <span
                      style={{
                        display: 'block',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.69rem',
                        fontWeight: 700,
                        color: 'var(--color-green)',
                      }}
                    >
                      {unit.code}
                    </span>
                    <span style={{ fontSize: '0.83rem', fontWeight: 600 }}>{unit.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
