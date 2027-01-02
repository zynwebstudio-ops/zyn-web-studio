import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ClientReview,
  ContactInquiry,
  DEFAULT_CLIENT_REVIEWS,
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
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
  isAuthorizedAdminEmail,
  testConnection,
} from '../lib/firebase';

const KEYS = {
  projects: 'zyn_studio_projects_v10',
  packages: 'zyn_studio_packages_v3',
  inquiries: 'zyn_studio_inquiries_v1',
  reviews: 'zyn_web_studio_reviews_v3',
  settings: 'zyn_studio_settings_v2',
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

function clampStr(val: string | undefined, max: number): string {
  return (val ?? '').slice(0, max);
}

function sanitizeId(id: string): string {
  const clean = id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
  return clean || `doc-${Date.now()}`;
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
    readStorage<ClientReview[]>(KEYS.reviews, DEFAULT_CLIENT_REVIEWS)
  );
  const [invoices, setInvoices] = useState<SavedInvoice[]>(() =>
    readStorage<SavedInvoice[]>(KEYS.invoices, [])
  );
  const [settings, setSettings] = useState<StudioSettings>(() => ({
    ...DEFAULT_STUDIO_SETTINGS,
    ...readStorage<Partial<StudioSettings>>(KEYS.settings, {}),
  }));
  const [isAdminSignedIn, setIsAdminSignedIn] = useState(false);

  useEffect(() => writeStorage(KEYS.projects, projects), [projects]);
  useEffect(() => writeStorage(KEYS.packages, packages), [packages]);
  useEffect(() => writeStorage(KEYS.inquiries, inquiries), [inquiries]);
  useEffect(() => writeStorage(KEYS.reviews, reviews), [reviews]);
  useEffect(() => writeStorage(KEYS.invoices, invoices), [invoices]);
  useEffect(() => writeStorage(KEYS.settings, settings), [settings]);

  // Verify Firestore connection once on boot
  useEffect(() => {
    void testConnection();
  }, []);

  // Track verified admin session for protected Firestore sync
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAdminSignedIn(Boolean(user && isAuthorizedAdminEmail(user.email, user.emailVerified)));
    });
    return unsubscribe;
  }, []);

  // Load public studio settings & reviews from Firestore (bounded)
  useEffect(() => {
    let cancelled = false;
    const loadPublicData = async () => {
      try {
        const settingsRef = doc(db, 'settings', 'studio');
        const settingsSnap = await getDoc(settingsRef);
        if (!cancelled && settingsSnap.exists()) {
          const data = settingsSnap.data() as Partial<StudioSettings>;
          setSettings((prev) => ({ ...prev, ...data }));
        }
      } catch {
        // Keep local settings if Firestore document doesn't exist yet or rules block
      }

      try {
        const reviewsQuery = query(
          collection(db, 'reviews'),
          where('rating', '>=', 1),
          where('rating', '<=', 5),
          limit(50)
        );
        const snap = await getDocs(reviewsQuery);
        if (!cancelled && !snap.empty) {
          const remoteReviews: ClientReview[] = snap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              author: String(data.author ?? ''),
              business: data.business ? String(data.business) : undefined,
              projectType: String(data.projectType ?? ''),
              rating: Number(data.rating ?? 5),
              comment: String(data.comment ?? ''),
              createdAt: String(data.createdAtLabel ?? ''),
            };
          });
          setReviews((prev) => {
            const seen = new Set(remoteReviews.map((r) => r.id));
            return [...remoteReviews, ...prev.filter((r) => !seen.has(r.id))];
          });
        }
      } catch (error) {
        console.warn('Could not load remote reviews:', error);
      }
    };
    void loadPublicData();
    return () => {
      cancelled = true;
    };
  }, []);

  // Load private admin collections only when verified zynwebstudio@gmail.com is signed in
  useEffect(() => {
    if (!isAdminSignedIn) return;
    let cancelled = false;

    const loadAdminData = async () => {
      try {
        const inqSnap = await getDocs(query(collection(db, 'inquiries'), limit(50)));
        if (!cancelled) {
          const remoteInquiries: ContactInquiry[] = inqSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              name: String(data.name ?? ''),
              phone: String(data.phone ?? ''),
              email: data.email ? String(data.email) : undefined,
              packageName: String(data.packageName ?? ''),
              message: String(data.message ?? ''),
              status: (data.status as InquiryStatus) || 'New',
              createdAt: String(data.createdAtLabel ?? ''),
            };
          });
          if (remoteInquiries.length > 0) {
            setInquiries(remoteInquiries);
          }
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'inquiries');
      }

      try {
        const invSnap = await getDocs(query(collection(db, 'invoices'), limit(50)));
        if (!cancelled) {
          const remoteInvoices: SavedInvoice[] = invSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              invoiceNumber: String(data.invoiceNumber ?? ''),
              date: String(data.date ?? ''),
              studioSubtitle: String(data.studioSubtitle ?? ''),
              clientName: String(data.clientName ?? ''),
              businessName: String(data.businessName ?? ''),
              phone: String(data.phone ?? ''),
              address: String(data.address ?? ''),
              websitePackage: String(data.websitePackage ?? ''),
              extraServices: String(data.extraServices ?? ''),
              domain: String(data.domain ?? ''),
              deliveryDate: String(data.deliveryDate ?? ''),
              totalAmount: Number(data.totalAmount ?? 0),
              discount: Number(data.discount ?? 0),
              advancePaid: Number(data.advancePaid ?? 0),
              notes: String(data.notes ?? ''),
              jazzCash: String(data.jazzCash ?? ''),
              easypaisa: String(data.easypaisa ?? ''),
              whatsappContact: String(data.whatsappContact ?? ''),
              status: (data.status as InvoiceStatus) || 'PARTIALLY PAID',
              updatedAt: String(data.updatedAtLabel ?? ''),
            };
          });
          if (remoteInvoices.length > 0) {
            setInvoices(remoteInvoices);
          }
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'invoices');
      }
    };

    void loadAdminData();
    return () => {
      cancelled = true;
    };
  }, [isAdminSignedIn]);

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
    const docId = sanitizeId(`inq-${Date.now()}`);
    const label = new Date().toLocaleDateString('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    const newInquiry: ContactInquiry = {
      ...inquiry,
      id: docId,
      status: 'New',
      createdAt: label,
    };
    setInquiries((prev) => [newInquiry, ...prev]);

    void setDoc(doc(db, 'inquiries', docId), {
      name: clampStr(inquiry.name.trim(), 120),
      phone: clampStr(inquiry.phone.trim(), 30),
      email: clampStr(inquiry.email?.trim(), 160),
      packageName: clampStr(inquiry.packageName.trim(), 120),
      message: clampStr(inquiry.message.trim(), 2000),
      status: 'New',
      createdAtLabel: clampStr(label, 40),
      createdAt: serverTimestamp(),
    }).catch((error) => {
      console.error('Failed to sync inquiry to Firestore:', error);
    });
  }, []);

  const updateInquiryStatus = useCallback(
    (id: string, status: InquiryStatus) => {
      setInquiries((prev) => prev.map((inq) => (inq.id === id ? { ...inq, status } : inq)));
      if (isAdminSignedIn) {
        const path = `inquiries/${id}`;
        void updateDoc(doc(db, 'inquiries', sanitizeId(id)), { status }).catch((error) => {
          handleFirestoreError(error, OperationType.UPDATE, path);
        });
      }
    },
    [isAdminSignedIn]
  );

  const deleteInquiry = useCallback(
    (id: string) => {
      setInquiries((prev) => prev.filter((inq) => inq.id !== id));
      if (isAdminSignedIn) {
        const path = `inquiries/${id}`;
        void deleteDoc(doc(db, 'inquiries', sanitizeId(id))).catch((error) => {
          handleFirestoreError(error, OperationType.DELETE, path);
        });
      }
    },
    [isAdminSignedIn]
  );

  const addReview = useCallback((review: Omit<ClientReview, 'id' | 'createdAt'>): ClientReview => {
    const docId = sanitizeId(`rev-${Date.now()}`);
    const label = new Date().toLocaleDateString('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    const newReview: ClientReview = {
      ...review,
      id: docId,
      createdAt: label,
    };
    setReviews((prev) => [newReview, ...prev]);

    void setDoc(doc(db, 'reviews', docId), {
      author: clampStr(review.author.trim(), 120),
      business: clampStr(review.business?.trim(), 120),
      projectType: clampStr(review.projectType.trim(), 120),
      rating: Math.min(5, Math.max(1, Number(review.rating) || 5)),
      comment: clampStr(review.comment.trim(), 1500),
      createdAtLabel: clampStr(label, 40),
      createdAt: serverTimestamp(),
    }).catch((error) => {
      console.error('Failed to sync review to Firestore:', error);
    });

    return newReview;
  }, []);

  const deleteReview = useCallback(
    (id: string) => {
      setReviews((prev) => prev.filter((rev) => rev.id !== id));
      if (isAdminSignedIn) {
        const path = `reviews/${id}`;
        void deleteDoc(doc(db, 'reviews', sanitizeId(id))).catch((error) => {
          handleFirestoreError(error, OperationType.DELETE, path);
        });
      }
    },
    [isAdminSignedIn]
  );

  const saveInvoice = useCallback(
    (invoice: SavedInvoice) => {
      const docId = sanitizeId(invoice.id);
      const label = new Date().toLocaleDateString('en-PK', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      const stamped: SavedInvoice = {
        ...invoice,
        id: docId,
        updatedAt: label,
      };
      setInvoices((prev) => {
        const exists = prev.some((inv) => inv.id === docId);
        if (exists) {
          return prev.map((inv) => (inv.id === docId ? stamped : inv));
        }
        return [stamped, ...prev];
      });

      if (isAdminSignedIn) {
        const path = `invoices/${docId}`;
        void setDoc(doc(db, 'invoices', docId), {
          invoiceNumber: clampStr(invoice.invoiceNumber, 60) || 'INV-001',
          date: clampStr(invoice.date, 40),
          studioSubtitle: clampStr(invoice.studioSubtitle, 160),
          clientName: clampStr(invoice.clientName, 120),
          businessName: clampStr(invoice.businessName, 160),
          phone: clampStr(invoice.phone, 40),
          address: clampStr(invoice.address, 300),
          websitePackage: clampStr(invoice.websitePackage, 160),
          extraServices: clampStr(invoice.extraServices, 400),
          domain: clampStr(invoice.domain, 160),
          deliveryDate: clampStr(invoice.deliveryDate, 40),
          totalAmount: Math.max(0, Number(invoice.totalAmount) || 0),
          discount: Math.max(0, Number(invoice.discount) || 0),
          advancePaid: Math.max(0, Number(invoice.advancePaid) || 0),
          notes: clampStr(invoice.notes, 1200),
          jazzCash: clampStr(invoice.jazzCash, 120),
          easypaisa: clampStr(invoice.easypaisa, 120),
          whatsappContact: clampStr(invoice.whatsappContact, 60),
          status: invoice.status,
          updatedAtLabel: clampStr(label, 40),
          updatedAt: serverTimestamp(),
        }).catch((error) => {
          handleFirestoreError(error, OperationType.WRITE, path);
        });
      }
    },
    [isAdminSignedIn]
  );

  const updateInvoiceStatus = useCallback(
    (id: string, status: InvoiceStatus) => {
      const docId = sanitizeId(id);
      setInvoices((prev) => prev.map((inv) => (inv.id === docId ? { ...inv, status } : inv)));
      if (isAdminSignedIn) {
        const path = `invoices/${docId}`;
        void updateDoc(doc(db, 'invoices', docId), {
          status,
          updatedAt: serverTimestamp(),
        }).catch((error) => {
          handleFirestoreError(error, OperationType.UPDATE, path);
        });
      }
    },
    [isAdminSignedIn]
  );

  const deleteInvoice = useCallback(
    (id: string) => {
      const docId = sanitizeId(id);
      setInvoices((prev) => prev.filter((inv) => inv.id !== docId));
      if (isAdminSignedIn) {
        const path = `invoices/${docId}`;
        void deleteDoc(doc(db, 'invoices', docId)).catch((error) => {
          handleFirestoreError(error, OperationType.DELETE, path);
        });
      }
    },
    [isAdminSignedIn]
  );

  const updateSettings = useCallback(
    (updates: Partial<StudioSettings>) => {
      const next = { ...settings, ...updates };
      setSettings(next);
      if (isAdminSignedIn) {
        void setDoc(doc(db, 'settings', 'studio'), {
          phoneDisplay: clampStr(next.phoneDisplay, 30),
          whatsappNumber: clampStr(next.whatsappNumber, 30),
          email: clampStr(next.email, 160),
          tagline: clampStr(next.tagline, 200),
          facebook: clampStr(next.facebook, 300),
          instagram: clampStr(next.instagram, 300),
          tiktok: clampStr(next.tiktok, 300),
          updatedAt: serverTimestamp(),
        }).catch((error) => {
          handleFirestoreError(error, OperationType.WRITE, 'settings/studio');
        });
      }
    },
    [isAdminSignedIn, settings]
  );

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
