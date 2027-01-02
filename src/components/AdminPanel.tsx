import React, { useCallback, useState } from 'react';
import {
  ArrowLeft,
  Check,
  FileText,
  Inbox,
  LayoutDashboard,
  LayoutGrid,
  LogOut,
  Menu,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Settings,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ContactInquiry,
  InquiryStatus,
  MockupVariant,
  PortfolioCategory,
  PortfolioProject,
  PricingPackage,
  STUDIO_INFO,
  SavedInvoice,
} from '../data/studioData';
import { useStudioStore } from '../context/StudioStoreContext';
import { calculateRemaining, formatRs } from '../utils/invoiceCanvas';
import { BrowserMockup } from './BrowserMockup';
import { InvoiceManager } from './InvoiceManager';
import { WhatsAppSolidIcon } from './Icons';

type AdminTab =
  | 'overview'
  | 'invoices'
  | 'portfolio'
  | 'pricing'
  | 'inquiries'
  | 'reviews'
  | 'settings';

interface AdminPanelProps {
  onBackToSite: () => void;
  adminEmail?: string;
  onSignOut?: () => void;
}

const PORTFOLIO_CATEGORIES: Array<Exclude<PortfolioCategory, 'All'>> = [
  'Basic',
  'Standard',
  'Premium',
  'Premium Plus',
  'Online Store',
];

const MOCKUP_VARIANTS: Array<{ value: MockupVariant; label: string }> = [
  { value: 'business', label: 'Business Layout' },
  { value: 'ecommerce', label: 'Online Store Layout' },
  { value: 'school', label: 'School Portal Layout' },
  { value: 'clinic', label: 'Clinic / Medical Layout' },
  { value: 'cafe', label: 'Cafe / Local Shop Layout' },
  { value: 'realestate', label: 'Real Estate Layout' },
];

