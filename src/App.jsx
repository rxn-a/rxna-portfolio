import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import EducationSection from './components/EducationSection';
import ResumeSection from './components/ResumeSection';
import Footer from './components/Footer';
import {
  CertificatesPage,
  FigmaProjectsPage,
  IllustrationsPage,
  TechnicalWorksPage
} from './pages/SubPages';

const VALID_PAGES = new Set([
  'home',
  'figma',
  'illustrations',
  'technical',
  'college-achievements',
  'shs-achievements'
]);

function getInitialPage() {
  const hash = window.location.hash.replace('#/', '');
  return VALID_PAGES.has(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#/', '');
      if (VALID_PAGES.has(next)) {
        setActivePage(next);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openPage = (page) => {
    setActivePage(page);
    window.location.hash = page === 'home' ? '' : `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGoHome = (targetSection) => {
    setActivePage('home');
    window.location.hash = '';
    setTimeout(() => {
      if (targetSection) {
        scrollToSection(targetSection);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        activePage={activePage}
        onNavigateSection={scrollToSection}
        onGoHome={handleGoHome}
      />

      <main style={{ flex: 1 }}>
        {activePage === 'home' && (
          <>
            <HeroSection
              onNavigateSection={scrollToSection}
              onOpenTechnical={() => openPage('technical')}
            />
            <AboutSection />
            <ProjectsSection onSelectProject={openPage} />
            <AchievementsSection onSelectAchievement={openPage} />
            <EducationSection />
            <ResumeSection />
          </>
        )}

        {activePage === 'technical' && (
          <TechnicalWorksPage onBack={() => handleGoHome('projects')} />
        )}

        {activePage === 'figma' && (
          <FigmaProjectsPage onBack={() => handleGoHome('projects')} />
        )}

        {activePage === 'illustrations' && (
          <IllustrationsPage onBack={() => handleGoHome('projects')} />
        )}

        {activePage === 'college-achievements' && (
          <CertificatesPage level="college" onBack={() => handleGoHome('achievements')} />
        )}

        {activePage === 'shs-achievements' && (
          <CertificatesPage level="shs" onBack={() => handleGoHome('achievements')} />
        )}
      </main>

      <Footer
        onNavigateSection={(sectionId) => {
          if (activePage !== 'home') {
            handleGoHome(sectionId);
          } else {
            scrollToSection(sectionId);
          }
        }}
      />
    </div>
  );
}
