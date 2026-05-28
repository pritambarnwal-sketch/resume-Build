import { inputClass, errorBorderStyle, FieldError, secondaryButtonClass } from '../ui/form';

export default function StepEducation({ data, update, validationErrors = {} }) {
  const list = data.education || [];

  const add = () => {
    update('education', [...list, { degree: '', institution: '', year: '', stream: '', percentage: '' }]);
  };

  const remove = (i) => {
    update('education', list.filter((_, idx) => idx !== i));
  };

  const change = (i, field, value) => {
    const next = [...list];
    next[i] = { ...next[i], [field]: value };
    update('education', next);
  };

  const errStyle = (key) => (validationErrors[key] ? errorBorderStyle : undefined);

  return (
    <section className="space-y-5">
      {list.map((edu, i) => (
        <div key={i} className="rounded-2xl border border-white/[0.14] bg-white/[0.02] p-5 sm:p-6 space-y-4">
          <div className="flex justify-between items-center">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40">
              Qualification {String(i + 1).padStart(2, '0')}
            </p>
            <button
              type="button"
              onClick={() => remove(i)}
              className="text-[12px] font-medium text-white/50 hover:text-red-400 transition-colors"
            >
              Remove
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                placeholder="Degree"
                value={edu.degree || ''}
                onChange={(e) => change(i, 'degree', e.target.value)}
                className={inputClass}
                style={errStyle(`education.${i}.degree`)}
              />
              <FieldError show={validationErrors[`education.${i}.degree`]} />
            </div>
            <div>
              <input
                type="text"
                placeholder="Institution"
                value={edu.institution || ''}
                onChange={(e) => change(i, 'institution', e.target.value)}
                className={inputClass}
                style={errStyle(`education.${i}.institution`)}
              />
              <FieldError show={validationErrors[`education.${i}.institution`]} />
            </div>
            <div>
              <input
                type="text"
                placeholder="Year"
                value={edu.year || ''}
                onChange={(e) => change(i, 'year', e.target.value)}
                className={inputClass}
                style={errStyle(`education.${i}.year`)}
              />
              <FieldError show={validationErrors[`education.${i}.year`]} />
            </div>
            <div>
              <input
                type="text"
                placeholder="Stream"
                value={edu.stream || ''}
                onChange={(e) => change(i, 'stream', e.target.value)}
                className={inputClass}
                style={errStyle(`education.${i}.stream`)}
              />
              <FieldError show={validationErrors[`education.${i}.stream`]} />
            </div>
            <div className="sm:col-span-2">
              <input
                type="text"
                placeholder="Percentage / CGPA"
                value={edu.percentage || ''}
                onChange={(e) => change(i, 'percentage', e.target.value)}
                className={inputClass}
                style={errStyle(`education.${i}.percentage`)}
              />
              <FieldError show={validationErrors[`education.${i}.percentage`]} />
            </div>
          </div>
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
        Add education
      </button>
    </section>
  );
}
