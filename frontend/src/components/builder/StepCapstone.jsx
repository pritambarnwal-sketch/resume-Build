import { Trash2, Plus } from 'lucide-react';
import {
  inputClass,
  textareaClass,
  monoLabelClass,
  errorBorderStyle,
  FieldError,
} from '../ui/form';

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
          <div key={i} className="flex items-center gap-2">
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
              aria-label="Remove item"
            >
              <Trash2 size={14} />
            </button>
          </div>
        );
      })}
      <button
        type="button"
        onClick={add}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[12px] font-medium text-white/55 hover:text-white hover:bg-white/[0.04] transition-colors"
      >
        <Plus size={12} /> Add item
      </button>
    </div>
  );
}

export default function StepCapstone({ data, update, validationErrors = {} }) {
  const projects = data.projects || (data.capstoneProject ? [data.capstoneProject] : [{ title: '', techStack: [], description: '', role: '', responsibilities: [], outcomes: [] }]);

  const add = () => {
    update('projects', [...projects, { title: '', techStack: [], description: '', role: '', responsibilities: [], outcomes: [] }]);
  };

  const remove = (i) => {
    update('projects', projects.filter((_, idx) => idx !== i));
  };

  const change = (i, field, value) => {
    const next = [...projects];
    next[i] = { ...next[i], [field]: value };
    update('projects', next);
    if (i === 0) {
      update('capstoneProject', next[0]);
    }
  };

  const errStyle = (key) => (validationErrors[key] ? errorBorderStyle : undefined);

  return (
    <section className="space-y-5">
      {projects.map((proj, i) => (
        <div key={i} className="rounded-2xl border border-white/[0.14] bg-white/[0.02] p-5 sm:p-6 space-y-5">
          <div className="flex justify-between items-center pb-4 border-b border-white/[0.14]">
            <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40">
              Project {String(i + 1).padStart(2, '0')}
            </p>
            <button
              type="button"
              onClick={() => remove(i)}
              className="inline-flex items-center gap-1 text-[12px] font-medium text-white/50 hover:text-red-400 transition-colors"
            >
              <Trash2 size={12} /> Remove
            </button>
          </div>

          <label className="block">
            <span className={monoLabelClass}>Project title</span>
            <input
              type="text"
              value={proj.title || ''}
              onChange={(e) => change(i, 'title', e.target.value)}
              className={inputClass}
              style={errStyle(`projects.${i}.title`)}
              placeholder="e.g. E-commerce Platform"
            />
            <FieldError show={validationErrors[`projects.${i}.title`]} />
          </label>

          <label className="block">
            <span className={monoLabelClass}>Tech stack</span>
            <div className="mt-2">
              <TagList
                items={proj.techStack || []}
                onChange={(v) => change(i, 'techStack', v)}
                placeholder="e.g. React, Node.js"
                baseKey={`projects.${i}.techStack`}
                validationErrors={validationErrors}
              />
            </div>
          </label>

          <label className="block">
            <span className={monoLabelClass}>Project description</span>
            <textarea
              value={proj.description || ''}
              onChange={(e) => change(i, 'description', e.target.value)}
              rows={4}
              className={`${textareaClass} h-32`}
              style={errStyle(`projects.${i}.description`)}
              placeholder="Briefly describe the project, its goals, and impact..."
            />
            <FieldError show={validationErrors[`projects.${i}.description`]} />
          </label>

          <label className="block">
            <span className={monoLabelClass}>Your role</span>
            <input
              type="text"
              value={proj.role || ''}
              onChange={(e) => change(i, 'role', e.target.value)}
              className={inputClass}
              style={errStyle(`projects.${i}.role`)}
              placeholder="e.g. Lead Developer"
            />
            <FieldError show={validationErrors[`projects.${i}.role`]} />
          </label>

          <div className="grid sm:grid-cols-2 gap-5">
            <label className="block">
              <span className={monoLabelClass}>Responsibilities</span>
              <div className="mt-2">
                <TagList
                  items={proj.responsibilities || []}
                  onChange={(v) => change(i, 'responsibilities', v)}
                  placeholder="Describe a key responsibility..."
                  baseKey={`projects.${i}.responsibilities`}
                  validationErrors={validationErrors}
                />
              </div>
            </label>

            <label className="block">
              <span className={monoLabelClass}>Key outcomes</span>
              <div className="mt-2">
                <TagList
                  items={proj.outcomes || []}
                  onChange={(v) => change(i, 'outcomes', v)}
                  placeholder="e.g. Reduced latency by 20%"
                  baseKey={`projects.${i}.outcomes`}
                  validationErrors={validationErrors}
                />
              </div>
            </label>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md border border-dashed border-white/15 text-[13px] font-medium text-white/55 hover:border-white/30 hover:text-white hover:bg-white/[0.02] transition-colors"
      >
        <Plus size={14} /> Add another project
      </button>
    </section>
  );
}
