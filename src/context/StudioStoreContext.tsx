import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  ClientReview,
  ContactInquiry,
  DEFAULT_STUDIO_SETTINGS,
  InquiryStatus,
  InvoiceStatus,
  PORTFOLIO_PROJECTS,
  PRICING_PACKAGES,
  PortfolioProject,
  PricingPackage,
  SavedInvoice,
  StudioSettings,
} from '../data/studioData';

const KEYS = {
  projects: 'zyn_studio_projects_v1',
  packages: 'zyn_studio_packages_v1',
  inquiries: 'zyn_studio_inquiries_v1',
  reviews: 'zyn_web_studio_reviews_v1',
  settings: 'zyn_studio_settings_v1',
  invoices: 'zyn_studio_invoices_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

interface StudioStoreContextValue {
  projects: PortfolioProject[];
  packages: PricingPackage[];
  inquiries: ContactInquiry[];
  reviews: ClientReview[];
  invoices: SavedInvoice[];
  settings: StudioSettings;
  addProject: (project: Omit<PortfolioProject, 'id'>) => void;
  updateProject: (id: string, updates: Partial<PortfolioProject>) => void;
  deleteProject: (id: string) => void;
  updatePackage: (id: string, updates: Partial<PricingPackage>) => void;
  addInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'status' | 'createdAt'>) => void;
  updateInquiryStatus: (id: string, status: InquiryStatus) => void;
  deleteInquiry: (id: string) => void;
  addReview: (review: Omit<ClientReview, 'id' | 'createdAt'>) => ClientReview;
  deleteReview: (id: string) => void;
  saveInvoice: (invoice: SavedInvoice) => void;
  updateInvoiceStatus: (id: string, status: InvoiceStatus) => void;
  deleteInvoice: (id: string) => void;
  updateSettings: (updates: Partial<StudioSettings>) => void;
  resetAllData: () => void;
  buildWhatsAppLink: (message: string, targetPhone?: string) => string;
}

const StudioStoreContext = createContext<StudioStoreContextValue | null>(null);

export const useStudioStore = (): StudioStoreContextValue => {
  const ctx = useContext(StudioStoreContext);
  if (!ctx) {
    throw new Error('useStudioStore must be used within StudioStoreProvider');
  }
  return ctx;
};

export function normalizePakistanPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('92')) return digits;
  if (digits.startsWith('0') && digits.length >= 10) return `92${digits.slice(1)}`;
  if (digits.length === 10 && digits.startsWith('3')) return `92${digits}`;
  return digits;
}

export const StudioStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<PortfolioProject[]>(() =>
    readStorage<PortfolioProject[]>(KEYS.projects, PORTFOLIO_PROJECTS)
  );
  const [packages, setPackages] = useState<PricingPackage[]>(() =>
    readStorage<PricingPackage[]>(KEYS.packages, PRICING_PACKAGES)
  );
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() =>
    readStorage<ContactInquiry[]>(KEYS.inquiries, [])
  );
  const [reviews, setReviews] = useState<ClientReview[]>(() =>
    readStorage<ClientReview[]>(KEYS.reviews, [])
  );
  const [invoices, setInvoices] = useState<SavedInvoice[]>(() =>
    readStorage<SavedInvoice[]>(KEYS.invoices, [])
  );
  const [settings, setSettings] = useState<StudioSettings>(() => ({
    ...DEFAULT_STUDIO_SETTINGS,
    ...readStorage<Partial<StudioSettings>>(KEYS.settings, {}),
  }));

  useEffect(() => writeStorage(KEYS.projects, projects), [projects]);
  useEffect(() => writeStorage(KEYS.packages, packages), [packages]);
  useEffect(() => writeStorage(KEYS.inquiries, inquiries), [inquiries]);
  useEffect(() => writeStorage(KEYS.reviews, reviews), [reviews]);
  useEffect(() => writeStorage(KEYS.invoices, invoices), [invoices]);
  useEffect(() => writeStorage(KEYS.settings, settings), [settings]);

  const addProject = useCallback((project: Omit<PortfolioProject, 'id'>) => {
    const newItem: PortfolioProject = {
      ...project,
      id: `proj-${Date.now()}`,
    };
    setProjects((prev) => [newItem, ...prev]);
  }, []);

  const updateProject = useCallback((id: string, updates: Partial<PortfolioProject>) => {
    setProjects((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)));
  }, []);

  const deleteProject = useCallback((id: string) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updatePackage = useCallback((id: string, updates: Partial<PricingPackage>) => {
    setPackages((prev) => prev.map((pkg) => (pkg.id === id ? { ...pkg, ...updates } : pkg)));
  }, []);

  const addInquiry = useCallback((inquiry: Omit<ContactInquiry, 'id' | 'status' | 'createdAt'>) => {
    const newInquiry: ContactInquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      status: 'New',
      createdAt: new Date().toLocaleDateString('en-PK', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setInquiries((prev) => [newInquiry, ...prev]);
  }, []);

  const updateInquiryStatus = useCallback((id: string, status: InquiryStatus) => {
    setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
  }, []);

  const deleteInquiry = useCallback((id: string) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
  }, []);

  const addReview = useCallback((review: Omit<ClientReview, 'id' | 'createdAt'>): ClientReview => {
    const newReview: ClientReview = {
      ...review,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toLocaleDateString('en-PK', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setReviews((prev) => [newReview, ...prev]);
    return newReview;
  }, []);

  const deleteReview = useCallback((id: string) => {
    setReviews((prev) => prev.filter((rev) => rev.id !== id));
  }, []);

  const saveInvoice = useCallback((invoice: SavedInvoice) => {
    const stamped: SavedInvoice = {
      ...invoice,
      updatedAt: new Date().toLocaleDateString('en-PK', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setInvoices((prev) => {
      const exists = prev.some((inv) => inv.id === invoice.id);
      if (exists) {
        return prev.map((inv) => (inv.id === invoice.id ? stamped : inv));
      }
      return [stamped, ...prev];
    });
  }, []);

  const updateInvoiceStatus = useCallback((id: string, status: InvoiceStatus) => {
    setInvoices((prev) => prev.map((inv) => (inv.id === id ? { ...inv, status } : inv)));
  }, []);

  const deleteInvoice = useCallback((id: string) => {
    setInvoices((prev) => prev.filter((inv) => inv.id !== id));
  }, []);

  const updateSettings = useCallback((updates: Partial<StudioSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetAllData = useCallback(() => {
    setProjects(PORTFOLIO_PROJECTS);
    setPackages(PRICING_PACKAGES);
    setSettings(DEFAULT_STUDIO_SETTINGS);
  }, []);

  const buildWhatsAppLink = useCallback(
    (message: string, targetPhone?: string) => {
      const normalized = targetPhone ? normalizePakistanPhone(targetPhone) : '';
      const cleanNumber =
        normalized || normalizePakistanPhone(settings.whatsappNumber) || '923153600392';
      return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
    },
    [settings.whatsappNumber]
  );

  return (
    <StudioStoreContext.Provider
      value={{
        projects,
        packages,
        inquiries,
        reviews,
        invoices,
        settings,
        addProject,
        updateProject,
        deleteProject,
        updatePackage,
        addInquiry,
        updateInquiryStatus,
        deleteInquiry,
        addReview,
        deleteReview,
        saveInvoice,
        updateInvoiceStatus,
        deleteInvoice,
        updateSettings,
        resetAllData,
        buildWhatsAppLink,
      }}
    >
      {children}
    </StudioStoreContext.Provider>
  );
};