const NAV_ITEMS: Array<{ id: AdminTab; label: string; icon: React.FC<{ className?: string }> }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'invoices', label: 'Invoices', icon: FileText },
  { id: 'inquiries', label: 'Inquiries', icon: Inbox },
  { id: 'portfolio', label: 'Portfolio', icon: LayoutGrid },
  { id: 'pricing', label: 'Pricing Packages', icon: Package },
  { id: 'reviews', label: 'Client Reviews', icon: Star },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const AdminPanel: React.FC<AdminPanelProps> = ({
  onBackToSite,
  adminEmail,
  onSignOut,
}) => {
  const {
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
    updateInquiryStatus,
    deleteInquiry,
    deleteReview,
    updateSettings,
    resetAllData,
    buildWhatsAppLink,
  } = useStudioStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [invoiceDraftSeed, setInvoiceDraftSeed] = useState<Partial<SavedInvoice> | null>(null);

  // Search states
  const [portfolioSearch, setPortfolioSearch] = useState('');
  const [inquirySearch, setInquirySearch] = useState('');

  // Portfolio editor state
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [projTitle, setProjTitle] = useState('');
  const [projClient, setProjClient] = useState('');
  const [projCategory, setProjCategory] = useState<Exclude<PortfolioCategory, 'All'>>('Standard');
  const [projPackageRef, setProjPackageRef] = useState('STANDARD PLAN');
  const [projDelivery, setProjDelivery] = useState('3 Days');
  const [projSummary, setProjSummary] = useState('');
  const [projHighlights, setProjHighlights] = useState('');
  const [projOutcome, setProjOutcome] = useState('');
  const [projVariant, setProjVariant] = useState<MockupVariant>('business');
  const [projImageUrl, setProjImageUrl] = useState('');
  const [projLiveUrl, setProjLiveUrl] = useState('');
  const [projValue, setProjValue] = useState('');

  // Settings form state
  const [settingsDraft, setSettingsDraft] = useState(settings);
  const [confirmReset, setConfirmReset] = useState(false);

  // Pricing editor state
  const [editingPkgId, setEditingPkgId] = useState<string | null>(null);
  const [pkgDraft, setPkgDraft] = useState<PricingPackage | null>(null);
  const [pkgFeaturesText, setPkgFeaturesText] = useState('');

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2600);
  }, []);

  const clearInvoiceSeed = useCallback(() => {
    setInvoiceDraftSeed(null);
  }, []);

  const createInvoiceFromInquiry = (inq: ContactInquiry) => {
    const matchedPkg = packages.find((p) =>
      inq.packageName.toLowerCase().includes(p.name.toLowerCase())
    );
    const totalGuess =
      matchedPkg?.numericPrice || Number(inq.packageName.replace(/\D/g, '')) || 15000;
    setInvoiceDraftSeed({
      clientName: inq.name,
      phone: inq.phone,
      websitePackage: matchedPkg ? matchedPkg.name : inq.packageName,
      totalAmount: totalGuess,
      notes: inq.message.slice(0, 140),
    });
    setActiveTab('invoices');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`Pre-filled invoice for ${inq.name}.`);
  };

  const openNewProject = () => {
    setEditingProject(null);
    setProjTitle('');
    setProjClient('');
    setProjCategory('Standard');
    setProjPackageRef('STANDARD PLAN');
    setProjDelivery('3 Days');
    setProjSummary('');
    setProjHighlights('');
    setProjOutcome('');
    setProjVariant('business');
    setProjImageUrl('');
    setProjLiveUrl('');
    setProjValue('');
    setShowProjectForm(true);
  };

  const openEditProject = (project: PortfolioProject) => {
    setEditingProject(project);
    setProjTitle(project.title);
    setProjClient(project.client);
    setProjCategory(project.category);
    setProjPackageRef(project.packageRef);
    setProjDelivery(project.deliveryDays);
    setProjSummary(project.summary);
    setProjHighlights(project.highlights.join('\n'));
    setProjOutcome(project.outcome);
    setProjVariant(project.variant);
    setProjImageUrl(project.imageUrl || '');
    setProjLiveUrl(project.liveUrl || '');
    setProjValue(project.projectValue || '');
    setShowProjectForm(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('Image must be smaller than 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProjImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim()) {
      showToast('Please enter a design title.');
      return;
    }
    const payload: Omit<PortfolioProject, 'id'> = {
      title: projTitle.trim(),
      client: projClient.trim() || 'Client Design',
      category: projCategory,
      packageRef: projPackageRef.trim() || `${projCategory} Website`,
      deliveryDays: projDelivery.trim() || '3 Days',
      summary: projSummary.trim() || 'Clean, fast, mobile-friendly website design.',
      highlights: projHighlights
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      outcome: projOutcome.trim() || 'Built for speed and mobile conversions.',
      variant: projVariant,
      imageUrl: projImageUrl.trim() || undefined,
      liveUrl: projLiveUrl.trim() || undefined,
      projectValue: projValue.trim() || undefined,
    };

    if (editingProject) {
      updateProject(editingProject.id, payload);
      showToast('Portfolio design updated.');
    } else {
      addProject(payload);
      showToast('New portfolio design added.');
    }
    setShowProjectForm(false);
  };

  const startEditPackage = (pkg: PricingPackage) => {
    setEditingPkgId(pkg.id);
    setPkgDraft({ ...pkg });
    setPkgFeaturesText(pkg.features.join('\n'));
  };

  const handleSavePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pkgDraft || !editingPkgId) return;
    const numeric = Number(pkgDraft.price.replace(/\D/g, '')) || pkgDraft.numericPrice;
    updatePackage(editingPkgId, {
      ...pkgDraft,
      numericPrice: numeric,
      features: pkgFeaturesText
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
    });
    setEditingPkgId(null);
    setPkgDraft(null);
    showToast('Pricing package saved.');
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(settingsDraft);
    showToast('Studio settings saved.');
  };

  const newInquiriesCount = inquiries.filter((i) => i.status === 'New').length;
  const totalBilled = invoices.reduce(
    (sum, inv) => sum + Math.max(0, (inv.totalAmount || 0) - (inv.discount || 0)),
    0
  );
  const totalPending = invoices.reduce((sum, inv) => sum + calculateRemaining(inv), 0);

  const visibleProjects = projects.filter((p) => {
    const q = portfolioSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.packageRef.toLowerCase().includes(q)
    );
  });

  const visibleInquiries = inquiries.filter((inq) => {
    const q = inquirySearch.trim().toLowerCase();
    if (!q) return true;
    return (
      inq.name.toLowerCase().includes(q) ||
      inq.phone.toLowerCase().includes(q) ||
      inq.packageName.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-[#F3F6FA] text-slate-900 flex flex-col lg:flex-row">
      {/* Mobile Header Bar */}
      <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-slate-200 px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img
            src={STUDIO_INFO.logoPath}
            alt="ZYN WEB STUDIO logo"
            referrerPolicy="no-referrer"
            className="w-7 h-7 rounded-full object-cover bg-[#0080F6]"
          />
          <span className="font-display font-bold text-sm text-slate-900">Admin Panel</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToSite}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer"
          >
            Website
          </button>
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            aria-label="Toggle admin menu"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sleek Studio Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 lg:z-20 h-screen w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col flex-1 overflow-y-auto">
          <div className="px-5 py-5 border-b border-slate-100 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={STUDIO_INFO.logoPath}
                alt="ZYN WEB STUDIO logo"
                referrerPolicy="no-referrer"
                className="w-9 h-9 rounded-full object-cover bg-[#0080F6] shrink-0"
              />
              <div className="min-w-0">
                <div className="font-display font-bold text-sm text-slate-900 truncate">
                  {STUDIO_INFO.name}
                </div>
                <div className="text-[11px] text-slate-500">Management Studio</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden w-8 h-8 rounded-md flex items-center justify-center text-slate-500 hover:bg-slate-100"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="p-3 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                    if (item.id === 'settings') {
                      setSettingsDraft(settings);
                      setConfirmReset(false);
                    }
                  }}
                  className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0077E6] text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.id === 'inquiries' && newInquiriesCount > 0 && (
                    <span
                      className={`text-xs font-bold tabular-nums ${
                        active ? 'text-white' : 'text-[#0077E6]'
                      }`}
                    >
                      {newInquiriesCount}
                    </span>
                  )}
                  {item.id === 'invoices' && invoices.length > 0 && (
                    <span
                      className={`text-xs font-medium tabular-nums ${
                        active ? 'text-white/90' : 'text-slate-400'
                      }`}
                    >
                      {invoices.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-100 space-y-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab('invoices');
              setSidebarOpen(false);
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>Quick Invoice</span>
          </button>

          <button
            type="button"
            onClick={onBackToSite}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to Website</span>
          </button>

          {onSignOut && (
            <button
              type="button"
              onClick={onSignOut}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 text-xs font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span>Sign Out</span>
            </button>
          )}

          {adminEmail && (
            <p className="text-[11px] text-slate-400 text-center truncate pt-0.5" title={adminEmail}>
              {adminEmail}
            </p>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10">
        <div className="max-w-[1180px] mx-auto space-y-8">
          {/* Save confirmation toast */}
          {toast && (
            <div
              role="status"
              className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium shadow-lg"
            >
              <Check className="w-4 h-4 text-[#22C55E]" />
              <span>{toast}</span>
            </div>
          )}

          {/* OVERVIEW TAB */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-1">
                  <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
                    Studio Dashboard
                  </h1>
                  <p className="text-sm text-slate-600">
                    Create invoices, track inquiries, update portfolio designs, and manage pricing
                    packages from one place. Data is saved in your browser.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('invoices')}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0077E6] hover:bg-[#0060BA] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Create Invoice</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('portfolio');
                      openNewProject();
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Design</span>
                  </button>
                </div>
              </div>

              {/* Financial + Studio KPIs */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {[
                  {
                    label: 'Total Billed',
                    value: `Rs. ${formatRs(totalBilled)}`,
                    sub: `${invoices.length} saved invoice${invoices.length === 1 ? '' : 's'}`,
                    tab: 'invoices' as AdminTab,
                    accent: true,
                  },
                  {
                    label: 'Pending Balance',
                    value: `Rs. ${formatRs(totalPending)}`,
                    sub: 'Remaining to collect',
                    tab: 'invoices' as AdminTab,
                    accent: false,
                  },
                  {
                    label: 'Client Inquiries',
                    value: String(inquiries.length),
                    sub: `${newInquiriesCount} new waiting`,
                    tab: 'inquiries' as AdminTab,
                    accent: false,
                  },
                  {
                    label: 'Portfolio Designs',
                    value: String(projects.length),
                    sub: `${packages.length} active packages`,
                    tab: 'portfolio' as AdminTab,
                    accent: false,
                  },
                ].map((stat) => (
                  <button
                    key={stat.label}
                    type="button"
                    onClick={() => setActiveTab(stat.tab)}
                    className={`rounded-xl p-5 text-left transition-colors cursor-pointer border ${
                      stat.accent
                        ? 'bg-[#0077E6] border-[#0077E6] text-white'
                        : 'bg-white border-slate-200 hover:border-[#0077E6] text-slate-900'
                    }`}
                  >
                    <div
                      className={`text-xs font-medium ${
                        stat.accent ? 'text-white/85' : 'text-slate-500'
                      }`}
                    >
                      {stat.label}
                    </div>
                    <div className="font-display text-2xl sm:text-3xl font-extrabold mt-1.5 tabular-nums truncate">
                      {stat.value}
                    </div>
                    <div
                      className={`text-xs mt-1 ${
                        stat.accent ? 'text-white/80' : 'text-slate-500'
                      }`}
                    >
                      {stat.sub}
                    </div>
                  </button>
                ))}
              </div>

              {/* Dual Column Summary */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Invoices */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
                  <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
                    <h2 className="font-display font-bold text-base text-slate-900">
                      Recent Invoices
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('invoices')}
                      className="text-xs font-semibold text-[#0077E6] hover:underline cursor-pointer"
                    >
                      Open Builder
                    </button>
                  </div>

                  {invoices.length === 0 ? (
                    <div className="p-8 text-center text-sm text-slate-500 flex-1 flex flex-col items-center justify-center gap-3">
                      <span>No invoices saved yet.</span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('invoices')}
                        className="text-xs font-semibold text-[#0077E6] hover:underline cursor-pointer"
                      >
                        Create your first invoice →
                      </button>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {invoices.slice(0, 5).map((inv) => (
                        <button
                          key={inv.id}
                          type="button"
                          onClick={() => {
                            setInvoiceDraftSeed(inv);
                            setActiveTab('invoices');
                          }}
                          className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 text-left cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-sm text-slate-900 truncate">
                              {inv.invoiceNumber} · {inv.clientName}
                            </div>
                            <div className="text-xs text-slate-500 truncate">
                              {inv.websitePackage} · {inv.status}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-sm font-bold text-slate-900 tabular-nums">
                              Rs. {formatRs(inv.totalAmount)}
                            </div>
                            <div className="text-[11px] text-[#0056B3] tabular-nums">
                              Due: Rs. {formatRs(calculateRemaining(inv))}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Recent Inquiries */}
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
                  <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
                    <h2 className="font-display font-bold text-base text-slate-900">
                      Recent Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('inquiries')}
                      className="text-xs font-semibold text-[#0077E6] hover:underline cursor-pointer"
                    >
                      View all
                    </button>
                  </div>

                  {inquiries.length === 0 ? (
                    <div className="p-8 text-center text-sm text-slate-500 flex-1 flex items-center justify-center">
                      Any message submitted from the Contact Form will appear here.
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {inquiries.slice(0, 5).map((inq) => (
                        <div
                          key={inq.id}
                          className="px-5 py-3.5 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="font-semibold text-sm text-slate-900 truncate">
                              {inq.name}
                            </div>
                            <div className="text-xs text-slate-500 truncate">
                              {inq.packageName} · {inq.createdAt}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => createInvoiceFromInquiry(inq)}
                            className="px-3 py-1.5 rounded-lg bg-[#EAF2FB] hover:bg-[#DBEAFE] text-[#0077E6] text-xs font-semibold shrink-0 cursor-pointer"
                          >
                            Make Invoice
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* INVOICES TAB */}
          {activeTab === 'invoices' && (
            <InvoiceManager
              draftSeed={invoiceDraftSeed}
              onDraftSeedConsumed={clearInvoiceSeed}
              onNotify={showToast}
            />
          )}

          {/* PORTFOLIO TAB */}
          {activeTab === 'portfolio' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display font-bold text-2xl text-slate-900">
                    Portfolio Designs
                  </h1>
                  <p className="text-sm text-slate-600">
                    Add, edit, or remove website designs shown on the main page.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative flex-1 sm:w-56">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={portfolioSearch}
                      onChange={(e) => setPortfolioSearch(e.target.value)}
                      placeholder="Search designs…"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={openNewProject}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#0077E6] hover:bg-[#0060BA] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Design</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {visibleProjects.map((project) => (
                  <div
                    key={project.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
                  >
                    <BrowserMockup
                      variant={project.variant}
                      imageUrl={project.imageUrl}
                      title={project.title}
                    />
                    <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-1">
                        <div className="text-xs text-slate-500">
                          {project.category} · {project.deliveryDays}
                        </div>
                        <h3 className="font-display font-bold text-base text-slate-900">
                          {project.title}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2">{project.summary}</p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditProject(project)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteProject(project.id);
                            showToast('Design deleted.');
                          }}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-red-200 hover:bg-red-50 text-xs font-semibold text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PRICING TAB */}
          {activeTab === 'pricing' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display font-bold text-2xl text-slate-900">
                  Pricing Packages
                </h1>
                <p className="text-sm text-slate-600">
                  Update package names, prices, delivery times, features, and WhatsApp order
                  messages.
                </p>
              </div>

              <div className="space-y-4">
                {packages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
                  >
                    {editingPkgId === pkg.id && pkgDraft ? (
                      <form onSubmit={handleSavePackage} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-700">
                              Package Name
                            </label>
                            <input
                              type="text"
                              value={pkgDraft.name}
                              onChange={(e) => setPkgDraft({ ...pkgDraft, name: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-700">Price</label>
                            <input
                              type="text"
                              value={pkgDraft.price}
                              onChange={(e) => setPkgDraft({ ...pkgDraft, price: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm tabular-nums"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-medium text-slate-700">
                              Delivery Label
                            </label>
                            <input
                              type="text"
                              value={pkgDraft.delivery}
                              onChange={(e) =>
                                setPkgDraft({ ...pkgDraft, delivery: e.target.value })
                              }
                              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-medium text-slate-700">Summary</label>
                          <textarea
                            rows={2}
                            value={pkgDraft.summary}
                            onChange={(e) => setPkgDraft({ ...pkgDraft, summary: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-medium text-slate-700">
                            Features (one per line)
                          </label>
                          <textarea
                            rows={4}
                            value={pkgFeaturesText}
                            onChange={(e) => setPkgFeaturesText(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-medium text-slate-700">
                            WhatsApp Order Message
                          </label>
                          <textarea
                            rows={2}
                            value={pkgDraft.whatsappMessage}
                            onChange={(e) =>
                              setPkgDraft({ ...pkgDraft, whatsappMessage: e.target.value })
                            }
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                          />
                        </div>

                        <div className="flex items-center gap-2.5">
                          <button
                            type="submit"
                            className="px-4 py-2 rounded-lg bg-[#0077E6] hover:bg-[#0060BA] text-white text-sm font-semibold cursor-pointer"
                          >
                            Save Changes
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingPkgId(null);
                              setPkgDraft(null);
                            }}
                            className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-medium cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display font-bold text-lg text-slate-900">
                              {pkg.name}
                            </h3>
                            <span className="text-sm font-bold text-[#0077E6] tabular-nums">
                              {pkg.price}
                            </span>
                            <span className="text-xs text-slate-500">· {pkg.delivery}</span>
                          </div>
                          <p className="text-sm text-slate-600 max-w-2xl">{pkg.summary}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => startEditPackage(pkg)}
                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-sm font-semibold text-slate-700 shrink-0 cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                          <span>Edit Package</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* INQUIRIES TAB */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="font-display font-bold text-2xl text-slate-900">
                    Contact Inquiries
                  </h1>
                  <p className="text-sm text-slate-600">
                    Reply directly on WhatsApp or convert any inquiry into a ready invoice.
                  </p>
                </div>
                {inquiries.length > 0 && (
                  <div className="relative w-full sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={inquirySearch}
                      onChange={(e) => setInquirySearch(e.target.value)}
                      placeholder="Search inquiries…"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-white text-sm"
                    />
                  </div>
                )}
              </div>

              {visibleInquiries.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
                  <Inbox className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="font-semibold text-slate-900 text-sm">
                    {inquiries.length === 0 ? 'No inquiries yet' : 'No matching inquiries'}
                  </p>
                  <p className="text-xs text-slate-500">
                    When a client fills out your Contact Form, their details will be listed here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {visibleInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                            <span className="font-display font-bold text-base text-slate-900">
                              {inq.name}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{inq.createdAt}</span>
                          </div>
                          <div className="text-xs font-medium text-[#0077E6]">{inq.packageName}</div>
                          <div className="text-xs text-slate-600 tabular-nums">
                            WhatsApp: {inq.phone}
                            {inq.email ? ` · Email: ${inq.email}` : ''}
                          </div>
                        </div>

                        <select
                          aria-label="Update inquiry status"
                          value={inq.status}
                          onChange={(e) =>
                            updateInquiryStatus(inq.id, e.target.value as InquiryStatus)
                          }
                          className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 bg-white self-start"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>

                      <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-lg p-3.5 border border-slate-100">
                        {inq.message}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={buildWhatsAppLink(
                            `Assalam-o-Alaikum ${inq.name}! Thank you for contacting ZYN WEB STUDIO regarding "${inq.packageName}".`,
                            inq.phone
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-semibold transition-colors"
                        >
                          <WhatsAppSolidIcon className="w-3.5 h-3.5" />
                          <span>Reply on WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => createInvoiceFromInquiry(inq)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0077E6] hover:bg-[#0060BA] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Make Invoice</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            deleteInquiry(inq.id);
                            showToast('Inquiry deleted.');
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 text-xs font-semibold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* REVIEWS TAB */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display font-bold text-2xl text-slate-900">Client Reviews</h1>
                <p className="text-sm text-slate-600">
                  Manage honest client reviews submitted through your website review form.
                </p>
              </div>

              {reviews.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
                  <Star className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="font-semibold text-slate-900 text-sm">No reviews submitted yet</p>
                  <p className="text-xs text-slate-500">
                    Real reviews submitted by clients will appear here for moderation.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={`w-4 h-4 ${
                                  s <= rev.rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-slate-200'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-slate-500 tabular-nums">
                            {rev.createdAt}
                          </span>
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">“{rev.comment}”</p>
                        <div className="text-xs text-slate-500">
                          <span className="font-semibold text-slate-900">{rev.author}</span>
                          {rev.business ? ` · ${rev.business}` : ''} · {rev.projectType}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          deleteReview(rev.id);
                          showToast('Review removed.');
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-red-200 hover:bg-red-50 text-xs font-semibold text-red-600 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display font-bold text-2xl text-slate-900">Studio Settings</h1>
                <p className="text-sm text-slate-600">
                  Update your WhatsApp number, email address, tagline, and social media links.
                </p>
              </div>

              <form
                onSubmit={handleSaveSettings}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 max-w-2xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-slate-800">
                      Display WhatsApp Number
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.phoneDisplay}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, phoneDisplay: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm tabular-nums"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-slate-800">
                      WhatsApp Link Number (with 92)
                    </label>
                    <input
                      type="text"
                      value={settingsDraft.whatsappNumber}
                      onChange={(e) =>
                        setSettingsDraft({ ...settingsDraft, whatsappNumber: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-800">Contact Email</label>
                  <input
                    type="email"
                    value={settingsDraft.email}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-800">Footer Tagline</label>
                  <input
                    type="text"
                    value={settingsDraft.tagline}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, tagline: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-800">Facebook URL</label>
                  <input
                    type="url"
                    value={settingsDraft.facebook}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, facebook: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-800">Instagram URL</label>
                  <input
                    type="url"
                    value={settingsDraft.instagram}
                    onChange={(e) =>
                      setSettingsDraft({ ...settingsDraft, instagram: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-800">TikTok URL</label>
                  <input
                    type="url"
                    value={settingsDraft.tiktok}
                    onChange={(e) => setSettingsDraft({ ...settingsDraft, tiktok: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-lg bg-[#0077E6] hover:bg-[#0060BA] text-white text-sm font-semibold cursor-pointer"
                  >
                    Save Settings
                  </button>

                  {!confirmReset ? (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-600 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Default Content</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-red-600 font-medium">Reset to defaults?</span>
                      <button
                        type="button"
                        onClick={() => {
                          resetAllData();
                          setConfirmReset(false);
                          showToast('Default portfolio, pricing & settings restored.');
                        }}
                        className="px-3 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                      >
                        Yes, Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="px-3 py-1 rounded border border-slate-300 text-xs text-slate-700 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </main>

      {/* Add / Edit Portfolio Design Modal */}
      {showProjectForm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setShowProjectForm(false)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display font-bold text-xl text-slate-900">
                {editingProject ? 'Edit Portfolio Design' : 'Add New Portfolio Design'}
              </h2>
              <button
                type="button"
                onClick={() => setShowProjectForm(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">Design Title *</label>
                  <input
                    type="text"
                    required
                    value={projTitle}
                    onChange={(e) => setProjTitle(e.target.value)}
                    placeholder="e.g. Modern Clothing Store"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">Category</label>
                  <select
                    value={projCategory}
                    onChange={(e) =>
                      setProjCategory(e.target.value as Exclude<PortfolioCategory, 'All'>)
                    }
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                  >
                    {PORTFOLIO_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">Package Label</label>
                  <input
                    type="text"
                    value={projPackageRef}
                    onChange={(e) => setProjPackageRef(e.target.value)}
                    placeholder="STANDARD PLAN"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">Delivery Time</label>
                  <input
                    type="text"
                    value={projDelivery}
                    onChange={(e) => setProjDelivery(e.target.value)}
                    placeholder="e.g. 3–5 Days"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">Short Description</label>
                <textarea
                  rows={2}
                  value={projSummary}
                  onChange={(e) => setProjSummary(e.target.value)}
                  placeholder="Describe the website design and key features..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    Live Website URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={projLiveUrl}
                    onChange={(e) => setProjLiveUrl(e.target.value)}
                    placeholder="https://example.com"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    Project Value Tag (Optional)
                  </label>
                  <input
                    type="text"
                    value={projValue}
                    onChange={(e) => setProjValue(e.target.value)}
                    placeholder="e.g. Rs. 95,000"
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">
                  Built-in Preview Layout
                </label>
                <select
                  value={projVariant}
                  onChange={(e) => setProjVariant(e.target.value as MockupVariant)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  {MOCKUP_VARIANTS.map((v) => (
                    <option key={v.value} value={v.value}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-700">
                  Upload Design Screenshot (Optional)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Choose Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  {projImageUrl && (
                    <button
                      type="button"
                      onClick={() => setProjImageUrl('')}
                      className="text-xs text-red-600 hover:underline cursor-pointer"
                    >
                      Remove uploaded image
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">
                  Key Features (one per line)
                </label>
                <textarea
                  rows={3}
                  value={projHighlights}
                  onChange={(e) => setProjHighlights(e.target.value)}
                  placeholder="Mobile-friendly layout&#10;WhatsApp button setup"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowProjectForm(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#0077E6] hover:bg-[#0060BA] text-white text-sm font-semibold cursor-pointer"
                >
                  {editingProject ? 'Save Changes' : 'Add Design'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
