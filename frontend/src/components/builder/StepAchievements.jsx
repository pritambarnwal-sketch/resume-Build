import { inputClass, errorBorderStyle, FieldError } from '../ui/form';

const addBtnClass =
  'w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-md border border-dashed border-white/15 text-[13px] font-medium text-white/55 hover:border-white/30 hover:text-white hover:bg-white/[0.02] transition-colors';

function PlusIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
    </svg>
  );
}

function ItemCard({ label, onRemove, children }) {
  return (
    <div className="rounded-2xl border border-white/[0.14] bg-white/[0.02] p-5 sm:p-6 space-y-3">
      <div className="flex justify-between items-center pb-3 border-b border-white/[0.14]">
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40">{label}</p>
        <button
          type="button"
          onClick={onRemove}
          className="text-[12px] font-medium text-white/50 hover:text-red-400 transition-colors"
        >
          Remove
        </button>
      </div>
      {children}
    </div>
  );
}

export default function StepAchievements({ data, update, validationErrors = {} }) {
  const achievements = data.achievements || [];
  const volunteering = data.volunteering || [];

  const addAchievement = () => update('achievements', [...achievements, { title: '', description: '', date: '' }]);
  const removeAchievement = (i) => update('achievements', achievements.filter((_, idx) => idx !== i));
  const changeAchievement = (i, field, value) => {
    const next = [...achievements];
    next[i] = { ...next[i], [field]: value };
    update('achievements', next);
  };

  const addVolunteering = () => update('volunteering', [...volunteering, { organization: '', role: '', description: '', duration: '' }]);
  const removeVolunteering = (i) => update('volunteering', volunteering.filter((_, idx) => idx !== i));
  const changeVolunteering = (i, field, value) => {
    const next = [...volunteering];
    next[i] = { ...next[i], [field]: value };
    update('volunteering', next);
  };

  const errStyle = (key) => (validationErrors[key] ? errorBorderStyle : undefined);

  return (
    <section className="space-y-10">
      {/* Achievements */}
      <div>
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40 mb-4">
          Achievements & recognitions
        </p>
        <div className="space-y-4">
          {achievements.map((a, i) => (
            <ItemCard
              key={i}
              label={`Achievement ${String(i + 1).padStart(2, '0')}`}
              onRemove={() => removeAchievement(i)}
            >
              <div>
                <input
                  type="text"
                  placeholder="Title / award"
                  value={a.title || ''}
                  onChange={(e) => changeAchievement(i, 'title', e.target.value)}
                  className={inputClass}
                  style={errStyle(`achievements.${i}.title`)}
                />
                <FieldError show={validationErrors[`achievements.${i}.title`]} />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Description"
                  value={a.description || ''}
                  onChange={(e) => changeAchievement(i, 'description', e.target.value)}
                  className={inputClass}
                  style={errStyle(`achievements.${i}.description`)}
                />
                <FieldError show={validationErrors[`achievements.${i}.description`]} />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Date"
                  value={a.date || ''}
                  onChange={(e) => changeAchievement(i, 'date', e.target.value)}
                  className={inputClass}
                  style={errStyle(`achievements.${i}.date`)}
                />
                <FieldError show={validationErrors[`achievements.${i}.date`]} />
              </div>
            </ItemCard>
          ))}
          <button type="button" onClick={addAchievement} className={addBtnClass}>
            <PlusIcon /> Add achievement
          </button>
        </div>
      </div>

      <div className="h-px bg-white/[0.12]" />

      {/* Volunteering */}
      <div>
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40 mb-4">
          Volunteering
        </p>
        <div className="space-y-4">
          {volunteering.map((v, i) => (
            <ItemCard
              key={i}
              label={`Engagement ${String(i + 1).padStart(2, '0')}`}
              onRemove={() => removeVolunteering(i)}
            >
              <div>
                <input
                  type="text"
                  placeholder="Organization"
                  value={v.organization || ''}
                  onChange={(e) => changeVolunteering(i, 'organization', e.target.value)}
                  className={inputClass}
                  style={errStyle(`volunteering.${i}.organization`)}
                />
                <FieldError show={validationErrors[`volunteering.${i}.organization`]} />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Role"
                  value={v.role || ''}
                  onChange={(e) => changeVolunteering(i, 'role', e.target.value)}
                  className={inputClass}
                  style={errStyle(`volunteering.${i}.role`)}
                />
                <FieldError show={validationErrors[`volunteering.${i}.role`]} />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Description"
                  value={v.description || ''}
                  onChange={(e) => changeVolunteering(i, 'description', e.target.value)}
                  className={inputClass}
                  style={errStyle(`volunteering.${i}.description`)}
                />
                <FieldError show={validationErrors[`volunteering.${i}.description`]} />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Duration"
                  value={v.duration || ''}
                  onChange={(e) => changeVolunteering(i, 'duration', e.target.value)}
                  className={inputClass}
                  style={errStyle(`volunteering.${i}.duration`)}
                />
                <FieldError show={validationErrors[`volunteering.${i}.duration`]} />
              </div>
            </ItemCard>
          ))}
          <button type="button" onClick={addVolunteering} className={addBtnClass}>
            <PlusIcon /> Add volunteering
          </button>
        </div>
      </div>
    </section>
  );
}
