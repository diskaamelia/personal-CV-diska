import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Download,
} from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import PdfPageCanvas from './PdfPageCanvas';

export default function CertificateModal({ certificate, onClose }) {
  const [scale, setScale] = useState(1.25);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(1);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!certificate) return;
    setScale(1.25);
    setPageNumber(1);
    setNumPages(certificate.details?.pages || 1);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  const handleNumPages = useCallback((total) => {
    setNumPages(total);
  }, []);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-panel"
            style={{ maxWidth: '980px' }}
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
              aria-label="Tutup jendela pratinjau sertifikat"
            >
              <X size={20} />
            </button>

            <span className="section-eyebrow eyebrow-navy" style={{ marginBottom: '0.6rem' }}>
              {certificate.category}
            </span>

            <h3
              id="cert-modal-title"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.3rem, 2.5vw, 1.85rem)',
                margin: '0 0 0.25rem 0',
              }}
            >
              {certificate.title}
            </h3>
            <p
              style={{
                margin: '0 0 1rem 0',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                color: 'var(--color-green)',
                fontWeight: 700,
              }}
            >
              {certificate.issuer} &bull; {certificate.date}
            </p>

            {/* Toolbar Pratinjau Sertifikat */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.65rem',
                backgroundColor: 'var(--color-lavender)',
                border: '2px solid var(--color-navy)',
                borderRadius: '12px',
                padding: '0.65rem 0.9rem',
                marginBottom: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="filter-tab is-active"
                  style={{ padding: '0.35rem 0.65rem' }}
                  onClick={() => setScale((s) => Math.max(0.7, +(s - 0.25).toFixed(2)))}
                  aria-label="Perkecil tampilan sertifikat"
                >
                  <ZoomOut size={15} />
                </button>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 700 }}>
                  {Math.round(scale * 100)}%
                </span>
                <button
                  type="button"
                  className="filter-tab is-active"
                  style={{ padding: '0.35rem 0.65rem' }}
                  onClick={() => setScale((s) => Math.min(2.75, +(s + 0.25).toFixed(2)))}
                  aria-label="Perbesar tampilan sertifikat"
                >
                  <ZoomIn size={15} />
                </button>

                {numPages > 1 && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginLeft: '0.5rem' }}>
                    <button
                      type="button"
                      className="filter-tab is-active"
                      style={{ padding: '0.35rem 0.55rem' }}
                      disabled={pageNumber <= 1}
                      onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                      aria-label="Halaman sertifikat sebelumnya"
                    >
                      <ChevronLeft size={15} />
                    </button>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700 }}>
                      Halaman {pageNumber} / {numPages}
                    </span>
                    <button
                      type="button"
                      className="filter-tab is-active"
                      style={{ padding: '0.35rem 0.55rem' }}
                      disabled={pageNumber >= numPages}
                      onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
                      aria-label="Halaman sertifikat berikutnya"
                    >
                      <ChevronRight size={15} />
                    </button>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                <a
                  href={certificate.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial btn-yellow"
                  style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
                >
                  <ExternalLink size={14} />
                  <span>Buka PDF</span>
                </a>
                <a
                  href={certificate.pdfUrl}
                  download
                  className="btn-editorial btn-navy"
                  style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
                >
                  <Download size={14} />
                  <span>Unduh</span>
                </a>
              </div>
            </div>

            {/* Kanvas PDF Zoomable dengan Transisi */}
            <div
              style={{
                border: '2px solid var(--color-navy)',
                borderRadius: '14px',
                backgroundColor: '#e9eaf5',
                padding: '0.9rem',
                overflow: 'auto',
                maxHeight: '58vh',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${certificate.id}-p${pageNumber}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  style={{ width: `${Math.round(scale * 540)}px`, maxWidth: 'none' }}
                >
                  <PdfPageCanvas
                    url={certificate.pdfUrl}
                    pageNumber={pageNumber}
                    scale={scale}
                    onLoadedNumPages={handleNumPages}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {certificate.id === 'rf-engineer' && (
              <div className="cert-meta-grid" style={{ marginTop: '1rem' }}>
                <div>
                  <strong>Penerbit:</strong> {certificate.details.issuerFull}
                </div>
                <div>
                  <strong>Nomor Sertifikat:</strong> {certificate.details.certificateNo}
                </div>
                <div>
                  <strong>Nomor Registrasi:</strong> {certificate.details.registrationNo}
                </div>
                <div>
                  <strong>Tanggal Sertifikasi:</strong> {certificate.details.certificationDate}
                </div>
                <div>
                  <strong>Masa Berlaku:</strong> {certificate.details.validity}
                </div>
                <div>
                  <strong>Penandatangan:</strong> {certificate.details.signatory}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
