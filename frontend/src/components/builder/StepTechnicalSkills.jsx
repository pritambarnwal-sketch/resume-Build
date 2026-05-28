import { Trash2 } from 'lucide-react';
import { inputClass, errorBorderStyle, FieldError } from '../ui/form';

function TagList({ items, onChange, placeholder, baseKey, validationErrors = {} }) {
  const add = () => onChange([...(items || []), '']);
  const set = (i, v) => {
    const next = [...(items || [])];
    next[i] = v;
    onChange(next);
  };
  const remove = (i) => onChange((items || []).filter((_, idx) => idx !== i));

  return (
    <div className="space-y-2">
      {(items || []).map((item, i) => {
        const hasError = baseKey && validationErrors[`${baseKey}.${i}`];
        return (
          <div key={i}>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={item}
                onChange={(e) => set(i, e.target.value)}
                placeholder={placeholder}
                className={`${inputClass} mt-0 flex-1`}
                style={hasError ? errorBorderStyle : undefined}
              />
              <button
                type="button"
                onClick={() => remove(i)}
                className="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/[0.16] text-white/50 hover:text-red-400 hover:border-red-500/30 transition-colors"
                aria-label="Delete item"
              >
                <Trash2 size={14} strokeWidth={2} />
              </button>
            </div>
            <FieldError show={hasError} />
          </div>
        );
      })}
      <button
        type="button"
        onClick={add}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[12px] font-medium text-white/55 hover:text-white hover:bg-white/[0.04] transition-colors"
      >
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
        </svg>
        Add item
      </button>
    </div>
  );
}

const CATEGORIES = [
  { key: 'programming', label: 'Programming languages' },
  { key: 'fullstack', label: 'Frameworks · Full stack' },
  { key: 'tools', label: 'Tools' },
  { key: 'certifications', label: 'Certifications' },
];

export default function StepTechnicalSkills({ data, update, validationErrors = {} }) {
  const skills = data.technicalSkills || [];

  const getItems = (cat) => skills.find((s) => s.category === cat)?.items || [];
  const setItems = (cat, items) => {
    const next = skills.map((s) => (s.category === cat ? { ...s, items } : s));
    if (!next.find((s) => s.category === cat)) next.push({ category: cat, items });
    update('technicalSkills', next);
  };

  return (
    <section className="space-y-5">
      {CATEGORIES.map(({ key, label }) => (
        <div key={key} className="rounded-2xl border border-white/[0.14] bg-white/[0.02] p-5 sm:p-6">
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40 mb-4">
            {label}
          </p>
          <TagList
            items={getItems(key)}
            onChange={(items) => setItems(key, items)}
            placeholder="e.g. Java, Python"
            baseKey={`technicalSkills.${key}`}
            validationErrors={validationErrors}
          />
        </div>
      ))}
    </section>
  );
}
