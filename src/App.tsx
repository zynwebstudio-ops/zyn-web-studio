import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { Pricing } from './components/Pricing';
import { ExtraServices } from './components/ExtraServices';
import { ProcessAndTestimonials } from './components/ProcessAndTestimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AdminPanel } from './components/AdminPanel';
import { StudioStoreProvider } from './context/StudioStoreContext';
import { TermsProvider } from './context/TermsContext';

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState('');
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#admin'
  );

  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminRoute(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openAdmin = () => {
    window.location.hash = '#admin';
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const closeAdmin = () => {
    window.location.hash = '';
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
          <AdminPanel onBackToSite={closeAdmin} />
        ) : (
          <div className="min-h-screen flex flex-col bg-white text-slate-900">
            <Header />
            <main className="flex-1">
              <Hero />
              <Portfolio />
              <Pricing onSelectPackageForForm={handleSelectPackageForForm} />
              <ExtraServices />
              <ProcessAndTestimonials />
              <ContactSection selectedPackage={selectedPackage} />
            </main>
            <Footer onOpenAdmin={openAdmin} />
            <FloatingWhatsApp />
          </div>
        )}
      </TermsProvider>
    </StudioStoreProvider>
  );
}
