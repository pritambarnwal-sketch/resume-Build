import { useState, useRef, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    navigate('/');
  };

  const initial = (() => {
    const name = (user?.name || '').trim();
    const words = name.split(/\s+/).filter(Boolean);
    if (words[0]) return words[0].charAt(0).toUpperCase();
    return (user?.email || 'U').charAt(0).toUpperCase();
  })();

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0e1a] text-white font-sans antialiased selection:bg-white/15 selection:text-white">
      {/* Sticky header — matches Hero pattern */}
      <header
        className={`sticky top-0 z-50 h-16 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#0a0e1a]/70 backdrop-blur-lg border-b border-white/[0.14]'
            : 'border-b border-white/[0.14]'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-6 sm:px-10 flex items-center justify-between">
          <Link
            to={token ? '/app' : '/'}
            className="text-[15px] font-medium tracking-tight text-white inline-flex items-center gap-2"
          >
            <span aria-hidden="true" className="text-white/80">⌘</span> GenC Dossier
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-[13px] text-white/65">
            {token ? (
              <>
                <Link
                  to="/app"
                  className={`hover:text-white transition-colors ${isActive('/app') && !isActive('/app/profile') ? 'text-white' : ''}`}
                >
                  Home
                </Link>
                <Link
                  to="/build"
                  className={`hover:text-white transition-colors ${isActive('/build') ? 'text-white' : ''}`}
                >
                  Builder
                </Link>
              </>
            ) : (
              <>
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
                <a href="/#how" className="hover:text-white transition-colors">How it works</a>
                <a href="/#features" className="hover:text-white transition-colors">Features</a>
              </>
            )}
          </nav>

          <div className="flex items-center gap-3">
            {token ? (
              <div className="relative" ref={profileRef}>
                <button
                  type="button"
                  onClick={() => setProfileOpen((o) => !o)}
                  className="flex items-center gap-2 px-1.5 py-1 rounded-full hover:bg-white/[0.04] border border-white/10 hover:border-white/15 transition-colors"
                >
                  <span className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[12px] font-medium"
                    style={{ background: 'linear-gradient(135deg, #6366f1, #c084fc 50%, #f472b6)' }}
                  >
                    {initial}
                  </span>
                  <svg className={`w-3.5 h-3.5 text-white/55 mr-1 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-full mt-2 w-52 rounded-xl bg-[#0a0e1a] border border-white/[0.16] shadow-2xl shadow-black/60 z-[100] overflow-hidden">
                    <div className="px-3 py-3 border-b border-white/[0.14]">
                      <p className="text-[13px] font-medium text-white truncate">{user?.name || 'User'}</p>
                      <p className="text-[11px] font-mono text-white/45 truncate">{user?.email}</p>
                    </div>
                    <div className="p-1">
                      <Link
                        to="/app/profile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center w-full px-3 py-2 text-[13px] text-white/75 hover:text-white hover:bg-white/[0.04] rounded-md transition-colors"
                      >
                        Profile
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex items-center w-full text-left px-3 py-2 text-[13px] text-white/75 hover:text-white hover:bg-white/[0.04] rounded-md transition-colors"
                      >
                        Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden sm:inline text-[13px] text-white/65 hover:text-white transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#0a0e1a] text-[13px] font-medium hover:bg-white/90 transition-colors"
                >
                  Start free <span aria-hidden="true">→</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer — matches LandingPage exactly */}
      <footer className="border-t border-white/[0.14] bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12 grid sm:grid-cols-3 gap-10">
          <div>
            <Link to={token ? '/app' : '/'} className="text-white text-[15px] font-medium tracking-tight inline-flex items-center gap-2 mb-3">
              <span aria-hidden="true">⌘</span> GenC Dossier
            </Link>
            <p className="text-xs text-white/45 leading-relaxed max-w-xs">
              Professional dossier builder for Cognizant GenC trainees.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-white/35 uppercase mb-4">Product</p>
            <nav className="flex flex-col gap-2 text-sm">
              <Link to="/app" className="text-white/65 hover:text-white transition-colors">Home</Link>
              <Link to="/build" className="text-white/65 hover:text-white transition-colors">Builder</Link>
              <Link to="/app/profile" className="text-white/65 hover:text-white transition-colors">Profile</Link>
            </nav>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.22em] text-white/35 uppercase mb-4">Support</p>
            <nav className="flex flex-col gap-2 text-sm">
              <a href="#" className="text-white/65 hover:text-white transition-colors">Documentation</a>
              <a href="#" className="text-white/65 hover:text-white transition-colors">Help center</a>
              <a href="#" className="text-white/65 hover:text-white transition-colors">Contact</a>
            </nav>
          </div>
        </div>
        <div className="border-t border-white/[0.14]">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-white/40">
            <span>© {new Date().getFullYear()} GenC Dossier — all rights reserved</span>
            <span>v1.0 · built for GenC</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
