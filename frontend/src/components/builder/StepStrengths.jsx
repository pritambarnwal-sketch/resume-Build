import { Trash2 } from 'lucide-react';
import { inputClass } from '../ui/form';

export default function StepStrengths({ data, update }) {
  const list = data.strengths || [];

  const add = () => update('strengths', [...list, { name: '', description: '' }]);
  const remove = (i) => update('strengths', list.filter((_, idx) => idx !== i));
  const change = (i, field, value) => {
    const next = [...list];
    next[i] = { ...next[i], [field]: value };
    update('strengths', next);
  };

  return (
    <section className="space-y-5">
      <p className="text-[13px] text-white/55 leading-relaxed">
        Soft skills that complement your technical profile. e.g. communication, teamwork, problem-solving.
      </p>

      {list.map((item, i) => (
        <div key={i} className="rounded-2xl border border-white/[0.14] bg-white/[0.02] p-4 sm:p-5 flex gap-3">
          <input
            type="text"
            required
            placeholder="Strength"
            value={item.name || ''}
            onChange={(e) => change(i, 'name', e.target.value)}
            className={`${inputClass} mt-0 flex-1`}
          />
          <input
            type="text"
            required
            placeholder="Brief description"
            value={item.description || ''}
            onChange={(e) => change(i, 'description', e.target.value)}
            className={`${inputClass} mt-0 flex-1`}
          />
          <button
            type="button"
            onClick={() => remove(i)}
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 mt-1 rounded-md border border-white/[0.16] text-white/50 hover:text-red-400 hover:border-red-500/30 transition-colors"
            aria-label="Delete"
          >
            <Trash2 size={14} strokeWidth={2} />
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md border border-dashed border-white/15 text-[13px] font-medium text-white/55 hover:border-white/30 hover:text-white hover:bg-white/[0.02] transition-colors"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
        </svg>
        Add strength
      </button>
    </section>
  );
}
