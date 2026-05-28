import { useState } from 'react';
import { Link } from 'react-router-dom';
import { downloadPdf } from '../../api/client';

// —— PDF Resume template icons ——
const ResumeIconClassic = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 8h20l8 8v24a2 2 0 01-2 2H10a2 2 0 01-2-2V10a2 2 0 012-2z" />
    <path d="M30 8v8h8" />
    <path d="M14 20h20M14 26h14M14 32h10" />
  </svg>
);
const ResumeIconModern = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 6h12l8 8v28a2 2 0 01-2 2H10a2 2 0 01-2-2V8a2 2 0 012-2z" />
    <path d="M22 6v8h8" />
    <rect x="14" y="20" width="8" height="2" rx="0.5" />
    <rect x="14" y="26" width="8" height="2" rx="0.5" />
    <rect x="14" y="32" width="6" height="2" rx="0.5" />
    <path d="M26 20h10M26 24h8M26 28h6" />
  </svg>
);
const ResumeIconExecutive = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 6h24a2 2 0 012 2v32a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z" />
    <path d="M12 14h24M12 20h24M12 26h18" />
    <rect x="12" y="32" width="8" height="2" rx="0.5" />
    <rect x="12" y="36" width="6" height="2" rx="0.5" />
  </svg>
);

const RESUME_ICONS = {
  classic: ResumeIconClassic,
  modern: ResumeIconModern,
  executive: ResumeIconExecutive,
};

// —— Web portfolio template icons ——
const WebIconDeveloper = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="8" width="36" height="32" rx="2" />
    <path d="M6 16h36M14 22h4M14 28h6" />
    <path d="M26 22h10M26 28h8" />
  </svg>
);
const WebIconShowcase = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="6" width="16" height="16" rx="2" />
    <rect x="26" y="6" width="16" height="16" rx="2" />
    <rect x="6" y="26" width="16" height="16" rx="2" />
    <rect x="26" y="26" width="16" height="16" rx="2" />
  </svg>
);
const WebIconCreative = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 12h32M8 20h28M8 28h24M8 36h20" />
    <path d="M40 12v24l-8-6-6 4-6-6-6 8" />
  </svg>
);

const WEB_ICONS = {
  minimal: WebIconDeveloper,
  card: WebIconShowcase,
  creative: WebIconCreative,
};

const RESUME_FEATURES = {
  classic: ['Single column', 'Blue accents', 'Print-ready'],
  modern: ['Two columns', 'Sidebar layout', 'Modern look'],
  executive: ['Compact', 'Table style', 'Formal'],
};

const WEB_FEATURES = {
  minimal: ['Hero section', 'Projects grid', 'Tech focus'],
  card: ['Card layout', 'Visual impact', 'Stand out'],
  creative: ['Bold type', 'Sections', 'Design-led'],
};

