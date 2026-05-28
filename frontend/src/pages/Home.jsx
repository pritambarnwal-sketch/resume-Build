import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getLatestDossier } from '../api/client';

const ACCENT_GRADIENT = 'linear-gradient(135deg, #6366f1, #c084fc 50%, #f472b6)';

function MonoEyebrow({ children }) {
  return (
    <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/40 mb-4">
      {children}
    </p>
  );
}

export default function Home() {
  const [dossier, setDossier] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLatestDossier()
      .then((d) => {
        if (d && d._id) setDossier(d);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const projects = dossier?.projects || (dossier?.capstoneProject ? [dossier.capstoneProject] : []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#0a0e1a]">
        <span className="w-6 h-6 border-2 border-white/15 border-t-white/70 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-[#0a0e1a]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 sm:py-20">
        {/* Page header */}
        <div className="mb-12">
          <MonoEyebrow>Dashboard</MonoEyebrow>
          <h1
            className="font-medium text-white text-4xl sm:text-5xl leading-[1.05]"
            style={{ letterSpacing: '-0.02em' }}
          >
            {dossier ? `Welcome back, ${dossier.profile?.name?.split(' ')[0] || 'there'}.` : 'Welcome,'}
            <br />
            <span className="text-white/45">
              {dossier ? 'your dossier is ready to share.' : 'let’s build your first dossier.'}
            </span>
          </h1>
        </div>

        {!dossier ? (
          // Empty state — promo card matching CTA section pattern from landing
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.14] bg-[#0a0e1a] p-10 sm:p-14 text-center">
            <div
              className="absolute inset-0 pointer-events-none opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '56px 56px',
              }}
            />
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(99, 102, 241, 0.2), transparent 65%)',
              }}
            />
            <div className="relative">
              <h2
                className="font-medium text-white text-3xl sm:text-4xl leading-[1.05] max-w-xl mx-auto"
                style={{ letterSpacing: '-0.02em' }}
              >
                Create your first dossier.
              </h2>
              <p className="mt-5 text-white/55 max-w-md mx-auto leading-relaxed">
                A professional LaTeX resume and a public web portfolio, built section by section.
              </p>
              <div className="mt-10 flex justify-center">
                <Link
                  to="/build"
                  className="group inline-flex items-center gap-2 pl-1.5 pr-5 py-1.5 rounded-full bg-white text-[#0a0e1a] text-[14px] font-medium hover:bg-white/90 transition-colors"
                >
                  <span
                    className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-md bg-[#0a0e1a] text-white text-[11px]"
                    aria-hidden="true"
                  >
                    ⌘
                  </span>
                  Start building
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Action row */}
            <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <MonoEyebrow>Your dossier</MonoEyebrow>
                <p className="text-white/55 text-sm max-w-md leading-relaxed">
                  An overview of what reviewers will see. Edit any section to update your dossier.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to="/app/profile"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-white text-[13px] font-medium hover:bg-white/[0.04] transition-colors"
                >
                  View profile
                </Link>
                <Link
                  to="/build"
                  className="inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full bg-white text-[#0a0e1a] text-[13px] font-medium hover:bg-white/90 transition-colors"
                >
                  <span
                    className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-md bg-[#0a0e1a] text-white text-[11px]"
                    aria-hidden="true"
                  >
                    ⌘
                  </span>
                  Edit dossier
                </Link>
              </div>
            </div>

            {/* Hairline bento: Core / Skills / Achievements */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.12] rounded-2xl overflow-hidden border border-white/[0.14]">
              {/* Core information */}
              <div className="p-7 bg-[#0a0e1a]">
                <p className="font-mono text-[10px] tracking-[0.22em] text-white/35 uppercase mb-6">
                  Core information
                </p>
                <div className="flex items-center gap-4">
                  {dossier.profile?.photoUrl ? (
                    <img
                      src={dossier.profile.photoUrl}
                      alt=""
                      className="w-14 h-14 rounded-xl object-cover border border-white/10"
                    />
                  ) : (
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center text-white text-base font-medium"
                      style={{ background: ACCENT_GRADIENT }}
                    >
                      {(dossier.profile?.name || 'U').charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-medium text-white text-[15px] truncate">{dossier.profile?.name || '—'}</p>
                    <p className="text-[13px] text-white/65 truncate">{dossier.profile?.role || 'Role not set'}</p>
                    <p className="text-[11px] font-mono text-white/40 truncate mt-0.5">
                      {dossier.profile?.location || '—'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="p-7 bg-[#0a0e1a]">
                <p className="font-mono text-[10px] tracking-[0.22em] text-white/35 uppercase mb-6">
                  Skills overview
                </p>
                {(() => {
                  const flat = (dossier.technicalSkills || []).flatMap((c) => c.items || []).filter(Boolean).slice(0, 8);
                  if (!flat.length) {
                    return <p className="text-sm text-white/40 italic">No skills added yet.</p>;
                  }
                  return (
                    <div className="flex flex-wrap gap-1.5">
                      {flat.map((s, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 rounded-md bg-white/[0.02] border border-white/[0.14] text-[11px] font-medium text-white/75"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  );
                })()}
              </div>

              {/* Achievements */}
              <div className="p-7 bg-[#0a0e1a]">
                <p className="font-mono text-[10px] tracking-[0.22em] text-white/35 uppercase mb-6">
                  Achievements
                </p>
                {dossier.achievements?.length > 0 ? (
                  <ul className="space-y-2">
                    {dossier.achievements.slice(0, 4).map((a, i) => (
                      <li key={i} className="flex items-start gap-2 text-[13px] text-white/75 leading-snug">
                        <svg className="w-3.5 h-3.5 text-[#4ade80] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="line-clamp-2">{a.title || a.description || 'Achievement'}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-white/40 italic">No achievements added yet.</p>
                )}
              </div>
            </div>

            {/* Projects */}
            <div className="mt-10">
              <div className="flex items-baseline justify-between mb-5">
                <MonoEyebrow>Projects</MonoEyebrow>
                <span className="font-mono text-[11px] text-white/35 tabular-nums">
                  {projects.length.toString().padStart(2, '0')} total
                </span>
              </div>
              {projects.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-5">
                  {projects.slice(0, 4).map((p, i) => (
                    <div
                      key={i}
                      className="p-6 rounded-2xl border border-white/[0.14] bg-[#0a0e1a] hover:border-white/15 transition-colors"
                    >
                      <p className="font-medium text-white text-[15px] mb-1 truncate" style={{ letterSpacing: '-0.01em' }}>
                        {p.title || 'Untitled project'}
                      </p>
                      <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/40 mb-3">
                        {p.role || '—'}
                      </p>
                      <p className="text-[13px] text-white/55 leading-relaxed line-clamp-3">
                        {p.description || 'No description provided.'}
                      </p>
                      {p.techStack?.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {p.techStack.slice(0, 4).map((t, j) => (
                            <span
                              key={j}
                              className="px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.14] text-[10px] font-mono text-white/65"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center">
                  <p className="text-sm text-white/45 italic">No projects added yet.</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
