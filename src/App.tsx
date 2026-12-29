import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Pricing } from './components/Pricing';
import { ExtraServices } from './components/ExtraServices';
import { Portfolio } from './components/Portfolio';
import { AboutSection } from './components/AboutSection';
import { ProcessAndTestimonials } from './components/ProcessAndTestimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { OfferPopup } from './components/OfferPopup';
import { AdminPanel } from './components/AdminPanel';
import { AdminLoginGate } from './components/AdminLoginGate';
import { StudioStoreProvider } from './context/StudioStoreContext';
import { TermsProvider } from './context/TermsContext';

function checkIsAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/admin' || window.location.hash === '#admin';
}

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState('');
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(checkIsAdminRoute);

  useEffect(() => {
    const syncRoute = () => {
      setIsAdminRoute(checkIsAdminRoute());
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (isAdminRoute) {
      document.title = 'Admin Panel — ZYN WEB STUDIO';
      if (robotsMeta) robotsMeta.setAttribute('content', 'noindex, nofollow');
    } else {
      document.title = 'ZYN WEB STUDIO - Website Designer in Jhelum | Pakistan';
      if (robotsMeta) {
        robotsMeta.setAttribute(
          'content',
          'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        );
      }
    }
  }, [isAdminRoute]);

  const closeAdmin = () => {
    window.history.replaceState({}, '', '/');
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectPackageForForm = (packageLabel: string) => {
    setSelectedPackage(packageLabel);
    const target = document.getElementById('contact');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <StudioStoreProvider>
      <TermsProvider>
        {isAdminRoute ? (
          <AdminLoginGate onBackToSite={closeAdmin}>
            {({ adminEmail, onSignOut }) => (
              <AdminPanel
                onBackToSite={closeAdmin}
                adminEmail={adminEmail}
                onSignOut={onSignOut}
              />
            )}
          </AdminLoginGate>
        ) : (
          <div className="min-h-screen flex flex-col bg-black text-white">
            <Header />
            <main className="flex-1 bg-black">
              <Hero />
              <Pricing onSelectPackageForForm={handleSelectPackageForForm} />
              <ExtraServices />
              <Portfolio />
              <AboutSection />
              <ProcessAndTestimonials />
              <ContactSection selectedPackage={selectedPackage} />
            </main>
            <Footer />
            <FloatingWhatsApp />
            <OfferPopup />
          </div>
        )}
      </TermsProvider>
    </StudioStoreProvider>
  );
}
