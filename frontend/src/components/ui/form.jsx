// Shared form primitives — every Builder step pulls from here.
// All tokens lifted from the landing page design system.

export const inputClass =
  'mt-1 block w-full rounded-md border border-white/[0.16] bg-white/[0.02] text-white text-[14px] px-3 py-2.5 placeholder:text-white/25 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/10 focus:bg-white/[0.03] transition-colors';

export const textareaClass =
  'mt-1 block w-full rounded-md border border-white/[0.16] bg-white/[0.02] text-white text-[14px] px-3 py-2.5 placeholder:text-white/25 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/10 focus:bg-white/[0.03] transition-colors resize-none';

export const selectClass =
  'mt-1 block w-full rounded-md border border-white/[0.16] bg-white/[0.02] text-white text-[14px] px-3 py-2.5 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/10 focus:bg-white/[0.03] transition-colors appearance-none';

export const labelClass = 'block text-[13px] font-medium text-white/75';

export const monoLabelClass =
  'block font-mono text-[10px] tracking-[0.18em] uppercase text-white/40';

export const sectionTitleClass = 'font-medium text-white text-xl';

// Sub-card / inner panel
export const panelClass =
  'rounded-2xl border border-white/[0.14] bg-[#0a0e1a] overflow-hidden';

// Chip — tag-style item
export const chipClass =
  'inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-white/[0.02] border border-white/[0.14] text-[11px] font-medium text-white/75';

// Dashed "+ Add" chip
export const dashedChipClass =
  'inline-flex items-center gap-1.5 px-2 py-1 rounded-md border border-dashed border-white/15 text-[11px] font-medium text-white/55 hover:border-white/30 hover:text-white transition-colors';

// Primary white pill CTA (no ⌘ glyph variant)
export const primaryButtonClass =
  'inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0a0e1a] text-[13px] font-medium hover:bg-white/90 disabled:opacity-60 transition-colors';

// Ghost / bordered secondary button
export const secondaryButtonClass =
  'inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-white text-[13px] font-medium hover:bg-white/[0.04] transition-colors';

// Destructive / outlined
export const dangerButtonClass =
  'inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md border border-red-500/30 text-red-300 text-[12px] font-medium hover:bg-red-500/10 transition-colors';

// Style applied inline when a field has a validation error
export const errorBorderStyle = {
  borderColor: 'rgba(248, 113, 113, 0.45)',
  boxShadow: '0 0 0 1px rgba(248, 113, 113, 0.1)',
};

// Renders the inline "please fill this detail" message
export function FieldError({ show }) {
  if (!show) return null;
  return (
    <p className="mt-1.5 text-[11px] text-red-400 font-medium">Please fill this detail</p>
  );
}

// Section header pattern used inside step bodies
export function StepHeader({ title, hint }) {
  return (
    <div className="mb-6">
      <h3 className="font-medium text-white text-lg" style={{ letterSpacing: '-0.01em' }}>
        {title}
      </h3>
      {hint && <p className="mt-1 text-[13px] text-white/55">{hint}</p>}
    </div>
  );
}

// Standard form row — gives consistent vertical rhythm
export function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      {children}
      <FieldError show={error} />
    </label>
  );
}
