import { useState } from 'react';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenisGsap } from './hooks/useLenisGsap';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { MarqueeBand } from './components/DecorativeElements';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import RFSkills from './components/RFSkills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Certificates from './components/Certificates';
import CertificateModal from './components/CertificateModal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

const MARQUEE_SKILLS = [
  'JARINGAN & TELEKOMUNIKASI',
  'TEKNIK FREKUENSI RADIO (BNSP)',
  'INFRASTRUKTUR FTTH',
  'INTERNET OF THINGS (IOT)',
  'PENGEMBANGAN WEB',
];

const MARQUEE_PROJECTS = [
  'PEMANTAUAN KESEHATAN PASIEN IOT',
  'WEBSITE PENCATATAN METERAN AIR',
  'INSTALASI JARINGAN FIBER OPTIK FTTH',
];

export default function App() {
  const prefersReduced = useReducedMotion();

  const [rfModalOpen, setRfModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const isModalOpen = Boolean(rfModalOpen || selectedProject || selectedCertificate);
  const { scrollTo } = useLenisGsap(prefersReduced, isModalOpen);

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <CustomCursor />

      <Navbar onNavigate={scrollTo} />

      <main id="main-content">
        <Hero onExplore={scrollTo} />

        <MarqueeBand items={MARQUEE_SKILLS} speed={28} />

        <About />

        <Education />

        <Skills onOpenRFModal={() => setRfModalOpen(true)} />

        <Experience />

        <MarqueeBand items={MARQUEE_PROJECTS} reverse speed={24} />

        <Projects onSelectProject={setSelectedProject} />

        <Certificates onSelectCertificate={setSelectedCertificate} />

        <Contact />
      </main>

      <Footer onNavigate={scrollTo} />

      <BackToTop onBackToTop={scrollTo} />

      <RFSkills isOpen={rfModalOpen} onClose={() => setRfModalOpen(false)} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </>
  );
}
