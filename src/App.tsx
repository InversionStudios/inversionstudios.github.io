import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import ColorGradingSlide from './components/ColorGradingSlide';
import {
  AerialDroneSlide,
  FpvFlythroughsSlide,
} from './components/CreationsDroneSlides';
import HeroTitleSlide from './components/HeroTitleSlide';
import MappingSlide from './components/MappingSlide';
import Navbar, { type PageId } from './components/Navbar';
import { ClosingCallFooter, HowWeWorkSlide } from './components/OrdersSlides';
import PerspectivesSlide from './components/PerspectivesSlide';
import PhotoStorySlide from './components/PhotoStorySlide';
import SampleGalleryModal from './components/SampleGalleryModal';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<PageId>('home');
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark';
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', isDark ? '#0B0E14' : '#2E3A67');
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', next);
      } catch {
        // Storage can be unavailable in private mode; the toggle still works for this visit.
      }
      return next;
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const howWeWorkEl = document.getElementById('how-we-work');
      const ordersEl = document.getElementById('orders');
      const creationsEl = document.getElementById('our-creations');
      const scrollMarker = window.scrollY + 180;

      if (
        (howWeWorkEl && scrollMarker >= howWeWorkEl.offsetTop) ||
        (ordersEl && scrollMarker >= ordersEl.offsetTop)
      ) {
        setActiveSection('orders');
      } else if (creationsEl && scrollMarker >= creationsEl.offsetTop) {
        setActiveSection('creations');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActiveSection(page);
    if (page === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetId = page === 'creations' ? 'our-creations' : 'orders';
    scrollToSection(targetId);
  };

  return (
    <MotionConfig reducedMotion="user">
      <Navbar
        currentPage={activeSection}
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main">
        <HeroTitleSlide
          onExplore={() => scrollToSection('perspectives')}
          onOpenGallery={() => setIsGalleryOpen(true)}
        />
        <PhotoStorySlide />
        <PerspectivesSlide />
        <ColorGradingSlide />

        <AerialDroneSlide />
        <FpvFlythroughsSlide />
        <MappingSlide />

        <HowWeWorkSlide />
      </main>

      <ClosingCallFooter onNavigate={handleNavigate} />

      <SampleGalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
      />
    </MotionConfig>
  );
}
