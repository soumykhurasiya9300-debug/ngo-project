import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const AdminLoginPage: React.FC = () => {
  const {
    adminUser,
    needsInitialSetup,
    authChecked,
    setAdminSession,
  } = useCms();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'login' | 'setup' | 'recover'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [recoveryPhrase, setRecoveryPhrase] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  useEffect(() => {
    if (authChecked && adminUser) {
      navigate('/admin', { replace: true });
    } else if (authChecked && needsInitialSetup) {
      setMode('setup');
    }
  }, [authChecked, adminUser, needsInitialSetup, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    setSubmitting(true);

    const parseJsonSafe = async (res: Response) => {
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        throw new Error('Admin CMS backend is not available on static deployments.');
      }
      return res.json();
    };

    try {
      if (mode === 'setup') {
        const res = await fetch('/api/auth/setup', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password, recoveryPhrase }),
        });
        const json = await parseJsonSafe(res);
        if (!res.ok) throw new Error(json.error || 'Setup failed');
        setAdminSession(json.token, json.admin);
        navigate('/admin', { replace: true });
      } else if (mode === 'recover') {
        const res = await fetch('/api/auth/recover', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            recoveryPhrase,
            newPassword: password,
          }),
        });
        const json = await parseJsonSafe(res);
        if (!res.ok) throw new Error(json.error || 'Recovery failed');
        setAdminSession(json.token, json.admin);
        navigate('/admin', { replace: true });
      } else {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        });
        const json = await parseJsonSafe(res);
        if (!res.ok) throw new Error(json.error || 'Login failed');
        setAdminSession(json.token, json.admin);
        navigate('/admin', { replace: true });
      }
    } catch (err: any) {
      setErrorMsg(err?.message || 'Authentication failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#F7F5ED] flex items-center justify-center p-6">
        <p className="text-sm text-[#344B37]">Verifying session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F5ED] flex flex-col justify-center items-center p-5">
      <div className="w-full max-w-md space-y-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#344B37] hover:text-[#173D32]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Return to Public Website
        </Link>

        <div className="bg-white rounded-2xl border border-[#173D32]/12 shadow-sm p-7 md:p-9 space-y-6">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#173D32] text-[#F7F5ED] flex items-center justify-center">
              {mode === 'setup' ? (
                <ShieldCheck className="w-5 h-5" />
              ) : mode === 'recover' ? (
                <KeyRound className="w-5 h-5" />
              ) : (
                <Lock className="w-5 h-5" />
              )}
            </div>
            <h1 className="font-serif text-3xl font-medium text-[#173D32]">
              {mode === 'setup'
                ? 'Initial Administrator Setup'
                : mode === 'recover'
                ? 'Recover Admin Access'
                : 'Administrator Sign In'}
            </h1>
            <p className="text-sm text-[#292D29]/75 leading-relaxed">
              {mode === 'setup'
                ? 'Configure the sole administrator account for People\'s Peace Foundation CMS. Public sign-up is permanently disabled once created.'
                : mode === 'recover'
                ? 'Enter your registered administrator email and recovery passphrase to set a new password.'
                : 'Restricted content management workspace for authorized project administrators.'}
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800"
            >
              {errorMsg}
            </div>
          )}

          {infoMsg && (
            <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              {infoMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'setup' && (
              <div>
                <label className="block text-xs font-medium text-[#173D32] mb-1.5">
                  Administrator Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Project Administrator"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#173D32]/20 bg-[#F7F5ED]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#173D32]"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.org"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#173D32]/20 bg-[#F7F5ED]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#173D32]"
              />
            </div>

            {(mode === 'setup' || mode === 'recover') && (
              <div>
                <label className="block text-xs font-medium text-[#173D32] mb-1.5">
                  Recovery Passphrase {mode === 'setup' ? '(Keep safe for password reset)' : ''}
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={recoveryPhrase}
                  onChange={(e) => setRecoveryPhrase(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#173D32]/20 bg-[#F7F5ED]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#173D32]"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1.5">
                {mode === 'recover' ? 'New Password' : 'Password'}
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#173D32]/20 bg-[#F7F5ED]/50 text-sm focus:outline-none focus:ring-2 focus:ring-[#173D32]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-[#173D32] text-[#F7F5ED] text-sm font-medium hover:bg-[#344B37] disabled:opacity-60 transition-colors"
            >
              {submitting
                ? 'Please wait...'
                : mode === 'setup'
                ? 'Create Administrator Account'
                : mode === 'recover'
                ? 'Reset Password & Sign In'
                : 'Sign In to Dashboard'}
            </button>
          </form>

          {!needsInitialSetup && (
            <div className="pt-2 border-t border-[#173D32]/10 text-center">
              {mode === 'login' ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setMode('recover');
                  }}
                  className="text-xs font-medium text-[#344B37] hover:text-[#173D32] underline"
                >
                  Forgot password? Recover with passphrase
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg(null);
                    setMode('login');
                  }}
                  className="text-xs font-medium text-[#344B37] hover:text-[#173D32] underline"
                >
                  Back to Sign In
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
