const OPTIONS = [
  {
    id: 'pdf',
    label: 'PDF dossier',
    description: 'Download a printable resume. Pick a layout in the next step.',
    icon: (className) => (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    id: 'web',
    label: 'Web portfolio',
    description: 'Get a shareable link. Choose a design in the next step.',
    icon: (className) => (
      <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
  },
];

export default function StepOutput({ data, update }) {
  const selected = data.outputType || 'both';

  const handleSelect = (id) => {
    update('outputType', id);
    update('enableWebPortfolio', id === 'web');
  };

  return (
    <section className="space-y-6">
      <p className="text-[13px] text-white/55 leading-relaxed">
        Choose whether you want a PDF resume, a web portfolio link, or both. You will pick designs in the next step.
      </p>

      <div className="grid sm:grid-cols-2 gap-4">
        {OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const isSelected = selected === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              className={`relative flex flex-col text-left rounded-2xl border p-6 transition-colors ${
                isSelected
                  ? 'border-white/25 bg-white/[0.04]'
                  : 'border-white/[0.14] bg-[#0a0e1a] hover:border-white/15 hover:bg-white/[0.02]'
              }`}
            >
              {isSelected && (
                <div className="absolute top-4 right-4 w-5 h-5 rounded-full bg-white text-[#0a0e1a] flex items-center justify-center">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
              <div
                className={`w-11 h-11 rounded-md flex items-center justify-center mb-4 border ${
                  isSelected ? 'border-white/20 text-white' : 'border-white/[0.16] text-white/55'
                }`}
              >
                {Icon && Icon('w-5 h-5')}
              </div>
              <h3 className="font-medium text-white text-base mb-1" style={{ letterSpacing: '-0.01em' }}>
                {opt.label}
              </h3>
              <p className="text-[13px] text-white/55 leading-snug">{opt.description}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
