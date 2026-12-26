import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { FavoritesProvider } from './context/FavoritesContext';
import { useLenisScroll } from './hooks/useLenisScroll';
import LoadingScreen from './components/common/LoadingScreen';
import Navbar from './components/layout/Navbar';
import SearchOverlay from './components/layout/SearchOverlay';
import Footer from './components/layout/Footer';
import PrivateViewingModal from './components/common/PrivateViewingModal';

const HomePage = lazy(() => import('./pages/HomePage'));
const PropertiesPage = lazy(() => import('./pages/PropertiesPage'));
const PropertyDetailsPage = lazy(() => import('./pages/PropertyDetailsPage'));
const VirtualTourPage = lazy(() => import('./pages/VirtualTourPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailsPage = lazy(() => import('./pages/ProjectDetailsPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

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
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [inquiryProperty, setInquiryProperty] = useState(undefined);

  const openInquiry = (prop = null) => setInquiryProperty(prop);

  return (
    <>
      <ScrollToTop />
      <LoadingScreen />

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
