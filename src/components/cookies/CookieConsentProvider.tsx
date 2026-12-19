'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { COOKIE_CONFIG } from '@/config/cookies';
import type { CookieConsentState } from '@/types';

type EditablePreferences = Pick<CookieConsentState, 'analytics' | 'marketing' | 'preferences'>;

type CookieConsentContextValue = {
  consent: CookieConsentState | null;
  hasResponded: boolean;
  bannerVisible: boolean;
  settingsOpen: boolean;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (prefs: EditablePreferences) => void;
  openSettings: () => void;
  closeSettings: () => void;
};

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

function writeCookie(state: CookieConsentState) {
  const maxAge = COOKIE_CONFIG.maxAgeDays * 24 * 60 * 60;
  const payload = encodeURIComponent(
    JSON.stringify({
      essential: true,
      analytics: state.analytics,
      marketing: state.marketing,
      preferences: state.preferences,
      version: state.version,
    }),
  );
  document.cookie = `${COOKIE_CONFIG.cookieName}=${payload}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

function readStoredConsent(): CookieConsentState | null {
  try {
    const raw = window.localStorage.getItem(COOKIE_CONFIG.storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (parsed.version !== COOKIE_CONFIG.policyVersion) return null;
    return {
      essential: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      preferences: Boolean(parsed.preferences),
      updatedAt: parsed.updatedAt || new Date().toISOString(),
      version: COOKIE_CONFIG.policyVersion,
    };
  } catch {
    return null;
  }
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<CookieConsentState | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const existing = readStoredConsent();
    if (existing) {
      setConsent(existing);
    }
    setHydrated(true);
  }, []);

  const persist = useCallback((prefs: EditablePreferences) => {
    const nextState: CookieConsentState = {
      essential: true,
      analytics: prefs.analytics,
      marketing: prefs.marketing,
      preferences: prefs.preferences,
      updatedAt: new Date().toISOString(),
      version: COOKIE_CONFIG.policyVersion,
    };
    setConsent(nextState);
    try {
      window.localStorage.setItem(COOKIE_CONFIG.storageKey, JSON.stringify(nextState));
      writeCookie(nextState);
    } catch {
      // Storage may be blocked in strict private browsing modes.
    }
    setSettingsOpen(false);
  }, []);

  const acceptAll = useCallback(() => {
    persist({ analytics: true, marketing: true, preferences: true });
  }, [persist]);

  const rejectNonEssential = useCallback(() => {
    persist({ analytics: false, marketing: false, preferences: false });
  }, [persist]);

  const openSettings = useCallback(() => setSettingsOpen(true), []);
  const closeSettings = useCallback(() => setSettingsOpen(false), []);

  const value = useMemo<CookieConsentContextValue>(
    () => ({
      consent,
      hasResponded: consent !== null,
      bannerVisible: hydrated && consent === null && !settingsOpen,
      settingsOpen,
      acceptAll,
      rejectNonEssential,
      savePreferences: persist,
      openSettings,
      closeSettings,
    }),
    [consent, hydrated, settingsOpen, acceptAll, rejectNonEssential, persist, openSettings, closeSettings],
  );

  return <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>;
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error('useCookieConsent must be used within a CookieConsentProvider.');
  }
  return ctx;
}
