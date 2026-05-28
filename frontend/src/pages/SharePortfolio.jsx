import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getDossierByShareId } from '../api/client';
import PortfolioMinimal from '../components/portfolio/PortfolioMinimal';
import PortfolioCard from '../components/portfolio/PortfolioCard';
import PortfolioCreative from '../components/portfolio/PortfolioCreative';
import DeveloperDark from '../components/portfolio/DeveloperDark';

const TEMPLATES = {
  developer: PortfolioMinimal,
  showcase: PortfolioCard,
  creative: PortfolioCreative,
  'creative-pro': DeveloperDark,
};

export default function SharePortfolio() {
  const { shareId, template, portfolioId } = useParams();
  const [dossier, setDossier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (portfolioId) {
      try {
        const raw = localStorage.getItem('genc_portfolios');
        const parsed = raw ? JSON.parse(raw) : [];
        let list = [];
        if (Array.isArray(parsed)) {
          list = parsed;
        } else if (parsed && typeof parsed === 'object') {
          list = Object.entries(parsed).map(([id, value]) => ({
            id,
            template: 'developer',
            data: value,
          }));
        }
        const found = list.find((p) => p.id === portfolioId && p.template === template);
        if (!found) {
          setError('Portfolio not found');
        } else {
          setDossier(found.data);
        }
      } catch (e) {
        setError(e.message || 'Failed to load portfolio');
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!shareId) {
      setError('Portfolio not found');
      setLoading(false);
      return;
    }

    getDossierByShareId(shareId)
      .then(setDossier)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [shareId, template, portfolioId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0e1a]">
        <div className="flex flex-col items-center gap-4">
          <span className="w-6 h-6 border-2 border-white/15 border-t-white/70 rounded-full animate-spin" />
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/40">
            Loading portfolio
          </p>
        </div>
      </div>
    );
  }
  if (error || !dossier) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0e1a] px-6">
        <div className="text-center max-w-md">
          <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-white/40 mb-4">
            404 · not found
          </p>
          <h1
            className="font-medium text-white text-3xl sm:text-4xl leading-[1.05] mb-6"
            style={{ letterSpacing: '-0.02em' }}
          >
            Portfolio not found,
            <br />
            <span className="text-white/45">or the link is invalid.</span>
          </h1>
          <a
            href="/"
            className="inline-flex items-center gap-2 pl-1.5 pr-5 py-1.5 rounded-full bg-white text-[#0a0e1a] text-[13px] font-medium hover:bg-white/90 transition-colors"
          >
            <span
              className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-md bg-[#0a0e1a] text-white text-[11px]"
              aria-hidden="true"
            >
              ⌘
            </span>
            Go home
          </a>
        </div>
      </div>
    );
  }

  const templateKey = template && TEMPLATES[template] ? template : 'developer';
  const Component = TEMPLATES[templateKey] || PortfolioMinimal;

  return <Component dossier={dossier} />;
}
