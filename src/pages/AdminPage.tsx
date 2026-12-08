import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  FileImage,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { useSiteConfig, type ConsentedStoryRecord, type PublicSiteConfig } from '../context/SiteConfigContext';
import { VERIFIED_ORG } from '../data/siteData';
import { formatInr, type DonationStatus } from '../utils/ngoLogic';

interface AdminDonationItem {
  id: string;
  referenceNumber: string;
  fullName: string;
  mobile: string;
  email: string;
  amount: number;
  frequency: 'once' | 'monthly';
  purpose: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  pan: string;
  message: string;
  transactionId: string;
  paymentDate: string;
  paymentMethod: 'UPI';
  hasScreenshot: boolean;
  status: DonationStatus;
  adminRemark: string;
  createdAt: string;
  verifiedAt: string | null;
}

interface AdminVolunteerItem {
  id: string;
  fullName: string;
  mobile: string;
  email: string;
  city: string;
  pinCode: string;
  areaOfSupport: string;
  availability: string;
  message: string;
  preferredLanguage: string;
  createdAt: string;
}

interface AdminContactItem {
  id: string;
  name: string;
  mobile: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface DashboardPayload {
  config: PublicSiteConfig;
  pendingDonationsCount: number;
  donations: AdminDonationItem[];
  volunteers: AdminVolunteerItem[];
  contacts: AdminContactItem[];
  newsletterCount: number;
}

const ADMIN_TOKEN_KEY = 'jbnk_admin_session_token';

function getStoredToken(): string {
  try {
    return window.sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

function setStoredToken(token: string): void {
  try {
    if (token) {
      window.sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
    } else {
      window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // Ignore restricted sessionStorage environments
  }
}

export function AdminPage() {
  const { config, refreshConfig } = useSiteConfig();

  const [authLoading, setAuthLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [envPasscodeSet, setEnvPasscodeSet] = useState(false);
  const [token, setToken] = useState<string>(() => getStoredToken());
  const [authenticated, setAuthenticated] = useState(false);

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [dashboard, setDashboard] = useState<DashboardPayload | null>(null);
  const [dashLoading, setDashLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'donations' | 'config' | 'stories' | 'inbox'>('donations');
  const [statusFilter, setStatusFilter] = useState<'All' | DonationStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionBanner, setActionBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Per-donation remark editing & screenshot preview modal
  const [remarkDrafts, setRemarkDrafts] = useState<Record<string, string>>({});
  const [updatingDonationId, setUpdatingDonationId] = useState<string | null>(null);
  const [screenshotModal, setScreenshotModal] = useState<{
    referenceNumber: string;
    donorName: string;
    url: string;
  } | null>(null);

  // Config form state
  const [upiId, setUpiId] = useState<string>(VERIFIED_ORG.upiId);
  const [officialEmail, setOfficialEmail] = useState('');
  const [maxScreenshotSizeMb, setMaxScreenshotSizeMb] = useState(5);
  const [monthlyRecurringEnabled, setMonthlyRecurringEnabled] = useState(false);
  const [upiQrDataUrl, setUpiQrDataUrl] = useState<string | null>(null);
  const [removeUpiQr, setRemoveUpiQr] = useState(false);
  const [metricsForm, setMetricsForm] = useState({
    peopleSupported: '',
    womenSheltered: '',
    mealsDistributed: '',
    medicalAssistance: '',
    rehabilitationSupported: '',
    lastUpdatedNote: '',
  });
  const [savingConfig, setSavingConfig] = useState(false);

  // Story CMS form state
  const [storyForm, setStoryForm] = useState({
    titleEn: '',
    titleHi: '',
    titleMr: '',
    summaryEn: '',
    summaryHi: '',
    summaryMr: '',
    bodyEn: '',
    bodyHi: '',
    bodyMr: '',
    categoryKey: 'rehabilitation',
    consentVerified: false,
  });
  const [savingStory, setSavingStory] = useState(false);

  const loadDashboard = useCallback(
    async (sessionToken: string) => {
      setDashLoading(true);
      try {
        const res = await fetch('/api/admin/dashboard', {
          headers: { Authorization: `Bearer ${sessionToken}` },
          cache: 'no-store',
        });
        if (res.status === 401) {
          setAuthenticated(false);
          setStoredToken('');
          setToken('');
          return;
        }
        if (!res.ok) throw new Error('Unable to load dashboard.');
        const data = (await res.json()) as DashboardPayload;
        setDashboard(data);
        setUpiId(data.config.upiId || VERIFIED_ORG.upiId);
        setOfficialEmail(data.config.officialEmail || '');
        setMaxScreenshotSizeMb(data.config.maxScreenshotSizeMb || 5);
        setMonthlyRecurringEnabled(Boolean(data.config.monthlyRecurringEnabled));
        setUpiQrDataUrl(null);
        setRemoveUpiQr(false);
        setMetricsForm({
          peopleSupported: data.config.impactMetrics.peopleSupported || '',
          womenSheltered: data.config.impactMetrics.womenSheltered || '',
          mealsDistributed: data.config.impactMetrics.mealsDistributed || '',
          medicalAssistance: data.config.impactMetrics.medicalAssistance || '',
          rehabilitationSupported: data.config.impactMetrics.rehabilitationSupported || '',
          lastUpdatedNote: data.config.impactMetrics.lastUpdatedNote || '',
        });
        const drafts: Record<string, string> = {};
        for (const d of data.donations) {
          drafts[d.id] = d.adminRemark || '';
        }
        setRemarkDrafts(drafts);
      } catch (err) {
        setActionBanner({
          type: 'err',
          text: err instanceof Error ? err.message : 'Unable to fetch admin dashboard.',
        });
      } finally {
        setDashLoading(false);
      }
    },
    [],
  );

  const checkAuthStatus = useCallback(async () => {
    setAuthLoading(true);
    try {
      const currentToken = getStoredToken();
      const res = await fetch('/api/admin/auth-status', {
        headers: currentToken ? { Authorization: `Bearer ${currentToken}` } : {},
        cache: 'no-store',
      });
      if (res.ok) {
        const status = (await res.json()) as {
          needsSetup: boolean;
          envPasscodeSet: boolean;
          authenticated: boolean;
        };
        setNeedsSetup(status.needsSetup);
        setEnvPasscodeSet(status.envPasscodeSet);
        setAuthenticated(status.authenticated);
        if (status.authenticated && currentToken) {
          setToken(currentToken);
          await loadDashboard(currentToken);
        }
      }
    } finally {
      setAuthLoading(false);
    }
  }, [loadDashboard]);

  useEffect(() => {
    void checkAuthStatus();
  }, [checkAuthStatus]);

  useEffect(() => {
    return () => {
      if (screenshotModal?.url) {
        URL.revokeObjectURL(screenshotModal.url);
      }
    };
  }, [screenshotModal]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (needsSetup) {
      if (password.length < 8) {
        setAuthError('Administrator password must be at least 8 characters long.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
    }
    setAuthSubmitting(true);
    try {
      const endpoint = needsSetup ? '/api/admin/bootstrap' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setStoredToken(data.token);
      setToken(data.token);
      setAuthenticated(true);
      setNeedsSetup(false);
      setPassword('');
      setConfirmPassword('');
      await loadDashboard(data.token);
    } catch {
      setAuthError('Unable to reach server. Please try again.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    if (token) {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      }).catch(() => {});
    }
    setStoredToken('');
    setToken('');
    setAuthenticated(false);
    setDashboard(null);
  };

  const handleDonationStatusUpdate = async (donationId: string, nextStatus: DonationStatus) => {
    if (!token) return;
    setUpdatingDonationId(donationId);
    setActionBanner(null);
    try {
      const res = await fetch(`/api/admin/donations/${encodeURIComponent(donationId)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: nextStatus,
          adminRemark: remarkDrafts[donationId] || '',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update status.');
      setActionBanner({
        type: 'ok',
        text: `Donation ${data.referenceNumber} updated to "${data.status}".`,
      });
      await loadDashboard(token);
    } catch (err) {
      setActionBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to update donation status.',
      });
    } finally {
      setUpdatingDonationId(null);
    }
  };

  const handleViewScreenshot = async (donation: AdminDonationItem) => {
    if (!token) return;
    setActionBanner(null);
    try {
      const res = await fetch(`/api/admin/donations/${encodeURIComponent(donation.id)}/screenshot`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: 'Screenshot unavailable.' }));
        throw new Error(err.error || 'Unable to load screenshot.');
      }
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      if (screenshotModal?.url) URL.revokeObjectURL(screenshotModal.url);
      setScreenshotModal({
        referenceNumber: donation.referenceNumber,
        donorName: donation.fullName,
        url: objectUrl,
      });
    } catch (err) {
      setActionBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to display screenshot.',
      });
    }
  };

  const handleQrFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setActionBanner({ type: 'err', text: 'UPI QR image must be JPG, PNG, or WebP.' });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setActionBanner({ type: 'err', text: 'UPI QR image must be 5 MB or smaller.' });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUpiQrDataUrl(reader.result);
        setRemoveUpiQr(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSavingConfig(true);
    setActionBanner(null);
    try {
      const res = await fetch('/api/admin/config', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          upiId,
          officialEmail,
          maxScreenshotSizeMb,
          monthlyRecurringEnabled,
          upiQrDataUrl: upiQrDataUrl || undefined,
          removeUpiQr,
          impactMetrics: metricsForm,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save settings.');
      setActionBanner({
        type: 'ok',
        text: 'Organization UPI settings, contact email, and verified impact metrics saved.',
      });
      await Promise.all([loadDashboard(token), refreshConfig()]);
    } catch (err) {
      setActionBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to save settings.',
      });
    } finally {
      setSavingConfig(false);
    }
  };

  const handleAddStory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSavingStory(true);
    setActionBanner(null);
    try {
      const res = await fetch('/api/admin/stories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(storyForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to publish story.');
      setStoryForm({
        titleEn: '',
        titleHi: '',
        titleMr: '',
        summaryEn: '',
        summaryHi: '',
        summaryMr: '',
        bodyEn: '',
        bodyHi: '',
        bodyMr: '',
        categoryKey: 'rehabilitation',
        consentVerified: false,
      });
      setActionBanner({ type: 'ok', text: 'Consented story published to the website.' });
      await Promise.all([loadDashboard(token), refreshConfig()]);
    } catch (err) {
      setActionBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to save story.',
      });
    } finally {
      setSavingStory(false);
    }
  };

  const handleDeleteStory = async (story: ConsentedStoryRecord) => {
    if (!token) return;
    setActionBanner(null);
    try {
      const res = await fetch(`/api/admin/stories/${encodeURIComponent(story.id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Unable to remove story.');
      setActionBanner({ type: 'ok', text: `Removed story "${story.titleEn}".` });
      await Promise.all([loadDashboard(token), refreshConfig()]);
    } catch (err) {
      setActionBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to delete story.',
      });
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-[75vh] pt-[140px] pb-[100px] flex items-center justify-center bg-[#f6f6f6]">
        <p className="text-[15px] text-[#555555]">Checking administrator session...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-[82vh] pt-[140px] pb-[120px] bg-[#f6f6f6] text-[#1f1f1f]">
        <div className="max-w-[480px] mx-auto px-5">
          <div className="bg-white rounded-[12px] p-8 sm:p-10 shadow-sm border border-black/10">
            <div className="w-12 h-12 rounded-[10px] bg-[#1f1f1f] text-[#f1c777] flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
              {VERIFIED_ORG.englishName}
            </p>
            <h1 className="mt-2 text-[28px] font-bold tracking-[-0.03em]">
              {needsSetup ? 'Set Up Administrator Access' : 'Organization Admin Sign In'}
            </h1>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#555555]">
              {needsSetup
                ? 'First-time setup: create a strong password (minimum 8 characters) to manage UPI donation verification, official QR settings, and verified metrics.'
                : envPasscodeSet
                  ? 'Enter the server-configured administrator passcode to manage donation verification and site settings.'
                  : 'Sign in with your organization administrator password to review Pending Verification UPI donations and update official details.'}
            </p>

            {authError && (
              <div className="mt-5 flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-800 rounded-[8px] px-4 py-3 text-[13px]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[13px] font-semibold text-[#1f1f1f] mb-1.5">
                  {needsSetup ? 'Create Administrator Password' : 'Administrator Password'}
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={needsSetup ? 8 : 1}
                  placeholder={needsSetup ? 'Minimum 8 characters' : 'Enter administrator password'}
                  className="w-full h-[46px] px-4 rounded-[6px] border border-black/15 text-[14px] focus:outline-none focus:border-[#1f1f1f]"
                />
              </div>

              {needsSetup && (
                <div>
                  <label className="block text-[13px] font-semibold text-[#1f1f1f] mb-1.5">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={8}
                    placeholder="Re-enter password"
                    className="w-full h-[46px] px-4 rounded-[6px] border border-black/15 text-[14px] focus:outline-none focus:border-[#1f1f1f]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full h-[48px] bg-[#1f1f1f] hover:bg-[#333333] disabled:opacity-60 text-white text-[14px] font-semibold rounded-[6px] transition-colors cursor-pointer"
              >
                {authSubmitting
                  ? 'Please wait...'
                  : needsSetup
                    ? 'Save Password & Open Admin Panel'
                    : 'Sign In to Verification Portal'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const donations = dashboard?.donations ?? [];
  const filteredDonations = donations.filter((d) => {
    const matchesStatus = statusFilter === 'All' || d.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      d.referenceNumber.toLowerCase().includes(q) ||
      d.fullName.toLowerCase().includes(q) ||
      d.transactionId.toLowerCase().includes(q) ||
      d.mobile.includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f6f6f6] text-[#1f1f1f] pt-[108px] pb-[96px]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Top bar */}
        <div className="bg-white rounded-[12px] p-6 border border-black/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#c85a38]">
              ADMINISTRATION & VERIFICATION PORTAL
            </p>
            <h1 className="mt-1 text-[28px] font-bold tracking-[-0.03em]">
              {VERIFIED_ORG.englishName} · {VERIFIED_ORG.marathiName}
            </h1>
            <p className="mt-1 text-[13px] text-[#555555]">
              Verify UPI contributions against official bank statements before receipts become active.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void loadDashboard(token)}
              disabled={dashLoading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] border border-black/15 bg-white hover:bg-[#fafafa] text-[13px] font-medium cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${dashLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-[#1f1f1f] hover:bg-[#333333] text-white text-[13px] font-medium cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Summary strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-[10px] p-5 border border-black/10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#777777]">
              Pending Verification
            </p>
            <p className="mt-2 text-[32px] font-bold text-[#c85a38]">
              {dashboard?.pendingDonationsCount ?? 0}
            </p>
          </div>
          <div className="bg-white rounded-[10px] p-5 border border-black/10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#777777]">
              Total Donation Submissions
            </p>
            <p className="mt-2 text-[32px] font-bold text-[#1f1f1f]">{donations.length}</p>
          </div>
          <div className="bg-white rounded-[10px] p-5 border border-black/10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#777777]">
              Volunteer Applications
            </p>
            <p className="mt-2 text-[32px] font-bold text-[#1f1f1f]">
              {dashboard?.volunteers.length ?? 0}
            </p>
          </div>
          <div className="bg-white rounded-[10px] p-5 border border-black/10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#777777]">
              Contact Enquiries / Newsletter
            </p>
            <p className="mt-2 text-[32px] font-bold text-[#1f1f1f]">
              {dashboard?.contacts.length ?? 0} / {dashboard?.newsletterCount ?? 0}
            </p>
          </div>
        </div>

        {actionBanner && (
          <div
            className={`mt-6 px-4 py-3.5 rounded-[8px] flex items-center justify-between gap-3 text-[14px] ${
              actionBanner.type === 'ok'
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                : 'bg-red-50 border border-red-200 text-red-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {actionBanner.type === 'ok' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{actionBanner.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setActionBanner(null)}
              className="p-1 opacity-70 hover:opacity-100 cursor-pointer"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Navigation tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-b border-black/10 pb-3">
          {[
            { id: 'donations' as const, label: 'UPI Donations & Verification', icon: ShieldCheck },
            { id: 'config' as const, label: 'UPI QR, Email & Metrics', icon: Settings },
            { id: 'stories' as const, label: 'Consented Stories CMS', icon: FileImage },
            { id: 'inbox' as const, label: 'Volunteers & Enquiries', icon: Users },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] text-[13px] font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#1f1f1f] text-white'
                    : 'bg-white text-[#444444] border border-black/10 hover:bg-[#fafafa]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: DONATIONS */}
        {activeTab === 'donations' && (
          <div className="mt-6 space-y-4">
            <div className="bg-white rounded-[10px] p-4 border border-black/10 flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {(['All', 'Pending Verification', 'Verified', 'Rejected'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[#f1c777] text-[#1f1f1f]'
                        : 'bg-[#f4f4f4] text-[#555555] hover:bg-[#eaeaea]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-[280px]">
                <Search className="w-4 h-4 text-[#777777] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Ref, UTR, name, mobile..."
                  className="w-full h-[38px] pl-9 pr-3 rounded-[6px] border border-black/15 text-[13px] focus:outline-none focus:border-[#1f1f1f]"
                />
              </div>
            </div>

            {filteredDonations.length === 0 ? (
              <div className="bg-white rounded-[10px] p-10 border border-black/10 text-center text-[#555555] text-[15px]">
                No donation submissions match the selected filter.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredDonations.map((d) => (
                  <div
                    key={d.id}
                    className="bg-white rounded-[12px] p-6 border border-black/10 flex flex-col lg:flex-row lg:items-start justify-between gap-6"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-[13px] font-bold text-[#1f1f1f]">
                          {d.referenceNumber}
                        </span>
                        <span
                          className={`text-[11px] font-bold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full ${
                            d.status === 'Verified'
                              ? 'bg-emerald-100 text-emerald-800'
                              : d.status === 'Rejected'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {d.status}
                        </span>
                        <span className="text-[18px] font-bold text-[#c85a38]">
                          {formatInr(d.amount)}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1.5 text-[13px] text-[#444444]">
                        <p>
                          <strong>Donor:</strong> {d.fullName}
                        </p>
                        <p>
                          <strong>Mobile:</strong> {d.mobile || '—'}
                        </p>
                        <p>
                          <strong>Email:</strong> {d.email || '—'}
                        </p>
                        <p>
                          <strong>UTR / Txn ID:</strong>{' '}
                          <span className="font-mono font-semibold text-[#1f1f1f]">
                            {d.transactionId || '—'}
                          </span>
                        </p>
                        <p>
                          <strong>Payment Date:</strong> {d.paymentDate || '—'}
                        </p>
                        <p>
                          <strong>Purpose:</strong> {d.purpose || '—'}
                        </p>
                        <p className="sm:col-span-2 lg:col-span-3">
                          <strong>Address:</strong>{' '}
                          {[d.address, d.city, [d.state, d.pinCode].filter(Boolean).join(' ')]
                            .filter(Boolean)
                            .join(', ') || '—'}
                          {d.pan ? ` · PAN: ${d.pan}` : ''}
                        </p>
                        {d.message && (
                          <p className="sm:col-span-2 lg:col-span-3 text-[#555555]">
                            <strong>Note:</strong> {d.message}
                          </p>
                        )}
                      </div>

                      {d.hasScreenshot && (
                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => void handleViewScreenshot(d)}
                            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#c85a38] hover:underline cursor-pointer"
                          >
                            <Eye className="w-4 h-4" />
                            Inspect Optional Payment Screenshot
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="w-full lg:w-[320px] shrink-0 bg-[#fafafa] rounded-[10px] p-4 border border-black/10 space-y-3">
                      <label className="block text-[12px] font-semibold text-[#555555]">
                        Verification Remark (internal / bank reconciliation note)
                      </label>
                      <input
                        type="text"
                        value={remarkDrafts[d.id] ?? ''}
                        onChange={(e) =>
                          setRemarkDrafts((prev) => ({ ...prev, [d.id]: e.target.value }))
                        }
                        placeholder="e.g. Matched with bank UPI credit"
                        className="w-full h-[38px] px-3 rounded-[6px] border border-black/15 bg-white text-[13px]"
                      />
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          disabled={updatingDonationId === d.id}
                          onClick={() => void handleDonationStatusUpdate(d.id, 'Verified')}
                          className="py-2 rounded-[6px] bg-emerald-700 hover:bg-emerald-800 text-white text-[12px] font-semibold disabled:opacity-50 cursor-pointer"
                        >
                          Verify
                        </button>
                        <button
                          type="button"
                          disabled={updatingDonationId === d.id}
                          onClick={() =>
                            void handleDonationStatusUpdate(d.id, 'Pending Verification')
                          }
                          className="py-2 rounded-[6px] bg-amber-500 hover:bg-amber-600 text-[#1f1f1f] text-[12px] font-semibold disabled:opacity-50 cursor-pointer"
                        >
                          Pending
                        </button>
                        <button
                          type="button"
                          disabled={updatingDonationId === d.id}
                          onClick={() => void handleDonationStatusUpdate(d.id, 'Rejected')}
                          className="py-2 rounded-[6px] bg-red-600 hover:bg-red-700 text-white text-[12px] font-semibold disabled:opacity-50 cursor-pointer"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CONFIG & METRICS */}
        {activeTab === 'config' && (
          <form onSubmit={handleSaveConfig} className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-[12px] p-6 border border-black/10 space-y-5">
              <h2 className="text-[20px] font-bold">Official UPI & Contact Configuration</h2>
              <p className="text-[13px] text-[#555555]">
                Configure the organization’s real UPI ID, official QR code image, and optional
                official email address. Leave fields blank if not yet ready.
              </p>

              <div>
                <label className="block text-[13px] font-semibold mb-1.5">
                  Official Organization UPI ID
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder={`e.g. ${VERIFIED_ORG.upiId}`}
                  className="w-full h-[44px] px-3.5 rounded-[6px] border border-black/15 text-[14px]"
                />
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-1.5">
                  Official UPI QR Code Image (JPG, PNG, WebP — max 5 MB)
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  {(upiQrDataUrl || (!removeUpiQr && (dashboard?.config.upiQrImageUrl || config.upiQrImageUrl))) && (
                    <img
                      src={upiQrDataUrl || dashboard?.config.upiQrImageUrl || config.upiQrImageUrl || ''}
                      alt="Configured UPI QR"
                      className="w-28 h-28 object-contain rounded-[8px] border border-black/15 p-1 bg-white"
                    />
                  )}
                  <div className="space-y-2">
                    <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[6px] bg-[#f4f4f4] hover:bg-[#e8e8e8] text-[13px] font-semibold cursor-pointer">
                      <Upload className="w-4 h-4" />
                      Upload / Replace QR Image
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleQrFileChange}
                        className="hidden"
                      />
                    </label>
                    {(upiQrDataUrl || (dashboard?.config.upiQrImageUrl && !removeUpiQr)) && (
                      <button
                        type="button"
                        onClick={() => {
                          setUpiQrDataUrl(null);
                          setRemoveUpiQr(true);
                        }}
                        className="block text-[12px] font-semibold text-red-700 hover:underline cursor-pointer"
                      >
                        Remove current QR code
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-1.5">
                  Official Email Address (Optional Placeholder)
                </label>
                <input
                  type="email"
                  value={officialEmail}
                  onChange={(e) => setOfficialEmail(e.target.value)}
                  placeholder="Leave blank if no official email is published yet"
                  className="w-full h-[44px] px-3.5 rounded-[6px] border border-black/15 text-[14px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-semibold mb-1.5">
                    Max Donor Screenshot Size (MB)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={maxScreenshotSizeMb}
                    onChange={(e) => setMaxScreenshotSizeMb(Number(e.target.value) || 5)}
                    className="w-full h-[44px] px-3.5 rounded-[6px] border border-black/15 text-[14px]"
                  />
                </div>
                <label className="flex items-center gap-2.5 pt-6 text-[13px] font-medium cursor-pointer">
                  <input
                    type="checkbox"
                    checked={monthlyRecurringEnabled}
                    onChange={(e) => setMonthlyRecurringEnabled(e.target.checked)}
                    className="w-4 h-4"
                  />
                  Enable Monthly Recurring option (only when supported)
                </label>
              </div>
            </div>

            <div className="bg-white rounded-[12px] p-6 border border-black/10 space-y-4">
              <h2 className="text-[20px] font-bold">Verified Impact Statistics</h2>
              <p className="text-[13px] text-[#555555]">
                Enter only officially verified figures from shelter records. Any blank field will
                automatically display an honest “Updated as verified” placeholder instead of fake
                numbers.
              </p>

              {[
                { key: 'peopleSupported' as const, label: 'People Supported' },
                { key: 'womenSheltered' as const, label: 'Homeless Women Sheltered' },
                { key: 'mealsDistributed' as const, label: 'Meals Distributed' },
                { key: 'medicalAssistance' as const, label: 'Medical Assistance Provided' },
                { key: 'rehabilitationSupported' as const, label: 'Rehabilitation Cases Supported' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-[13px] font-semibold mb-1">{field.label}</label>
                  <input
                    type="text"
                    value={metricsForm[field.key]}
                    onChange={(e) =>
                      setMetricsForm((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    placeholder="Leave blank if unverified"
                    className="w-full h-[42px] px-3.5 rounded-[6px] border border-black/15 text-[14px]"
                  />
                </div>
              ))}

              <div>
                <label className="block text-[13px] font-semibold mb-1">
                  Verification Note / Date
                </label>
                <input
                  type="text"
                  value={metricsForm.lastUpdatedNote}
                  onChange={(e) =>
                    setMetricsForm((prev) => ({ ...prev, lastUpdatedNote: e.target.value }))
                  }
                  placeholder="e.g. Verified from Nashik shelter register"
                  className="w-full h-[42px] px-3.5 rounded-[6px] border border-black/15 text-[14px]"
                />
              </div>

              <button
                type="submit"
                disabled={savingConfig}
                className="w-full h-[48px] bg-[#f1c777] hover:bg-[#e5b65f] text-[#1f1f1f] text-[14px] font-bold rounded-[6px] transition-colors cursor-pointer"
              >
                {savingConfig ? 'Saving Settings...' : 'Save Official Configuration & Metrics'}
              </button>
            </div>
          </form>
        )}

        {/* TAB 3: CONSENTED STORIES CMS */}
        {activeTab === 'stories' && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleAddStory}
              className="bg-white rounded-[12px] p-6 border border-black/10 space-y-4"
            >
              <h2 className="text-[20px] font-bold flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#c85a38]" />
                Publish Verified Consented Story
              </h2>
              <p className="text-[13px] text-[#555555]">
                Only add real resident or community stories after obtaining informed consent and
                preserving dignity and privacy.
              </p>

              <div className="grid grid-cols-1 gap-3">
                <input
                  type="text"
                  required
                  value={storyForm.titleEn}
                  onChange={(e) => setStoryForm((p) => ({ ...p, titleEn: e.target.value }))}
                  placeholder="Story Title (English) *"
                  className="h-[42px] px-3.5 rounded-[6px] border border-black/15 text-[14px]"
                />
                <input
                  type="text"
                  value={storyForm.titleHi}
                  onChange={(e) => setStoryForm((p) => ({ ...p, titleHi: e.target.value }))}
                  placeholder="Story Title (Hindi — optional, falls back to English)"
                  className="h-[42px] px-3.5 rounded-[6px] border border-black/15 text-[14px]"
                />
                <input
                  type="text"
                  value={storyForm.titleMr}
                  onChange={(e) => setStoryForm((p) => ({ ...p, titleMr: e.target.value }))}
                  placeholder="Story Title (Marathi — optional, falls back to English)"
                  className="h-[42px] px-3.5 rounded-[6px] border border-black/15 text-[14px]"
                />
                <textarea
                  required
                  rows={2}
                  value={storyForm.summaryEn}
                  onChange={(e) => setStoryForm((p) => ({ ...p, summaryEn: e.target.value }))}
                  placeholder="Short Summary (English) *"
                  className="p-3 rounded-[6px] border border-black/15 text-[14px]"
                />
                <textarea
                  required
                  rows={4}
                  value={storyForm.bodyEn}
                  onChange={(e) => setStoryForm((p) => ({ ...p, bodyEn: e.target.value }))}
                  placeholder="Full Verified Story (English) *"
                  className="p-3 rounded-[6px] border border-black/15 text-[14px]"
                />
                <textarea
                  rows={3}
                  value={storyForm.bodyMr}
                  onChange={(e) => setStoryForm((p) => ({ ...p, bodyMr: e.target.value }))}
                  placeholder="Full Verified Story (Marathi — optional)"
                  className="p-3 rounded-[6px] border border-black/15 text-[14px]"
                />
              </div>

              <label className="flex items-start gap-2.5 text-[13px] text-[#333333] bg-[#f9f6ef] p-3.5 rounded-[8px] border border-[#f1c777]/60 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={storyForm.consentVerified}
                  onChange={(e) =>
                    setStoryForm((p) => ({ ...p, consentVerified: e.target.checked }))
                  }
                  className="mt-1 w-4 h-4 shrink-0"
                />
                <span>
                  I confirm this story is factual, verified by Janiv Beghar Nivara Kendra, and has
                  explicit informed permission for publication.
                </span>
              </label>

              <button
                type="submit"
                disabled={savingStory}
                className="w-full h-[46px] bg-[#1f1f1f] hover:bg-[#333333] text-white text-[14px] font-semibold rounded-[6px] cursor-pointer"
              >
                {savingStory ? 'Publishing...' : 'Publish Consented Story'}
              </button>
            </form>

            <div className="bg-white rounded-[12px] p-6 border border-black/10 space-y-4">
              <h2 className="text-[20px] font-bold">
                Published Stories ({dashboard?.config.consentedStories.length ?? 0})
              </h2>
              {(dashboard?.config.consentedStories.length ?? 0) === 0 ? (
                <p className="text-[14px] text-[#555555]">
                  No stories published yet. The public website currently displays our dignified
                  privacy-first notice until consented stories are added here.
                </p>
              ) : (
                <div className="space-y-3">
                  {dashboard?.config.consentedStories.map((st) => (
                    <div
                      key={st.id}
                      className="p-4 rounded-[8px] border border-black/10 flex items-start justify-between gap-4"
                    >
                      <div>
                        <p className="text-[12px] text-[#777777]">{st.publishedDate}</p>
                        <h3 className="text-[16px] font-bold">{st.titleEn}</h3>
                        <p className="mt-1 text-[13px] text-[#555555]">{st.summaryEn}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDeleteStory(st)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-[6px] cursor-pointer"
                        aria-label={`Remove ${st.titleEn}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: VOLUNTEERS & ENQUIRIES */}
        {activeTab === 'inbox' && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-[12px] p-6 border border-black/10">
              <h2 className="text-[20px] font-bold mb-4">
                Volunteer Applications ({dashboard?.volunteers.length ?? 0})
              </h2>
              {(dashboard?.volunteers.length ?? 0) === 0 ? (
                <p className="text-[14px] text-[#555555]">No volunteer applications yet.</p>
              ) : (
                <div className="space-y-3">
                  {dashboard?.volunteers.map((v) => (
                    <div key={v.id} className="p-4 rounded-[8px] border border-black/10 text-[13px]">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-[15px] text-[#1f1f1f]">{v.fullName}</strong>
                        <span className="text-[#777777]">{v.createdAt.slice(0, 10)}</span>
                      </div>
                      {(v.mobile || v.email || v.city || v.pinCode) && (
                        <p className="mt-1 text-[#444444]">
                          {[v.mobile, v.email, [v.city, v.pinCode].filter(Boolean).join(' ')]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      )}
                      {v.areaOfSupport && (
                        <p className="mt-1 text-[#c85a38] font-medium">
                          {v.areaOfSupport} ({v.availability})
                        </p>
                      )}
                      {v.message && <p className="mt-1.5 text-[#555555]">{v.message}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white rounded-[12px] p-6 border border-black/10">
              <h2 className="text-[20px] font-bold mb-4">
                Contact Enquiries ({dashboard?.contacts.length ?? 0})
              </h2>
              {(dashboard?.contacts.length ?? 0) === 0 ? (
                <p className="text-[14px] text-[#555555]">No contact enquiries yet.</p>
              ) : (
                <div className="space-y-3">
                  {dashboard?.contacts.map((c) => (
                    <div key={c.id} className="p-4 rounded-[8px] border border-black/10 text-[13px]">
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-[15px] text-[#1f1f1f]">{c.name}</strong>
                        <span className="text-[#777777]">{c.createdAt.slice(0, 10)}</span>
                      </div>
                      {(c.mobile || c.email) && (
                        <p className="mt-1 text-[#444444]">
                          {[c.mobile, c.email].filter(Boolean).join(' · ')}
                        </p>
                      )}
                      {c.subject && <p className="mt-1 font-semibold text-[#1f1f1f]">{c.subject}</p>}
                      {c.message && <p className="mt-1 text-[#555555]">{c.message}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Authenticated Screenshot Lightbox Modal */}
      {screenshotModal && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => {
            URL.revokeObjectURL(screenshotModal.url);
            setScreenshotModal(null);
          }}
        >
          <div
            className="bg-white rounded-[12px] max-w-[680px] w-full p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#c85a38]">
                  Optional Donor Screenshot · {screenshotModal.referenceNumber}
                </p>
                <p className="text-[15px] font-bold">{screenshotModal.donorName}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  URL.revokeObjectURL(screenshotModal.url);
                  setScreenshotModal(null);
                }}
                className="p-2 rounded-[6px] hover:bg-[#f4f4f4] cursor-pointer"
                aria-label="Close screenshot preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[12px] text-[#555555] bg-amber-50 border border-amber-200 rounded-[6px] px-3 py-2">
              Reminder: A payment screenshot is for visual reference only. Always confirm the credit
              in official bank / UPI records before marking Verified.
            </p>
            <div className="max-h-[70vh] overflow-auto rounded-[8px] border border-black/10 bg-[#fafafa] flex items-center justify-center p-2">
              <img
                src={screenshotModal.url}
                alt={`Payment screenshot for ${screenshotModal.referenceNumber}`}
                className="max-w-full max-h-[65vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
