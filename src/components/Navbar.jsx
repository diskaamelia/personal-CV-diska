import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

const NAV_ITEMS = [
  { id: 'home', label: 'Beranda' },
  { id: 'about', label: 'Tentang Saya' },
  { id: 'education', label: 'Pendidikan' },
  { id: 'skills', label: 'Keterampilan' },
  { id: 'experience', label: 'Pengalaman' },
  { id: 'work', label: 'Proyek' },
  { id: 'certificates', label: 'Sertifikat' },
  { id: 'contact', label: 'Kontak' },
];

export default function Navbar({ onNavigate }) {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const updateActiveOnScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      setScrolled(scrollY > 36);

      const triggerLine = window.innerHeight * 0.34;
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = item.id;
        }
      }

      // If near the very bottom of page, activate contact
      const docBottom = document.documentElement.scrollHeight - window.innerHeight;
      if (docBottom > 0 && scrollY >= docBottom - 40) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    window.addEventListener('resize', updateActiveOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveOnScroll);
      window.removeEventListener('resize', updateActiveOnScroll);
    };
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(id);
    onNavigate(`#${id}`);
  };

  return (
    <header className="site-header" role="banner">
      <motion.nav
        className={`navbar-pill ${scrolled ? 'is-scrolled' : ''}`}
        aria-label="Navigasi Utama"
        initial={prefersReduced ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: prefersReduced ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.a
          href="#home"
          className="brand-logo"
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label="Diska Amelia — Kembali ke Beranda"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className="brand-monogram">DA</span>
          <span className="brand-text-stack">
            <span className="brand-name">DISKA AMELIA</span>
            <span className="brand-sub">TELEKOMUNIKASI &bull; RFE &bull; IOT</span>
          </span>
        </motion.a>

        <ul className="nav-links">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} style={{ position: 'relative' }}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <motion.button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileOpen}
          whileTap={{ scale: 0.92 }}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </motion.button>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ pointerEvents: 'auto' }}
          >
            <ul className="mobile-drawer-list">
              {NAV_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`mobile-drawer-link ${activeSection === item.id ? 'is-active' : ''}`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={15} />
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
