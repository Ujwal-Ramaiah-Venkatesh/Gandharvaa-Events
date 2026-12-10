import { useEffect, useState } from 'react';
import { SplashLoader } from './components/SplashLoader';
import { Navbar, NavSectionId } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceFinder } from './components/ExperienceFinder';
import { CelebrationsGrid } from './components/CelebrationsGrid';
import { SignatureShowcase } from './components/SignatureShowcase';
import { EventReelsSection } from './components/EventReelsSection';
import { AboutProcessSection } from './components/AboutProcessSection';
import { ExperienceCatalog } from './components/ExperienceCatalog';
import { WeddingAccordion } from './components/WeddingAccordion';
import { PackagesSection } from './components/PackagesSection';
import { ServicesSection } from './components/ServicesSection';
import { BrochuresSection } from './components/BrochuresSection';
import { RealMomentsGallery } from './components/RealMomentsGallery';
import { TestimonialsBookingSection } from './components/TestimonialsBookingSection';
import { BookingModal, BookingPrefill } from './components/BookingModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import { DesktopConcierge } from './components/DesktopConcierge';
import { Footer } from './components/Footer';

const TRACKED_SECTIONS: { id: string; navId: NavSectionId }[] = [
  { id: 'home', navId: 'home' },
  { id: 'services', navId: 'services' },
  { id: 'gallery', navId: 'gallery' },
  { id: 'brochures', navId: 'brochures' },
  { id: 'contact', navId: 'contact' },
];

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPrefill, setModalPrefill] = useState<BookingPrefill | undefined>(undefined);

  // Always show SplashLoader on initial load / reload and reset scroll to top: 0
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    const timer = window.setTimeout(() => setShowSplash(false), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // Track active navigation section based on scroll position
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 260) {
        setActiveSection('home');
        return;
      }

      const probe = window.scrollY + window.innerHeight * 0.35;
      let current: NavSectionId = 'home';

      for (const item of TRACKED_SECTIONS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.offsetTop <= probe) {
          current = item.navId;
        }
      }

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigateHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('home');
  };

  const openBookingModal = (context?: string, extra?: Omit<BookingPrefill, 'context'>) => {
    setModalPrefill({ context, ...extra });
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-canvas text-ink">
      <SplashLoader visible={showSplash} onDismiss={() => setShowSplash(false)} />

      <Navbar
        activeSection={activeSection}
        onNavigateHome={handleNavigateHome}
        onOpenBooking={() => openBookingModal()}
      />

      <main>
        <Hero onOpenBooking={() => openBookingModal()} />

        <ExperienceFinder
          onLaunchQuote={(q) =>
            openBookingModal(undefined, {
              eventType: q.eventType,
              guestCount: q.guestCount,
              timeline: q.timeline,
            })
          }
        />

        <CelebrationsGrid onSelectCategory={(title) => openBookingModal(title)} />

        <SignatureShowcase onBookSetup={(setupTitle) => openBookingModal(setupTitle)} />

        <EventReelsSection onBookProduction={(title) => openBookingModal(title)} />

        <AboutProcessSection />

        <ExperienceCatalog onEnquireExperience={(exp) => openBookingModal(exp)} />

        <WeddingAccordion onBookCeremony={(ceremony) => openBookingModal(ceremony)} />

        <PackagesSection onSelectPackage={(pkg) => openBookingModal(pkg)} />

        <ServicesSection onEnquireService={(service) => openBookingModal(service)} />

        <RealMomentsGallery onBookSetup={(setupTitle) => openBookingModal(setupTitle)} />

        <BrochuresSection />

        <TestimonialsBookingSection />
      </main>

      <Footer onNavigateHome={handleNavigateHome} />

      <MobileBottomNav activeSection={activeSection} onNavigateHome={handleNavigateHome} />

      <DesktopConcierge />

      <BookingModal
        open={modalOpen}
        prefill={modalPrefill}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
