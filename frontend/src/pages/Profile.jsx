import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getLatestDossier } from '../api/client';

const ACCENT_GRADIENT = 'linear-gradient(135deg, #6366f1, #c084fc 50%, #f472b6)';

function SectionHeader({ title, editStep }) {
  return (
    <div className="px-6 py-4 border-b border-white/[0.14] flex items-center justify-between gap-4">
      <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40">{title}</p>
      <Link
        to={`/build/${editStep}`}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/[0.16] text-white/65 text-[12px] font-medium hover:border-white/15 hover:text-white hover:bg-white/[0.02] transition-colors"
      >
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        Edit
      </Link>
    </div>
  );
}

function Empty({ label, ctaLabel, ctaTo }) {
  return (
    <div className="py-2">
      <p className="text-[13px] text-white/45 italic">{label}</p>
      {ctaTo && (
        <Link
          to={ctaTo}
          className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-white/65 hover:text-white transition-colors"
        >
          {ctaLabel} →
        </Link>
      )}
    </div>
  );
}

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dossier, setDossier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getLatestDossier()
      .then((d) => setDossier(d))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const p = dossier?.profile || {};
  const education = dossier?.education || [];
  const skills = dossier?.technicalSkills || [];
  const capstone = dossier?.capstoneProject || {};
  const achievements = dossier?.achievements || [];
  const volunteering = dossier?.volunteering || [];
  const sportsArts = dossier?.sportsArts || [];
  const strengths = dossier?.strengths || [];

  return (
    <div className="bg-[#0a0e1a]">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 py-12 sm:py-16">
        {/* Page header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/40 mb-4">
              Profile
            </p>
            <h1
              className="font-medium text-white text-4xl sm:text-5xl leading-[1.05]"
              style={{ letterSpacing: '-0.02em' }}
            >
              Your dossier,
              <br />
              <span className="text-white/45">at a glance.</span>
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-red-500/25 text-red-300 text-[12px] font-medium hover:bg-red-500/10 transition-colors"
          >
            Sign out
          </button>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <span className="w-6 h-6 border-2 border-white/15 border-t-white/70 rounded-full animate-spin" />
          </div>
        )}

        {error && !loading && (
          <div className="mb-8 px-3 py-2.5 rounded-md bg-red-500/[0.06] border border-red-500/20 text-[13px] text-red-300 flex items-center gap-2">
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4a2 2 0 00-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z" />
            </svg>
            {error}
          </div>
        )}

        {!loading && (
          <div className="space-y-6 pb-20">
            {/* Candidate profile */}
            <section className="rounded-2xl border border-white/[0.14] bg-[#0a0e1a] overflow-hidden">
              <SectionHeader title="Candidate profile" editStep="profile" />
              <div className="p-6 sm:p-8">
                {dossier ? (
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className="shrink-0 flex justify-center md:justify-start">
                      <div className="w-28 h-28 rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center">
                        {p.photoUrl ? (
                          <img src={p.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                          <div
                            className="w-full h-full flex items-center justify-center text-white text-3xl font-medium"
                            style={{ background: ACCENT_GRADIENT }}
                          >
                            {String(p.name || user?.name || user?.email || 'U').charAt(0).toUpperCase()}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8">
                      {[
                        ['Full name', p.name || '—'],
                        ['Email', p.email || '—'],
                        ['Phone', p.phone || '—'],
                        ['Location', p.location || '—'],
                        ['Role', p.role || '—'],
                        ['Track', p.track || '—'],
                        ['Cognizant ID', p.cognizantId || '—'],
                      ].map(([label, value]) => (
                        <div key={label}>
                          <p className="font-mono text-[10px] tracking-[0.22em] text-white/35 uppercase mb-1.5">
                            {label}
                          </p>
                          <p className="text-white text-[14px] font-medium truncate">{value}</p>
                        </div>
                      ))}

                      <div className="sm:col-span-2 flex flex-wrap gap-3 pt-2">
                        {p.linkedIn && (
                          <a
                            href={p.linkedIn}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/[0.16] text-[12px] font-medium text-white/75 hover:text-white hover:border-white/15 transition-colors"
                          >
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                            </svg>
                            LinkedIn
                          </a>
                        )}
                        {p.github && (
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/[0.16] text-[12px] font-medium text-white/75 hover:text-white hover:border-white/15 transition-colors"
                          >
                            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                            </svg>
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Empty label="No dossier yet." ctaLabel="Start building" ctaTo="/build/profile" />
                )}
              </div>
            </section>

            {/* Education */}
            <section className="rounded-2xl border border-white/[0.14] bg-[#0a0e1a] overflow-hidden">
              <SectionHeader title="Education" editStep="education" />
              <div className="p-6 sm:p-8">
                {education.length > 0 ? (
                  <div className="space-y-5">
                    {education.map((edu, i) => (
                      <div key={i} className="flex gap-4">
                        <span className="font-mono text-[11px] text-white/35 w-7 shrink-0 pt-1 tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-white text-[15px]">{edu.degree || '—'}</p>
                          <p className="text-[13px] text-white/65">{edu.institution || '—'}</p>
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            <span className="px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.14] text-[10px] font-mono text-white/65">
                              {edu.year || '—'}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.14] text-[10px] font-mono text-white/65">
                              {edu.stream || '—'}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/15 text-[10px] font-mono text-white">
                              {edu.percentage || '—'}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Empty label="No education details added yet." />
                )}
              </div>
            </section>

            {/* Skills */}
            <section className="rounded-2xl border border-white/[0.14] bg-[#0a0e1a] overflow-hidden">
              <SectionHeader title="Technical skills" editStep="skills" />
              <div className="p-6 sm:p-8">
                {skills.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {skills.map((group, i) => (
                      <div key={i}>
                        <p className="font-mono text-[10px] tracking-[0.22em] text-white/35 uppercase mb-3">
                          {group.category || 'Category'}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {(group.items || []).map((item, j) => (
                            <span
                              key={j}
                              className="px-2.5 py-1 rounded-md bg-white/[0.02] border border-white/[0.14] text-[12px] font-medium text-white/75"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Empty label="No skills added yet." />
                )}
              </div>
            </section>

            {/* Capstone */}
            <section className="rounded-2xl border border-white/[0.14] bg-[#0a0e1a] overflow-hidden">
              <SectionHeader title="Capstone project" editStep="capstone" />
              <div className="p-6 sm:p-8">
                {capstone.title ? (
                  <div className="space-y-6">
                    <div>
                      <p className="font-medium text-white text-xl mb-2" style={{ letterSpacing: '-0.01em' }}>
                        {capstone.title}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {(capstone.techStack || []).map((tech, i) => (
                          <span
                            key={i}
                            className="px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.14] text-[10px] font-mono text-white/65"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <p className="text-[14px] text-white/65 leading-relaxed">{capstone.description}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-5 border-t border-white/[0.14]">
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.22em] text-white/35 uppercase mb-3">
                          Responsibilities
                        </p>
                        <ul className="space-y-2">
                          {(capstone.responsibilities || []).map((res, i) => (
                            <li key={i} className="flex items-start gap-2 text-[13px] text-white/75 leading-snug">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-white/40 shrink-0" />
                              {res}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] tracking-[0.22em] text-white/35 uppercase mb-3">
                          Outcomes
                        </p>
                        <ul className="space-y-2">
                          {(capstone.outcomes || []).map((out, i) => (
                            <li key={i} className="flex items-start gap-2 text-[13px] text-white/75 leading-snug">
                              <svg className="w-3 h-3 text-[#4ade80] mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                              </svg>
                              {out}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Empty label="No capstone project added yet." />
                )}
              </div>
            </section>

            {/* Achievements + Volunteering side-by-side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="rounded-2xl border border-white/[0.14] bg-[#0a0e1a] overflow-hidden">
                <SectionHeader title="Achievements" editStep="achievements" />
                <div className="p-6">
                  {achievements.length > 0 ? (
                    <ul className="space-y-4">
                      {achievements.map((a, i) => (
                        <li key={i}>
                          <p className="font-medium text-white text-[14px]">{a.title}</p>
                          {a.date && <p className="font-mono text-[10px] text-white/40 mt-0.5">{a.date}</p>}
                          {a.description && (
                            <p className="text-[13px] text-white/60 mt-1.5 leading-relaxed">{a.description}</p>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Empty label="No achievements added yet." />
                  )}
                </div>
              </section>

              <section className="rounded-2xl border border-white/[0.14] bg-[#0a0e1a] overflow-hidden">
                <SectionHeader title="Volunteering" editStep="achievements" />
                <div className="p-6">
                  {volunteering.length > 0 ? (
                    <ul className="space-y-4">
                      {volunteering.map((v, i) => (
                        <li key={i}>
                          <p className="font-medium text-white text-[14px]">{v.organization}</p>
                          <p className="font-mono text-[10px] text-white/40 mt-0.5">
                            {v.role} {v.duration && `· ${v.duration}`}
                          </p>
                          {v.description && (
                            <p className="text-[13px] text-white/60 mt-1.5 leading-relaxed">{v.description}</p>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Empty label="No volunteering added yet." />
                  )}
                </div>
              </section>
            </div>

            {/* Sports & Arts */}
            <section className="rounded-2xl border border-white/[0.14] bg-[#0a0e1a] overflow-hidden">
              <SectionHeader title="Sports & arts" editStep="sports" />
              <div className="p-6 sm:p-8">
                {sportsArts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {sportsArts.map((item, i) => (
                      <div key={i} className="rounded-xl border border-white/[0.14] bg-white/[0.02] p-4">
                        <div className="flex items-baseline justify-between mb-2">
                          <p className="font-medium text-white text-[14px]">{item.name}</p>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-white/35">
                            {item.type}
                          </span>
                        </div>
                        {item.achievement && (
                          <p className="text-[13px] text-white/65 leading-relaxed">{item.achievement}</p>
                        )}
                        {item.level && (
                          <p className="font-mono text-[10px] text-white/40 mt-1.5">{item.level}</p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <Empty label="No sports or arts activities added yet." />
                )}
              </div>
            </section>

            {/* Strengths */}
            <section className="rounded-2xl border border-white/[0.14] bg-[#0a0e1a] overflow-hidden">
              <SectionHeader title="Strengths" editStep="strengths" />
              <div className="p-6 sm:p-8">
                {strengths.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {strengths.map((s, i) => (
                      <div key={i} className="p-4 rounded-xl border border-white/[0.14] bg-white/[0.02]">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                          <p className="font-medium text-white text-[14px]">{s.name}</p>
                        </div>
                        <p className="text-[12px] text-white/60 leading-relaxed">{s.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <Empty label="No strengths added yet." />
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
