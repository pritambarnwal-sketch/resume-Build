import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  getResumeTemplates,
  getWebTemplates,
  getLatestDossier,
  createDossier,
  updateDossier,
} from '../api/client';
import { useAuth } from '../context/AuthContext';
import StepProfile from '../components/builder/StepProfile';
import StepEducation from '../components/builder/StepEducation';
import StepTechnicalSkills from '../components/builder/StepTechnicalSkills';
import StepCapstone from '../components/builder/StepCapstone';
import StepAchievements from '../components/builder/StepAchievements';
import StepSportsArts from '../components/builder/StepSportsArts';
import StepStrengths from '../components/builder/StepStrengths';
import StepOutput from '../components/builder/StepOutput';
import StepTemplates from '../components/builder/StepTemplates';

const STEPS = [
  { id: 'profile', title: 'Profile', component: StepProfile },
  { id: 'education', title: 'Education', component: StepEducation },
  { id: 'skills', title: 'Technical Skills', component: StepTechnicalSkills },
  { id: 'capstone', title: 'Capstone Project', component: StepCapstone },
  { id: 'achievements', title: 'Achievements & Volunteering', component: StepAchievements },
  { id: 'sports', title: 'Sports & Arts', component: StepSportsArts },
  { id: 'strengths', title: 'Strengths', component: StepStrengths },
  { id: 'output', title: 'Choose output', component: StepOutput },
  { id: 'templates', title: 'Templates & Export', component: StepTemplates },
];

const PROFILE_DOSSIER_KEY = 'genc_dossier_profile';
const PORTFOLIOS_KEY = 'genc_portfolios';

const getTemplateSlug = (templateId) => {
  if (templateId === 'card') return 'showcase';
  if (templateId === 'creative') return 'creative';
  if (templateId === 'developerDark') return 'creative-pro';
  return 'developer';
};

const initialDossier = {
  profile: { name: '', email: '', phone: '', location: '', cognizantId: '', role: '', track: '', linkedIn: '', github: '' },
  education: [],
  technicalSkills: [
    { category: 'programming', items: [] },
    { category: 'fullstack', items: [] },
    { category: 'tools', items: [] },
    { category: 'certifications', items: [] },
  ],
  capstoneProject: { title: '', techStack: [], role: '', responsibilities: [], outcomes: [] },
  achievements: [],
  volunteering: [],
  sportsArts: [],
  strengths: [],
  outputType: 'both',
  resumeTemplateId: 'classic',
  webPortfolioTemplateId: 'minimal',
  enableWebPortfolio: true,
};

function mergeWithInitial(loaded) {
  if (!loaded || typeof loaded !== 'object') return initialDossier;
  const merged = JSON.parse(JSON.stringify(initialDossier));
  const walk = (target, source) => {
    if (!source || typeof source !== 'object') return;
    Object.keys(source).forEach((k) => {
      if (Array.isArray(target[k]) && Array.isArray(source[k])) {
        target[k] = source[k];
      } else if (target[k] != null && typeof target[k] === 'object' && !Array.isArray(target[k]) && source[k] != null && typeof source[k] === 'object' && !Array.isArray(source[k])) {
        walk(target[k], source[k]);
      } else if (source[k] !== undefined && source[k] !== '') {
        target[k] = source[k];
      }
    });
  };
  walk(merged, loaded);
  return merged;
}