function TemplateCard({ template, icon: Icon, features = [], selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex flex-col text-left rounded-2xl border p-5 transition-colors ${
        selected
          ? 'border-white/25 bg-white/[0.04]'
          : 'border-white/[0.14] bg-[#0a0e1a] hover:border-white/15 hover:bg-white/[0.02]'
      }`}
    >
      {selected && (
        <div className="absolute top-4 right-4 w-5 h-5 rounded-full bg-white text-[#0a0e1a] flex items-center justify-center">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}
      <div
        className={`w-11 h-11 rounded-md flex items-center justify-center mb-4 border ${
          selected ? 'border-white/20 text-white' : 'border-white/[0.16] text-white/55'
        }`}
      >
        {Icon && <Icon className="w-5 h-5" />}
      </div>
      <h3 className="font-medium text-white text-base mb-1 pr-7" style={{ letterSpacing: '-0.01em' }}>
        {template.name}
      </h3>
      <p className="text-[13px] text-white/55 leading-snug mb-3 flex-1">
        {template.description}
      </p>
      <ul className="flex flex-wrap gap-1.5">
        {features.map((f) => (
          <li key={f} className="text-[10px] font-medium px-2 py-0.5 rounded bg-white/[0.02] border border-white/[0.14] text-white/65">
            {f}
          </li>
        ))}
      </ul>
    </button>
  );
}

export default function StepTemplates({
  data,
  update,
  save,
  loading,
  savedId,
  shareId,
  portfolioId,
  portfolioTemplate,
  resumeTemplates,
  webTemplates,
  onValidateAll,
}) {
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState('');
  const [copied, setCopied] = useState(false);
  const [hasClickedUpdate, setHasClickedUpdate] = useState(false);

  const outputType = data.outputType || 'both';
  const showPdf = outputType === 'pdf' || outputType === 'both';
  const showWeb = outputType === 'web' || outputType === 'both';

  const handleCopyLink = () => {
    if (!portfolioId || !portfolioTemplate) return;
    const url = `${window.location.origin}/portfolio/${portfolioTemplate}/${portfolioId}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownloadPdf = async () => {
    if (!savedId) return;
    setPdfError('');
    setPdfLoading(true);
    try {
      await downloadPdf(savedId, data.resumeTemplateId, `dossier-${shareId || 'export'}.pdf`);
    } catch (e) {
      setPdfError(e.message || 'Failed to generate PDF');
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <section className="space-y-12">
      {/* PDF resume layouts */}
      {showPdf && (
        <div>
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40 mb-4">
            PDF resume layout
          </p>
          <p className="text-[13px] text-white/55 leading-relaxed mb-6 max-w-2xl">
            Choose a professional layout for your downloadable dossier. Each design is print-ready and ATS-friendly.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {(resumeTemplates || []).map((t) => (
              <TemplateCard
                key={t.id}
                template={t}
                icon={RESUME_ICONS[t.id] || RESUME_ICONS.classic}
                features={RESUME_FEATURES[t.id] || RESUME_FEATURES.classic}
                selected={data.resumeTemplateId === t.id}
                onClick={() => update('resumeTemplateId', t.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Web portfolio layouts */}
      {showWeb && (
        <div>
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40 mb-4">
            Web portfolio
          </p>
          <p className="text-[13px] text-white/55 leading-relaxed mb-6 max-w-2xl">
            A shareable link recruiters can view online. Pick a style that matches your profile.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {(webTemplates || []).map((t) => (
              <TemplateCard
                key={t.id}
                template={t}
                icon={WEB_ICONS[t.id] || WEB_ICONS.minimal}
                features={WEB_FEATURES[t.id] || WEB_FEATURES.minimal}
                selected={data.webPortfolioTemplateId === t.id}
                onClick={() => update('webPortfolioTemplateId', t.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Save & export */}
      <div className="pt-1 space-y-4">
        {outputType !== 'pdf' && (
          <button
            type="button"
            onClick={() => {
              if (onValidateAll && !onValidateAll()) return;
              if (savedId) setHasClickedUpdate(true);
              save();
            }}
            disabled={loading}
            className="inline-flex items-center gap-2 pl-1.5 pr-5 py-1.5 rounded-full bg-white text-[#0a0e1a] text-[13px] font-medium hover:bg-white/90 disabled:opacity-60 transition-colors"
          >
            {loading ? (
              <span className="w-3.5 h-3.5 border-2 border-[#0a0e1a]/20 border-t-[#0a0e1a] rounded-full animate-spin" />
            ) : (
              <span
                className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-md bg-[#0a0e1a] text-white text-[11px]"
                aria-hidden="true"
              >
                ⌘
              </span>
            )}
            {loading ? 'Saving' : savedId ? 'Update dossier' : 'Save dossier'}
          </button>
        )}

        {savedId && (
          <div className="space-y-3 pt-2">
            {pdfError && (
              <p className="text-[13px] text-red-400 flex items-center gap-2">
                <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4a2 2 0 00-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z" />
                </svg>
                {pdfError}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {showPdf && (
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={pdfLoading}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-white text-[13px] font-medium hover:bg-white/[0.04] disabled:opacity-50 transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  {pdfLoading ? 'Generating' : 'Download PDF'}
                </button>
              )}
              {showWeb && portfolioId && hasClickedUpdate && (
                <>
                  <Link
                    to={`/portfolio/${portfolioTemplate}/${portfolioId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-white text-[13px] font-medium hover:bg-white/[0.04] transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    View portfolio
                  </Link>
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-[13px] font-medium transition-colors ${
                      copied
                        ? 'border-[#4ade80]/40 bg-[#4ade80]/10 text-[#4ade80]'
                        : 'border-white/15 text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        Copied
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h2m8 0h2a2 2 0 012 2v2m2 4a2 2 0 01-2 2h-2m-4-1H8" />
                        </svg>
                        Copy link
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
