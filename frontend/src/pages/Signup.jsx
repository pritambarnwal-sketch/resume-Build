import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { signup } from '../api/client';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setToken } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
      const data = await signup(name.trim(), email.trim(), password);
      setToken(data.token, data.user);
      navigate('/app', { replace: true });
    } catch (err) {
      setError(err.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-6 sm:px-10 py-16 bg-[#0a0e1a] overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_75%)]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(99, 102, 241, 0.18), transparent 65%)',
        }}
      />

      <div className="relative w-full max-w-md">
        <div className="mb-10">
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/40 mb-4">
            Get started
          </p>
          <h1
            className="font-medium text-white text-4xl sm:text-5xl leading-[1.05]"
            style={{ letterSpacing: '-0.02em' }}
          >
            Create your account,
            <br />
            <span className="text-white/45">build your dossier.</span>
          </h1>
        </div>

        <div className="rounded-2xl bg-[#0a0e1a] border border-white/[0.14] p-7 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="px-3 py-2.5 rounded-md bg-red-500/[0.06] border border-red-500/20 text-[13px] text-red-300 flex items-center gap-2">
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4a2 2 0 00-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z" />
                </svg>
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="block font-mono text-[10px] tracking-[0.18em] uppercase text-white/40">
                Full name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aria Sharma"
                className="block w-full rounded-md border border-white/[0.16] bg-white/[0.02] text-white text-[14px] px-3.5 py-3 placeholder:text-white/25 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/10 focus:bg-white/[0.03] transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-[10px] tracking-[0.18em] uppercase text-white/40">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@cognizant.com"
                className="block w-full rounded-md border border-white/[0.16] bg-white/[0.02] text-white text-[14px] px-3.5 py-3 placeholder:text-white/25 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/10 focus:bg-white/[0.03] transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block font-mono text-[10px] tracking-[0.18em] uppercase text-white/40">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="block w-full rounded-md border border-white/[0.16] bg-white/[0.02] text-white text-[14px] px-3.5 py-3 placeholder:text-white/25 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/10 focus:bg-white/[0.03] transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group inline-flex items-center justify-center gap-2 w-full pl-1.5 pr-5 py-2 rounded-full bg-white text-[#0a0e1a] text-[14px] font-medium hover:bg-white/90 disabled:opacity-60 transition-colors mt-2"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-[#0a0e1a]/20 border-t-[#0a0e1a] rounded-full animate-spin" />
              ) : (
                <>
                  <span
                    className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-md bg-[#0a0e1a] text-white text-[11px]"
                    aria-hidden="true"
                  >
                    ⌘
                  </span>
                  Create account
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/[0.14] text-center">
            <p className="text-[13px] text-white/55">
              Already have an account?{' '}
              <Link to="/login" className="text-white/85 hover:text-white underline underline-offset-2 decoration-white/30 hover:decoration-white/70 transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