export default function Builder() {
  const { user } = useAuth();
  const { stepId } = useParams();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (stepId) {
      const idx = STEPS.findIndex((s) => s.id === stepId);
      if (idx !== -1) setStep(idx);
    }
  }, [stepId]);

  const [data, setData] = useState(initialDossier);
  const [savedId, setSavedId] = useState(null);
  const [shareId, setShareId] = useState(null);
  const [resumeTemplates, setResumeTemplates] = useState([]);
  const [webTemplates, setWebTemplates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const [portfolios, setPortfolios] = useState([]);

  const storageKey = user?.email ? `${PROFILE_DOSSIER_KEY}_${user.email}` : null;
  const portfoliosKey = PORTFOLIOS_KEY;

  useEffect(() => {
    getResumeTemplates().then(setResumeTemplates).catch(console.error);
    getWebTemplates().then(setWebTemplates).catch(console.error);
  }, []);

  // Show form immediately with localStorage draft (if any), then sync from API in background
  useEffect(() => {
    if (storageKey) {
      try {
        const raw = localStorage.getItem(storageKey);
        const parsed = raw ? JSON.parse(raw) : null;
        if (parsed) {
          setData(mergeWithInitial(parsed));
        }
      } catch (_) {}
    }
    setLoaded(true);

    if (!storageKey) return;
    getLatestDossier()
      .then((d) => {
        if (d && d._id) {
          setData(mergeWithInitial(d));
          setSavedId(d._id);
          setShareId(d.shareId || null);
        }
      })
      .catch(() => {});

    try {
      const rawPortfolios = localStorage.getItem(portfoliosKey);
      if (rawPortfolios) {
        const parsed = JSON.parse(rawPortfolios);
        if (Array.isArray(parsed)) {
          setPortfolios(parsed);
        } else if (parsed && typeof parsed === 'object') {
          const migrated = Object.entries(parsed).map(([id, value]) => ({
            id,
            template: 'developer',
            data: value,
          }));
          setPortfolios(migrated);
          localStorage.setItem(portfoliosKey, JSON.stringify(migrated));
        }
      }
    } catch (_) {}
  }, [storageKey]);

  const update = (path, value) => {
    setData((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      const parts = path.split('.');
      let cur = next;
      for (let i = 0; i < parts.length - 1; i++) {
        const p = parts[i];
        if (!(p in cur)) cur[p] = {};
        cur = cur[p];
      }
      cur[parts[parts.length - 1]] = value;
      return next;
    });
  };

  const save = async () => {
    setLoading(true);
    setError(null);
    try {
      if (savedId) {
        const updated = await updateDossier(savedId, data);
        setShareId(updated.shareId);
      } else {
        const created = await createDossier(data);
        setSavedId(created._id);
        setShareId(created.shareId);
      }
      if (storageKey) {
        try {
          localStorage.setItem(storageKey, JSON.stringify(data));
        } catch (_) {}
      }

      try {
        const raw = localStorage.getItem(portfoliosKey);
        let list = [];
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            list = parsed;
          } else if (parsed && typeof parsed === 'object') {
            list = Object.entries(parsed).map(([id, value]) => ({
              id,
              template: 'developer',
              data: value,
            }));
          }
        }

        const templateId = data.webPortfolioTemplateId || initialDossier.webPortfolioTemplateId;
        const templateSlug = getTemplateSlug(templateId);

        let entry = list.find((p) => p.template === templateSlug);
        if (!entry) {
          let newId;
          try {
            if (window.crypto?.randomUUID) {
              newId = window.crypto.randomUUID();
            } else {
              newId = Math.random().toString(16).slice(2) + Date.now().toString(16);
            }
          } catch (_) {
            newId = Math.random().toString(16).slice(2) + Date.now().toString(16);
          }
          entry = { id: newId, template: templateSlug, data };
          list.push(entry);
        } else {
          entry.data = data;
        }

        localStorage.setItem(portfoliosKey, JSON.stringify(list));
        setPortfolios(list);
      } catch (_) {}

      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const computeStepErrors = (stepId, currentData) => {
    const errs = {};

    if (stepId === 'profile') {
      const p = currentData.profile || {};
      if (!p.email?.trim()) errs['profile.email'] = true;
      if (!p.phone?.trim()) errs['profile.phone'] = true;
      if (!p.location?.trim()) errs['profile.location'] = true;
      if (!p.role?.trim()) errs['profile.role'] = true;
      if (!p.cognizantId?.trim()) errs['profile.cognizantId'] = true;
      if (!p.track?.trim()) errs['profile.track'] = true;
      if (!p.linkedIn?.trim()) errs['profile.linkedIn'] = true;
      if (!p.github?.trim()) errs['profile.github'] = true;
    }

    if (stepId === 'education') {
      const list = currentData.education || [];
      list.forEach((edu, index) => {
        if (!edu.degree?.trim()) errs[`education.${index}.degree`] = true;
        if (!edu.institution?.trim()) errs[`education.${index}.institution`] = true;
        if (!edu.year?.trim()) errs[`education.${index}.year`] = true;
        if (!edu.stream?.trim()) errs[`education.${index}.stream`] = true;
        if (!edu.percentage?.trim()) errs[`education.${index}.percentage`] = true;
      });
    }

    if (stepId === 'skills') {
      const skills = currentData.technicalSkills || [];
      skills.forEach((group) => {
        const cat = group.category;
        (group.items || []).forEach((item, index) => {
          if (!item?.trim()) errs[`technicalSkills.${cat}.${index}`] = true;
        });
      });
    }

    if (stepId === 'capstone') {
      const cap = currentData.capstoneProject || {};
      if (!cap.title?.trim()) errs['capstoneProject.title'] = true;
      if (!cap.description?.trim()) errs['capstoneProject.description'] = true;
      if (!cap.role?.trim()) errs['capstoneProject.role'] = true;
      (cap.techStack || []).forEach((item, index) => {
        if (!item?.trim()) errs[`capstoneProject.techStack.${index}`] = true;
      });
      (cap.responsibilities || []).forEach((item, index) => {
        if (!item?.trim()) errs[`capstoneProject.responsibilities.${index}`] = true;
      });
      (cap.outcomes || []).forEach((item, index) => {
        if (!item?.trim()) errs[`capstoneProject.outcomes.${index}`] = true;
      });
    }

    if (stepId === 'achievements') {
      const achievements = currentData.achievements || [];
      achievements.forEach((a, index) => {
        if (!a.title?.trim()) errs[`achievements.${index}.title`] = true;
        if (!a.description?.trim()) errs[`achievements.${index}.description`] = true;
        if (!a.date?.trim()) errs[`achievements.${index}.date`] = true;
      });
      const volunteering = currentData.volunteering || [];
      volunteering.forEach((v, index) => {
        if (!v.organization?.trim()) errs[`volunteering.${index}.organization`] = true;
        if (!v.role?.trim()) errs[`volunteering.${index}.role`] = true;
        if (!v.description?.trim()) errs[`volunteering.${index}.description`] = true;
        if (!v.duration?.trim()) errs[`volunteering.${index}.duration`] = true;
      });
    }

    return errs;
  };

  const validateStep = (index) => {
    const s = STEPS[index];
    if (!s) return true;
    const stepId = s.id;
    const stepErrors = computeStepErrors(stepId, data);

    setValidationErrors((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((key) => {
        if (key.startsWith(`${stepId}.`)) delete next[key];
      });
      return { ...next, ...stepErrors };
    });

    return Object.keys(stepErrors).length === 0;
  };

  const validateAllRequiredSections = () => {
    const sectionIds = ['profile', 'education', 'skills', 'capstone', 'achievements'];
    const allErrors = {};
    sectionIds.forEach((id) => {
      Object.assign(allErrors, computeStepErrors(id, data));
    });
    setValidationErrors(allErrors);
    return Object.keys(allErrors).length === 0;
  };

  const currentStep = STEPS[step];
  const StepComponent = currentStep?.component;
  const currentTemplateSlug = getTemplateSlug(data.webPortfolioTemplateId || initialDossier.webPortfolioTemplateId);
  const currentPortfolio = portfolios.find((p) => p.template === currentTemplateSlug) || null;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#0a0e1a]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row gap-10 lg:items-start">

          {/* Sidebar — desktop */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-24">
            <div className="rounded-2xl border border-white/[0.14] bg-[#0a0e1a] p-5">
              <div className="mb-5 px-1">
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40 mb-3">
                  Builder steps
                </p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1 rounded-full bg-white/[0.12] overflow-hidden">
                    <div
                      className="h-full bg-white transition-all duration-500 ease-out"
                      style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
                    />
                  </div>
                  <span className="font-mono text-[11px] text-white/65 tabular-nums">
                    {Math.round(((step + 1) / STEPS.length) * 100)}%
                  </span>
                </div>
              </div>

              <nav className="flex flex-col gap-px">
                {STEPS.map((s, i) => {
                  const isActive = step === i;
                  const isPast = step > i;
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        if (i > step) {
                          const ok = validateStep(step);
                          if (!ok) return;
                        }
                        setStep(i);
                      }}
                      className={`group w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-[13px] font-medium transition-colors ${
                        isActive
                          ? 'bg-white/[0.12] text-white'
                          : isPast
                          ? 'text-white/75 hover:bg-white/[0.03] hover:text-white'
                          : 'text-white/40 hover:bg-white/[0.03] hover:text-white/75'
                      }`}
                    >
                      <span className="font-mono text-[10px] tabular-nums text-white/40 group-hover:text-white/65">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1 text-left">{s.title}</span>
                      {isPast && !isActive && (
                        <svg className="w-3.5 h-3.5 text-[#4ade80]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1 min-w-0 max-w-4xl">
            {/* Mobile step strip */}
            <header className="mb-8 lg:hidden">
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40 mb-3">
                Build dossier
              </p>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-3">
                {STEPS.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      if (i > step) {
                        const ok = validateStep(step);
                        if (!ok) return;
                      }
                      setStep(i);
                    }}
                    className={`shrink-0 w-9 h-9 rounded-md border text-[12px] font-mono tabular-nums transition-colors ${
                      step === i
                        ? 'bg-white text-[#0a0e1a] border-white'
                        : step > i
                        ? 'bg-white/[0.04] border-white/10 text-white/75'
                        : 'border-white/10 text-white/40'
                    }`}
                    aria-label={s.title}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
            </header>

            <div className="rounded-2xl border border-white/[0.14] bg-[#0a0e1a] overflow-hidden min-h-[60vh] flex flex-col">
              {error && (
                <div className="mx-6 mt-6 px-3 py-2.5 rounded-md bg-red-500/[0.06] border border-red-500/20 text-[13px] text-red-300 flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4a2 2 0 00-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z" />
                  </svg>
                  {error}
                </div>
              )}

              <div className="p-6 sm:p-10 flex-1">
                <div className="mb-8 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40 mb-2">
                      Section {String(step + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
                    </p>
                    <h2
                      className="font-medium text-white text-3xl sm:text-4xl leading-[1.05]"
                      style={{ letterSpacing: '-0.02em' }}
                    >
                      {currentStep.title}
                    </h2>
                  </div>
                  <div className="hidden sm:block">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md border text-[10px] font-mono uppercase tracking-wide ${
                      savedId
                        ? 'border-white/10 text-white/70'
                        : 'border-white/10 text-white/45'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${savedId ? 'bg-[#4ade80] animate-pulse' : 'bg-white/30'}`} />
                      {savedId ? 'Synced' : 'Draft'}
                    </span>
                  </div>
                </div>

                {StepComponent && (
                  <StepComponent
                    data={data}
                    update={update}
                    save={save}
                    dossierId={savedId}
                    setSavedId={setSavedId}
                    loading={loading}
                    savedId={savedId}
                    shareId={shareId}
                    portfolioId={currentPortfolio?.id}
                    portfolioTemplate={currentTemplateSlug}
                    resumeTemplates={resumeTemplates}
                    webTemplates={webTemplates}
                    validationErrors={validationErrors}
                    onNext={() => {
                      const ok = validateStep(step);
                      if (ok) {
                        setStep((s) => Math.min(s + 1, STEPS.length - 1));
                      }
                    }}
                    onPrev={() => setStep((s) => Math.max(s - 1, 0))}
                    isFirst={step === 0}
                    isLast={step === STEPS.length - 1}
                    onValidateAll={validateAllRequiredSections}
                  />
                )}
              </div>

              {/* Footer nav */}
              <div className="px-6 sm:px-10 py-5 border-t border-white/[0.14] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(s - 1, 0))}
                  disabled={step === 0}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-[13px] text-white/65 hover:text-white hover:bg-white/[0.04] transition-colors disabled:opacity-0"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                  </svg>
                  Back
                </button>

                <div className="flex items-center gap-3">
                  {step < STEPS.length - 1 && (
                    <button
                      type="button"
                      onClick={async () => {
                        const valid = validateStep(step);
                        if (!valid) return;
                        const ok = await save();
                        if (ok) setStep((s) => Math.min(s + 1, STEPS.length - 1));
                      }}
                      disabled={loading}
                      className="group inline-flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full bg-white text-[#0a0e1a] text-[13px] font-medium hover:bg-white/90 disabled:opacity-60 transition-colors"
                    >
                      {loading ? (
                        <span className="w-4 h-4 border-2 border-[#0a0e1a]/20 border-t-[#0a0e1a] rounded-full animate-spin" />
                      ) : (
                        <span
                          className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-md bg-[#0a0e1a] text-white text-[11px]"
                          aria-hidden="true"
                        >
                          ⌘
                        </span>
                      )}
                      {loading ? 'Saving' : 'Save & continue'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
