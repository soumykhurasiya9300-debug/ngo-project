import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Building2,
  CalendarDays,
  CheckCircle2,
  ExternalLink,
  FileText,
  Film,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type { CmsAdminData } from '../types/cms';
import {
  PhotoManagerPanel,
  VideoManagerPanel,
} from '../components/admin/MediaManagerPanels';
import {
  FounderProfilePanel,
  JourneyManagerPanel,
  NgoProfilePanel,
  PageSectionsPanel,
  TeamManagerPanel,
  WebsiteContentPanel,
  WebsiteSettingsPanel,
} from '../components/admin/ContentEditors';

type AdminTab =
  | 'dashboard'
  | 'content'
  | 'ngo'
  | 'founder'
  | 'journey'
  | 'photos'
  | 'videos'
  | 'team'
  | 'sections'
  | 'settings';

export const AdminDashboardPage: React.FC = () => {
  const {
    adminToken,
    adminUser,
    authChecked,
    logoutAdmin,
    refreshPublicData,
  } = useCms();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [adminData, setAdminData] = useState<CmsAdminData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [confirmState, setConfirmState] = useState<{
    label: string;
    onConfirm: () => Promise<void>;
  } | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }, []);

  const apiFetch = useCallback(
    async (url: string, opts: RequestInit = {}) => {
      const headers = new Headers(opts.headers);
      if (adminToken) {
        headers.set('Authorization', `Bearer ${adminToken}`);
      }
      const res = await fetch(url, { ...opts, headers });
      if (res.status === 401) {
        navigate('/admin/login', { replace: true });
        throw new Error('Session expired. Please sign in again.');
      }
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Operation failed');
      }
      await refreshPublicData();
      return json;
    },
    [adminToken, navigate, refreshPublicData]
  );

  useEffect(() => {
    if (!authChecked) return;
    if (!adminUser) {
      navigate('/admin/login', { replace: true });
      return;
    }
    let mounted = true;
    (async () => {
      try {
        const headers: HeadersInit = {};
        if (adminToken) headers['Authorization'] = `Bearer ${adminToken}`;
        const res = await fetch('/api/admin/bootstrap', { headers });
        if (res.status === 401) {
          navigate('/admin/login', { replace: true });
          return;
        }
        if (!res.ok) throw new Error('Failed to load dashboard data');
        const json = (await res.json()) as CmsAdminData;
        if (mounted) {
          setAdminData(json);
          setErrorMsg(null);
        }
      } catch (err: any) {
        if (mounted) setErrorMsg(err?.message || 'Error loading CMS');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [authChecked, adminUser, adminToken, navigate]);

  const handleLogout = async () => {
    await logoutAdmin();
    navigate('/admin/login', { replace: true });
  };

  const confirmDelete = (label: string, fn: () => Promise<void>) => {
    setConfirmState({ label, onConfirm: fn });
  };

  const navItems: { id: AdminTab; label: string; Icon: any }[] = [
    { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
    { id: 'content', label: 'Website Content', Icon: FileText },
    { id: 'ngo', label: 'NGO Profile', Icon: Building2 },
    { id: 'founder', label: 'Founder Profile', Icon: UserCheck },
    { id: 'journey', label: 'Seven-Day Journey', Icon: CalendarDays },
    { id: 'photos', label: 'Photo Gallery', Icon: ImageIcon },
    { id: 'videos', label: 'Video Gallery', Icon: Film },
    { id: 'team', label: 'Team Management', Icon: Users },
    { id: 'sections', label: 'Page Sections', Icon: Layers },
    { id: 'settings', label: 'Website Settings', Icon: Settings },
  ];

  if (!authChecked || loading) {
    return (
      <div className="min-h-screen bg-[#F7F5ED] flex items-center justify-center p-6">
        <p className="text-sm text-[#173D32]">Loading CMS Dashboard...</p>
      </div>
    );
  }

  if (errorMsg || !adminData) {
    return (
      <div className="min-h-screen bg-[#F7F5ED] flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-2xl border border-red-200 max-w-md text-center space-y-3">
          <p className="font-serif text-xl text-[#173D32]">
            Unable to Load Dashboard
          </p>
          <p className="text-sm text-red-700">{errorMsg}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5ED] flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#173D32] text-[#F7F5ED] flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div>
              <p className="font-serif text-lg font-medium text-white">
                Field Journal CMS
              </p>
              <p className="text-[11px] text-[#B99A62] truncate mt-0.5">
                {adminUser?.email}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-white/75"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-3 space-y-1">
            {navItems.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveTab(id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors text-left ${
                  activeTab === id
                    ? 'bg-[#B99A62] text-[#173D32]'
                    : 'text-[#F7F5ED]/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-3 border-t border-white/10 space-y-1">
          <Link
            to="/"
            target="_blank"
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-[#F7F5ED]/80 hover:bg-white/10"
          >
            <ExternalLink className="w-4 h-4" />
            <span>View Public Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium text-red-200 hover:bg-red-950/50"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Viewport */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white border-b border-[#173D32]/10 px-5 md:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#173D32] hover:bg-[#E9E3D5]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-serif text-xl text-[#173D32]">
              {navItems.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>
          <span className="text-xs text-[#344B37] hidden sm:inline">
            Signed in as {adminUser?.name}
          </span>
        </header>

        <main className="p-5 md:p-8 max-w-6xl w-full mx-auto space-y-6">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { label: 'Total Photos', value: adminData.stats.totalPhotos },
                  { label: 'Total Videos', value: adminData.stats.totalVideos },
                  {
                    label: 'Journey Entries (Published)',
                    value: `${adminData.stats.publishedDays} / 7`,
                  },
                  { label: 'Team Members', value: adminData.stats.teamCount },
                  {
                    label: 'Published Media',
                    value: adminData.stats.publishedMedia,
                  },
                  {
                    label: 'Draft Media & Days',
                    value:
                      adminData.stats.draftMedia + adminData.stats.draftDays,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white rounded-2xl border border-[#173D32]/12 p-5"
                  >
                    <p className="text-xs uppercase tracking-wider text-[#344B37]/75">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-serif text-3xl text-[#173D32] tabular-nums">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-4">
                  <h2 className="font-serif text-xl text-[#173D32]">
                    Quick Actions
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab('photos')}
                      className="p-4 rounded-xl bg-[#F7F5ED] border border-[#173D32]/10 text-left hover:bg-[#E9E3D5] transition-colors"
                    >
                      <ImageIcon className="w-5 h-5 text-[#173D32] mb-2" />
                      <p className="text-sm font-medium text-[#173D32]">
                        Upload &amp; Frame Photos
                      </p>
                      <p className="text-xs text-[#292D29]/65 mt-0.5">
                        Replace placeholder images &amp; set focal points
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('journey')}
                      className="p-4 rounded-xl bg-[#F7F5ED] border border-[#173D32]/10 text-left hover:bg-[#E9E3D5] transition-colors"
                    >
                      <BookOpen className="w-5 h-5 text-[#173D32] mb-2" />
                      <p className="text-sm font-medium text-[#173D32]">
                        Edit 7-Day Field Journal
                      </p>
                      <p className="text-xs text-[#292D29]/65 mt-0.5">
                        Update daily observations &amp; reflections
                      </p>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-3">
                  <h2 className="font-serif text-xl text-[#173D32]">
                    Recent Activity
                  </h2>
                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                    {adminData.activityLog.slice(0, 8).map((log) => (
                      <div
                        key={log.id}
                        className="text-xs border-b border-[#173D32]/8 pb-2.5 last:border-0"
                      >
                        <p className="font-medium text-[#173D32]">{log.action}</p>
                        <p className="text-[#292D29]/70">{log.detail}</p>
                        <p className="text-[11px] text-[#292D29]/50 font-mono mt-0.5 tabular-nums">
                          {new Date(log.timestamp).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <WebsiteContentPanel
              adminData={adminData}
              apiFetch={apiFetch}
              onUpdateData={setAdminData}
              notify={notify}
              confirmDelete={confirmDelete}
            />
          )}

          {activeTab === 'ngo' && (
            <NgoProfilePanel
              adminData={adminData}
              apiFetch={apiFetch}
              onUpdateData={setAdminData}
              notify={notify}
              confirmDelete={confirmDelete}
            />
          )}

          {activeTab === 'founder' && (
            <FounderProfilePanel
              adminData={adminData}
              apiFetch={apiFetch}
              onUpdateData={setAdminData}
              notify={notify}
              confirmDelete={confirmDelete}
            />
          )}

          {activeTab === 'journey' && (
            <JourneyManagerPanel
              adminData={adminData}
              apiFetch={apiFetch}
              onUpdateData={setAdminData}
              notify={notify}
              confirmDelete={confirmDelete}
            />
          )}

          {activeTab === 'photos' && (
            <PhotoManagerPanel
              adminData={adminData}
              apiFetch={apiFetch}
              onUpdateData={setAdminData}
              notify={notify}
              confirmDelete={confirmDelete}
            />
          )}

          {activeTab === 'videos' && (
            <VideoManagerPanel
              adminData={adminData}
              apiFetch={apiFetch}
              onUpdateData={setAdminData}
              notify={notify}
              confirmDelete={confirmDelete}
            />
          )}

          {activeTab === 'team' && (
            <TeamManagerPanel
              adminData={adminData}
              apiFetch={apiFetch}
              onUpdateData={setAdminData}
              notify={notify}
              confirmDelete={confirmDelete}
            />
          )}

          {activeTab === 'sections' && (
            <PageSectionsPanel
              adminData={adminData}
              apiFetch={apiFetch}
              onUpdateData={setAdminData}
              notify={notify}
              confirmDelete={confirmDelete}
            />
          )}

          {activeTab === 'settings' && (
            <WebsiteSettingsPanel
              adminData={adminData}
              apiFetch={apiFetch}
              onUpdateData={setAdminData}
              notify={notify}
              confirmDelete={confirmDelete}
            />
          )}
        </main>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#173D32] text-[#F7F5ED] px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 text-xs font-medium">
          <CheckCircle2 className="w-4 h-4 text-[#B99A62]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Confirmation Dialog */}
      {confirmState && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 border border-[#173D32]/15 shadow-xl">
            <h3 className="font-serif text-xl text-[#173D32]">
              Confirm Deletion
            </h3>
            <p className="text-sm text-[#292D29]/80">
              Are you sure you want to delete <strong>{confirmState.label}</strong>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmState(null)}
                className="px-4 py-2 rounded-lg border text-xs font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  const fn = confirmState.onConfirm;
                  setConfirmState(null);
                  await fn();
                }}
                className="px-4 py-2 rounded-lg bg-red-700 text-white text-xs font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
