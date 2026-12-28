import React, { createContext, useCallback, useContext, useState } from 'react';
import { buildWhatsAppUrl } from '../data/studioData';
import { TermsModal } from '../components/TermsModal';

interface TermsContextValue {
  openOrderTerms: (whatsappUrl: string, orderLabel?: string) => void;
  openFullPolicy: () => void;
}

const TermsContext = createContext<TermsContextValue | null>(null);

export const useTermsGate = (): TermsContextValue => {
  const ctx = useContext(TermsContext);
  if (!ctx) {
    throw new Error('useTermsGate must be used inside TermsProvider');
  }
  return ctx;
};

interface TermsProviderProps {
  children: React.ReactNode;
}

export const TermsProvider: React.FC<TermsProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [orderLabel, setOrderLabel] = useState<string | undefined>(undefined);
  const [initialExpanded, setInitialExpanded] = useState(false);

  const openOrderTerms = useCallback((url: string, label?: string) => {
    setWhatsappUrl(url);
    setOrderLabel(label);
    setInitialExpanded(false);
    setIsOpen(true);
  }, []);

  const openFullPolicy = useCallback(() => {
    setWhatsappUrl(
      buildWhatsAppUrl(
        'Assalam-o-Alaikum ZYN WEB STUDIO! I have read and agree to the Terms & Policies and want to order on WhatsApp.'
      )
    );
    setOrderLabel(undefined);
    setInitialExpanded(true);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <TermsContext.Provider value={{ openOrderTerms, openFullPolicy }}>
      {children}
      <TermsModal
        isOpen={isOpen}
        onClose={closeModal}
        whatsappUrl={whatsappUrl}
        orderLabel={orderLabel}
        initialExpanded={initialExpanded}
      />
    </TermsContext.Provider>
  );
};
