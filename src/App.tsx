import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import ColorGradingSlide from './components/ColorGradingSlide';
import {
  AerialDroneSlide,
  FpvFlythroughsSlide,
} from './components/CreationsDroneSlides';
import Footer from './components/Footer';
import HeroTitleSlide from './components/HeroTitleSlide';
import MappingSlide from './components/MappingSlide';
import Navbar, { type PageId } from './components/Navbar';
import { HowWeWorkSlide, OrderFormSlide } from './components/OrdersSlides';
import PerspectivesSlide from './components/PerspectivesSlide';
import SampleGalleryModal from './components/SampleGalleryModal';

function scrollToSection(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<PageId>('home');
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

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
    const targetId = page === 'creations' ? 'our-creations' : 'how-we-work';
    scrollToSection(targetId);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111111]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-[#2E3A67] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>

        <Navbar currentPage={activeSection} onNavigate={handleNavigate} />

        <main id="main">
          {/* Home Slides */}
          <div id="home">
            <HeroTitleSlide
              onExplore={() => scrollToSection('perspectives')}
              onOpenGallery={() => setIsGalleryOpen(true)}
            />
            <PerspectivesSlide />
            <ColorGradingSlide />
          </div>

          {/* Our Creations Slides */}
          <AerialDroneSlide />
          <FpvFlythroughsSlide />
          <MappingSlide />

          {/* Orders Slides */}
          <HowWeWorkSlide />
          <OrderFormSlide />
        </main>

        <Footer onNavigate={handleNavigate} />

        <SampleGalleryModal
          isOpen={isGalleryOpen}
          onClose={() => setIsGalleryOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
