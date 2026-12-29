import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import ColorGradingSlide from './components/ColorGradingSlide';
import { CreationsDroneSlide } from './components/CreationsDroneSlides';
import HeroTitleSlide from './components/HeroTitleSlide';
import MappingSlide from './components/MappingSlide';
import Navbar, { type PageId } from './components/Navbar';
import { ClosingCallFooter, HowWeWorkSlide } from './components/OrdersSlides';
import Footer from './components/Footer';
import PerspectivesSlide from './components/PerspectivesSlide';
import PhotoStorySlide from './components/PhotoStorySlide';
import StatementMoment from './components/StatementMoment';
import SampleGalleryModal from './components/SampleGalleryModal';

type Theme = 'light' | 'dark';

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

function getInitialGalleryOpen(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('gallery') === '1';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<PageId>('home');
  const [isGalleryOpen, setIsGalleryOpen] = useState(getInitialGalleryOpen);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark';
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', isDark ? '#0C1118' : '#F8F4EC');
  }, [theme]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (isGalleryOpen) {
      params.set('gallery', '1');
    } else {
      params.delete('gallery');
      params.delete('category');
      params.delete('photo');
    }
    const search = params.toString();
    const nextUrl = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`;
    window.history.replaceState(null, '', nextUrl);
  }, [isGalleryOpen]);

  useEffect(() => {
    const handlePopState = () => {
      setIsGalleryOpen(
        new URLSearchParams(window.location.search).get('gallery') === '1'
      );
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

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

  return (
    <MotionConfig reducedMotion="user">
      <Navbar
        currentPage={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main">
        <HeroTitleSlide onOpenGallery={() => setIsGalleryOpen(true)} />
        <PhotoStorySlide />
        <PerspectivesSlide />
        <StatementMoment />
        <ColorGradingSlide />

        <CreationsDroneSlide />
        <MappingSlide />

        <HowWeWorkSlide />
        <ClosingCallFooter />
      </main>

      <Footer />

      <SampleGalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
      />
    </MotionConfig>
  );
}
