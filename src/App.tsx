import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { HardwarePage } from './pages/HardwarePage';
import { AMCPage } from './pages/AMCPage';
import { AboutPage } from './pages/AboutPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { ContactPage } from './pages/ContactPage';
import { ROUTE_SEO, SITE_ORIGIN, routeToUrl } from './seo/routes';
import './App.css';

function readRouteFromWindow(): string {
  const hash = window.location.hash || '';
  if (hash.startsWith('#/')) {
    return hash.slice(2) || 'home';
  }
  const cleanPath = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const search = window.location.search || '';
  const fragment = hash && !hash.startsWith('#/') ? hash : '';
  if (!cleanPath || cleanPath === 'index.html') {
    return search || fragment ? `home${search}${fragment}` : 'home';
  }
  return `${cleanPath}${search}${fragment}`;
}

export function App() {
  const [currentRoute, setCurrentRoute] = useState<string>(() => readRouteFromWindow());

  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteRequirement, setQuoteRequirement] = useState<string | undefined>(undefined);

  useEffect(() => {
    const syncRoute = () => {
      const next = readRouteFromWindow();
      setCurrentRoute(next);
    };

    // Upgrade legacy #/... hash URLs on live site to clean path URLs without full reload
    if (window.location.hash.startsWith('#/')) {
      const cleanUrl = routeToUrl(window.location.hash.slice(2));
      window.history.replaceState({}, '', cleanUrl);
    }

    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('lnkit-navigate', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('lnkit-navigate', syncRoute);
    };
  }, []);

  // Dynamic SEO Title, Description & Canonical Management per route
  useEffect(() => {
    const baseRoute = currentRoute.split('?')[0].split('#')[0] || 'home';
    const fallbackTitle = `${baseRoute.replace('services/', '').replace('-', ' ').toUpperCase()} Solutions & Services | LNK IT Infra Pune`;
    const seo = ROUTE_SEO[baseRoute] || {
      title: fallbackTitle,
      desc: ROUTE_SEO.home.desc,
      h1: fallbackTitle,
    };

    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.desc);

    const canonicalHref =
      baseRoute === 'home' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${routeToUrl(baseRoute)}`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', canonicalHref);

    const ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (ogUrlEl) ogUrlEl.setAttribute('content', canonicalHref);
  }, [currentRoute]);

  const navigate = (route: string) => {
    const clean = route.replace(/^#\/?/, '').replace(/^\/+/, '');
    const targetUrl = routeToUrl(clean);
    if (window.location.pathname + window.location.search + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setCurrentRoute(clean || 'home');
    window.dispatchEvent(new Event('lnkit-navigate'));
    if (!clean.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openQuoteModal = (requirement?: string) => {
    setQuoteRequirement(requirement);
    setQuoteModalOpen(true);
  };

  const closeQuoteModal = () => {
    setQuoteModalOpen(false);
    setQuoteRequirement(undefined);
  };

  // Render active page based on route
  const renderCurrentPage = () => {
    const baseRoute = currentRoute.split('?')[0].split('#')[0];

    if (baseRoute === 'home' || baseRoute === '') {
      return <HomePage navigate={navigate} openQuoteModal={openQuoteModal} />;
    }

    if (baseRoute === 'about') {
      return <AboutPage navigate={navigate} openQuoteModal={openQuoteModal} />;
    }

    if (baseRoute === 'products' || baseRoute === 'hardware') {
      return <HardwarePage navigate={navigate} openQuoteModal={openQuoteModal} />;
    }

    if (baseRoute === 'services') {
      return <ServicesPage navigate={navigate} openQuoteModal={openQuoteModal} />;
    }

    if (baseRoute.startsWith('services/')) {
      const serviceId = baseRoute.replace('services/', '');
      return (
        <ServiceDetailPage
          serviceId={serviceId}
          navigate={navigate}
          openQuoteModal={openQuoteModal}
        />
      );
    }

    if (baseRoute === 'solutions') {
      return <SolutionsPage navigate={navigate} openQuoteModal={openQuoteModal} />;
    }

    if (baseRoute === 'our-clients' || baseRoute === 'case-studies') {
      return <CaseStudiesPage navigate={navigate} openQuoteModal={openQuoteModal} />;
    }

    if (baseRoute === 'amc') {
      return <AMCPage navigate={navigate} openQuoteModal={openQuoteModal} />;
    }

    if (baseRoute === 'contact') {
      return <ContactPage />;
    }

    // Default Fallback
    return <HomePage navigate={navigate} openQuoteModal={openQuoteModal} />;
  };

  return (
    <div className="site-canvas">
      {/* 1. Global Navigation Header */}
      <Header
        currentRoute={currentRoute}
        navigate={navigate}
        openQuoteModal={openQuoteModal}
      />

      {/* 2. Main Page Render Slot */}
      <main className="main-content-flow" role="main">
        {renderCurrentPage()}
      </main>

      {/* 3. Global Footer */}
      <Footer navigate={navigate} />

      {/* 4. Global Interactive Popups & Widgets */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={closeQuoteModal}
        defaultRequirement={quoteRequirement}
      />

      {/* 5. Sticky Direct WhatsApp Access Button */}
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
