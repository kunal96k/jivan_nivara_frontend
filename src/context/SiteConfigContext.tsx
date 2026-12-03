import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export interface ImpactMetricsConfig {
  peopleSupported: string | null;
  womenSheltered: string | null;
  mealsDistributed: string | null;
  medicalAssistance: string | null;
  rehabilitationSupported: string | null;
  lastUpdatedNote: string;
}

export interface ConsentedStoryRecord {
  id: string;
  slug: string;
  titleEn: string;
  titleHi: string;
  titleMr: string;
  summaryEn: string;
  summaryHi: string;
  summaryMr: string;
  bodyEn: string;
  bodyHi: string;
  bodyMr: string;
  categoryKey: string;
  publishedDate: string;
  consentVerified: boolean;
}

export interface PublicSiteConfig {
  upiId: string;
  upiQrImageUrl: string | null;
  officialEmail: string;
  maxScreenshotSizeMb: number;
  monthlyRecurringEnabled: boolean;
  impactMetrics: ImpactMetricsConfig;
  consentedStories: ConsentedStoryRecord[];
}

const DEFAULT_CONFIG: PublicSiteConfig = {
  upiId: '',
  upiQrImageUrl: null,
  officialEmail: '',
  maxScreenshotSizeMb: 5,
  monthlyRecurringEnabled: false,
  impactMetrics: {
    peopleSupported: null,
    womenSheltered: null,
    mealsDistributed: null,
    medicalAssistance: null,
    rehabilitationSupported: null,
    lastUpdatedNote: '',
  },
  consentedStories: [],
};

interface SiteConfigContextValue {
  config: PublicSiteConfig;
  loaded: boolean;
  refreshConfig: () => Promise<void>;
}

const SiteConfigContext = createContext<SiteConfigContextValue>({
  config: DEFAULT_CONFIG,
  loaded: false,
  refreshConfig: async () => {},
});

export function SiteConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<PublicSiteConfig>(DEFAULT_CONFIG);
  const [loaded, setLoaded] = useState(false);

  const refreshConfig = useCallback(async () => {
    const apiBase = String(import.meta.env.VITE_API_BASE ?? '').trim().replace(/\/+$/, '');
    const isGitHubPages =
      typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io');
    if (isGitHubPages && !apiBase) {
      setLoaded(true);
      return;
    }
    try {
      const res = await fetch(`${apiBase}/api/config`, { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as PublicSiteConfig;
        setConfig({
          ...DEFAULT_CONFIG,
          ...data,
          impactMetrics: { ...DEFAULT_CONFIG.impactMetrics, ...(data.impactMetrics ?? {}) },
          consentedStories: Array.isArray(data.consentedStories) ? data.consentedStories : [],
        });
      }
    } catch {
      // Keep clean default placeholders if backend is unavailable
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refreshConfig();
  }, [refreshConfig]);

  return (
    <SiteConfigContext.Provider value={{ config, loaded, refreshConfig }}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  return useContext(SiteConfigContext);
}
