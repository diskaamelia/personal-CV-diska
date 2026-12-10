import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail, Linkedin, Github, Instagram, Copy, Check, Send, AlertCircle } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from './MagneticButton';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SOCIAL_ICONS = {
  email: Mail,
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
};

export default function Contact() {
  const sectionRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle | loading | success | error
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      const dur = prefersReduced ? 0.35 : 0.72;
      gsap.fromTo(
        '.contact-heading-reveal',
        { y: 30, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0 0 0% 0)',
          duration: dur,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.contact-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: dur,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef, dependencies: [prefersReduced] }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
      setSubmitStatus('error');
      setFeedbackMsg('Mohon lengkapi nama, alamat email yang valid, dan isi pesan Anda.');
      return;
    }

    setSubmitStatus('loading');
    setFeedbackMsg('Memuat pengiriman pesan...');

    window.setTimeout(() => {
      const subject = encodeURIComponent(`Pesan Portofolio dari ${name}`);
      const body = encodeURIComponent(`Nama: ${name}\nAlamat Email: ${email}\n\nPesan:\n${message}`);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

      setSubmitStatus('success');
      setFeedbackMsg(
        `Pesan Anda siap dikirim melalui aplikasi email ke ${PROFILE.email}. Terima kasih telah menghubungi saya!`
      );
      setFormState({ name: '', email: '', message: '' });
    }, 550);
  };

  return (
    <section id="contact" ref={sectionRef} className="section bg-lavender contact-section">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-reveal">
            <span className="section-eyebrow eyebrow-navy">07 &bull; HUBUNGI SAYA</span>
            <h2 className="section-title-display text-navy contact-heading-reveal">
              MARI TERHUBUNG!
            </h2>
            <p style={{ fontSize: '1.08rem', maxWidth: '48ch', fontWeight: 500, marginBottom: '1.5rem' }}>
              Memiliki ide, proyek kolaborasi, atau peluang karier di bidang telekomunikasi dan teknologi? Mari terhubung dan ciptakan solusi yang bermakna.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center', marginBottom: '1.5rem' }}>
              <MagneticButton
                as="a"
                href={`mailto:${PROFILE.email}?subject=Halo%20Diska%20Amelia%20—%20Pertanyaan%20Portofolio`}
                className="btn-editorial btn-navy"
              >
                <span>Hubungi Saya</span>
                <ArrowUpRight size={18} />
              </MagneticButton>

              <motion.button
                type="button"
                className="btn-editorial copy-email-btn"
                onClick={handleCopyEmail}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.96 }}
                aria-label={`Salin alamat email ${PROFILE.email}`}
              >
                {copied ? <Check size={17} color="#006008" /> : <Copy size={17} />}
                <span>{copied ? 'Email Disalin!' : 'Salin Email'}</span>
              </motion.button>
            </div>

            <AnimatePresence>
              {copied && (
                <motion.div
                  role="status"
                  aria-live="polite"
                  className="copy-toast"
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                >
                  <Check size={15} />
                  <span>{PROFILE.email} berhasil disalin ke papan klip</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Daftar Kanal Sosial & Kontak */}
            <div className="contact-list" aria-label="Kanal Kontak Profesional" style={{ marginTop: '1.25rem' }}>
              {PROFILE.socials.map((item) => {
                const Icon = SOCIAL_ICONS[item.id] || Mail;
                const isExternal = item.href.startsWith('http');
                return (
                  <div key={item.id} className="contact-reveal">
                    <motion.a
                      href={item.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="contact-item"
                      whileHover={prefersReduced ? undefined : { x: 5, scale: 1.01 }}
                      whileTap={{ scale: 0.985 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                        <motion.span
                          className="contact-icon-box"
                          whileHover={prefersReduced ? undefined : { rotate: -6, scale: 1.08 }}
                          transition={{ type: 'spring', stiffness: 340, damping: 18 }}
                        >
                          <Icon size={20} />
                        </motion.span>
                        <div>
                          <strong style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '1rem' }}>
                            {item.label}
                          </strong>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', opacity: 0.85 }}>
                            {item.value}
                          </span>
                        </div>
                      </div>

                      <ArrowUpRight size={19} />
                    </motion.a>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Formulir Kirim Pesan */}
          <div className="contact-reveal">
            <form className="contact-form-card" onSubmit={handleSubmit} noValidate aria-label="Formulir Kirim Pesan">
              <h3 className="contact-form-title">Kirim Pesan Langsung</h3>
              <p className="contact-form-sub">
                Isi formulir di bawah ini untuk mengirim pesan atau ajakan kolaborasi.
              </p>

              <div className="contact-field-group">
                <label htmlFor="contact-name" className="contact-label">
                  Nama
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="contact-input"
                  placeholder="Masukkan nama lengkap Anda"
                  value={formState.name}
                  onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                  required
                />
              </div>

              <div className="contact-field-group">
                <label htmlFor="contact-email" className="contact-label">
                  Alamat Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="contact-input"
                  placeholder="nama@contoh.com"
                  value={formState.email}
                  onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                  required
                />
              </div>

              <div className="contact-field-group">
                <label htmlFor="contact-message" className="contact-label">
                  Pesan
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  className="contact-input contact-textarea"
                  placeholder="Tuliskan pesan, diskusi proyek, atau peluang kerja sama..."
                  value={formState.message}
                  onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                  required
                />
              </div>

              <MagneticButton
                type="submit"
                className="btn-editorial btn-yellow"
                disabled={submitStatus === 'loading'}
                style={{ width: '100%' }}
              >
                <Send size={17} />
                <span>{submitStatus === 'loading' ? 'Memuat...' : 'Kirim Pesan'}</span>
              </MagneticButton>

              <AnimatePresence>
                {submitStatus !== 'idle' && feedbackMsg && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    className={`contact-feedback ${submitStatus === 'error' ? 'is-error' : 'is-success'}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                  >
                    {submitStatus === 'error' ? <AlertCircle size={16} /> : <Check size={16} />}
                    <span>{feedbackMsg}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
