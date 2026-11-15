import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { CmsPublicData, MediaAsset } from '../types/cms';

interface AdminSession {
  id: string;
  email: string;
  name: string;
}

interface CmsContextValue {
  data: CmsPublicData | null;
  loading: boolean;
  error: string | null;
  refreshPublicData: () => Promise<void>;
  getMediaById: (id: string | null | undefined) => MediaAsset | undefined;
  adminToken: string | null;
  adminUser: AdminSession | null;
  needsInitialSetup: boolean;
  authChecked: boolean;
  setAdminSession: (token: string | null, user: AdminSession | null) => void;
  refreshAuthStatus: () => Promise<void>;
  logoutAdmin: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);
const TOKEN_KEY = 'ppf_admin_session_token';

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<CmsPublicData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [adminToken, setAdminToken] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  });
  const [adminUser, setAdminUser] = useState<AdminSession | null>(null);
  const [needsInitialSetup, setNeedsInitialSetup] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);

  const refreshPublicData = useCallback(async () => {
    try {
      const res = await fetch('/api/public/bootstrap');
      if (!res.ok) throw new Error('Failed to load project data');
      const json = (await res.json()) as CmsPublicData;
      setData(json);
      setError(null);
      if (json.siteSettings?.seoTitle) {
        document.title = json.siteSettings.seoTitle;
      }
    } catch (err: any) {
      setError(err?.message || 'Unable to connect to server');
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshAuthStatus = useCallback(async () => {
    try {
      const headers: HeadersInit = {};
      const token = sessionStorage.getItem(TOKEN_KEY);
      if (token) headers['Authorization'] = `Bearer ${token}`;
      const res = await fetch('/api/auth/status', { headers });
      if (res.ok) {
        const json = await res.json();
        setNeedsInitialSetup(Boolean(json.needsInitialSetup));
        if (json.authenticated && json.admin) {
          setAdminUser(json.admin);
          if (token) setAdminToken(token);
        } else {
          setAdminUser(null);
          setAdminToken(null);
          sessionStorage.removeItem(TOKEN_KEY);
        }
      }
    } catch {
      // keep unauthenticated
    } finally {
      setAuthChecked(true);
    }
  }, []);

  useEffect(() => {
    refreshPublicData();
    refreshAuthStatus();
  }, [refreshPublicData, refreshAuthStatus]);

  const setAdminSession = useCallback(
    (token: string | null, user: AdminSession | null) => {
      try {
        if (token) sessionStorage.setItem(TOKEN_KEY, token);
        else sessionStorage.removeItem(TOKEN_KEY);
      } catch {
        // ignore storage errors
      }
      setAdminToken(token);
      setAdminUser(user);
      setNeedsInitialSetup(false);
      setAuthChecked(true);
    },
    []
  );

  const logoutAdmin = useCallback(async () => {
    try {
      const headers: HeadersInit = {};
      if (adminToken) headers['Authorization'] = `Bearer ${adminToken}`;
      await fetch('/api/auth/logout', { method: 'POST', headers });
    } finally {
      setAdminSession(null, null);
    }
  }, [adminToken, setAdminSession]);

  const getMediaById = useCallback(
    (id: string | null | undefined) => {
      if (!id || !data) return undefined;
      return data.mediaAssets.find((m) => m.id === id);
    },
    [data]
  );

  return (
    <CmsContext.Provider
      value={{
        data,
        loading,
        error,
        refreshPublicData,
        getMediaById,
        adminToken,
        adminUser,
        needsInitialSetup,
        authChecked,
        setAdminSession,
        refreshAuthStatus,
        logoutAdmin,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCms must be used inside CmsProvider');
  return ctx;
}
