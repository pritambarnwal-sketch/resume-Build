import { inputClass, selectClass } from '../ui/form';

const TYPES = [
  { value: 'sports', label: 'Sports' },
  { value: 'arts', label: 'Arts' },
  { value: 'extracurricular', label: 'Extracurricular' },
];

export default function StepSportsArts({ data, update }) {
  const list = data.sportsArts || [];

  const add = () => {
    update('sportsArts', [...list, { type: 'sports', name: '', achievement: '', level: '' }]);
  };
  const remove = (i) => update('sportsArts', list.filter((_, idx) => idx !== i));
  const change = (i, field, value) => {
    const next = [...list];
    next[i] = { ...next[i], [field]: value };
    update('sportsArts', next);
  };

  return (
    <section className="space-y-5">
      <p className="text-[13px] text-white/55 leading-relaxed">
        Optional. Highlight notable extracurricular involvement.
      </p>

      {list.map((item, i) => (
        <div key={i} className="rounded-2xl border border-white/[0.14] bg-white/[0.02] p-5 sm:p-6 space-y-3">
          <div className="flex justify-between items-center pb-3 border-b border-white/[0.14]">
            <select
              value={item.type || 'sports'}
              onChange={(e) => change(i, 'type', e.target.value)}
              className={`${selectClass} mt-0 max-w-[180px]`}
            >
              {TYPES.map((t) => (
                <option key={t.value} value={t.value} className="bg-[#0a0e1a]">
                  {t.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => remove(i)}
              className="text-[12px] font-medium text-white/50 hover:text-red-400 transition-colors"
            >
              Remove
            </button>
          </div>
          <input
            type="text"
            placeholder="Name (e.g. Cricket, Painting)"
            value={item.name || ''}
            onChange={(e) => change(i, 'name', e.target.value)}
            className={inputClass}
          />
          <input
            type="text"
            placeholder="Achievement / involvement"
            value={item.achievement || ''}
            onChange={(e) => change(i, 'achievement', e.target.value)}
            className={inputClass}
          />
          <input
            type="text"
            placeholder="Level (e.g. College team, State)"
            value={item.level || ''}
            onChange={(e) => change(i, 'level', e.target.value)}
            className={inputClass}
          />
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
        Add entry
      </button>
    </section>
  );
}
