import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { FavoritesProvider } from './context/FavoritesContext';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useScrollProgress } from './hooks/useScrollEffects';
import LoadingScreen from './components/common/LoadingScreen';
import Navbar from './components/navigation/Navbar';
import SearchOverlay from './components/navigation/SearchOverlay';
import Footer from './components/layout/Footer';
import PrivateViewingModal from './components/PrivateViewingModal';

const HomePage = lazy(() => import('./pages/Home/HomePage'));
const PropertiesPage = lazy(() => import('./pages/Properties/PropertiesPage'));
const PropertyDetailsPage = lazy(() => import('./pages/PropertyDetails/PropertyDetailsPage'));
const VirtualTourPage = lazy(() => import('./pages/VirtualTour/VirtualTourPage'));
const ProjectsPage = lazy(() => import('./pages/Projects/ProjectsPage'));
const ProjectDetailsPage = lazy(() => import('./pages/ProjectDetails/ProjectDetailsPage'));
const AboutPage = lazy(() => import('./pages/About/AboutPage'));
const ServicesPage = lazy(() => import('./pages/Services/ServicesPage'));
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'));
const FavoritesPage = lazy(() => import('./pages/Favorites/FavoritesPage'));
const NotFoundPage = lazy(() => import('./pages/NotFound/NotFoundPage'));

function RouteFallback() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center font-serif text-xl tracking-[0.16em] text-sage">
      LOADING RESIDENCE...
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function AppShell() {
  useLenisScroll();
  const { progress } = useScrollProgress();
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [inquiryProperty, setInquiryProperty] = useState(undefined);

  const openInquiry = (prop = null) => setInquiryProperty(prop);

  return (
    <>
      <ScrollToTop />
      <LoadingScreen />

      <div
        className="fixed top-0 left-0 w-full h-0.5 bg-champagne origin-left z-[120] pointer-events-none"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenInquiry={openInquiry}
      />

      <main>
        <Suspense fallback={<RouteFallback />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage onOpenInquiry={openInquiry} />} />
              <Route path="/properties" element={<PropertiesPage onOpenInquiry={openInquiry} />} />
              <Route path="/properties/:slug" element={<PropertyDetailsPage onOpenInquiry={openInquiry} />} />
              <Route path="/virtual-tour" element={<VirtualTourPage onOpenInquiry={openInquiry} />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailsPage onOpenInquiry={openInquiry} />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage onOpenInquiry={openInquiry} />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/favorites" element={<FavoritesPage onOpenInquiry={openInquiry} />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer onOpenInquiry={openInquiry} />

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      {inquiryProperty !== undefined && (
        <PrivateViewingModal
          property={inquiryProperty}
          onClose={() => setInquiryProperty(undefined)}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <FavoritesProvider>
        <AppShell />
      </FavoritesProvider>
    </BrowserRouter>
  );
}
