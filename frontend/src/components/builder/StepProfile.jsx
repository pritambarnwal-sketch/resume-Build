import { useState } from 'react';
import { uploadProfilePhoto, deleteProfilePhoto } from '../../api/client';
import {
  inputClass,
  labelClass,
  errorBorderStyle,
  FieldError,
  primaryButtonClass,
  dangerButtonClass,
} from '../ui/form';

export default function StepProfile({ data, update, dossierId, setSavedId, validationErrors = {} }) {
  const p = data.profile || {};
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const handlePhotoUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const result = await uploadProfilePhoto(dossierId, file);
      update('profile.photoUrl', result.photoUrl);
      if (result.dossierId && setSavedId) setSavedId(result.dossierId);
    } catch (error) {
      setUploadError(error.message || 'Failed to upload photo');
    } finally {
      setUploading(false);
    }
  };

  const handlePhotoDelete = async () => {
    if (!p.photoUrl) return;
    setUploading(true);
    setUploadError('');
    try {
      await deleteProfilePhoto(dossierId);
      update('profile.photoUrl', undefined);
    } catch (error) {
      setUploadError(error.message || 'Failed to delete photo');
    } finally {
      setUploading(false);
    }
  };

  const errStyle = (key) => (validationErrors[key] ? errorBorderStyle : undefined);

  return (
    <section className="space-y-8">
      {/* Photo upload */}
      <div>
        <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40 mb-4">
          Profile photo
        </p>
        <div className="flex items-start gap-5">
          <div className="relative shrink-0">
            {p.photoUrl ? (
              <img
                src={p.photoUrl}
                alt="Profile"
                className="h-28 w-28 rounded-xl object-cover border border-white/10"
              />
            ) : (
              <div className="h-28 w-28 rounded-xl border border-dashed border-white/15 bg-white/[0.02] flex items-center justify-center text-[11px] font-mono text-white/35 text-center px-2">
                No photo
              </div>
            )}
          </div>
          <div className="flex-1 flex flex-col gap-2.5">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              disabled={uploading}
              className="hidden"
              id="photo-upload"
            />
            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="photo-upload"
                className={`${primaryButtonClass} cursor-pointer ${uploading ? 'opacity-60 pointer-events-none' : ''}`}
              >
                {uploading ? (
                  <span className="w-3.5 h-3.5 border-2 border-[#0a0e1a]/20 border-t-[#0a0e1a] rounded-full animate-spin" />
                ) : null}
                {uploading ? 'Uploading' : p.photoUrl ? 'Replace photo' : 'Upload photo'}
              </label>
              {p.photoUrl && (
                <button
                  type="button"
                  onClick={handlePhotoDelete}
                  disabled={uploading}
                  className={dangerButtonClass}
                >
                  Remove
                </button>
              )}
            </div>
            <p className="text-[11px] font-mono text-white/35">Max 5 MB · JPG / PNG / GIF</p>
            {uploadError && <p className="text-[12px] text-red-400">{uploadError}</p>}
          </div>
        </div>
      </div>

      <div className="h-px bg-white/[0.12]" />

      {/* Identity fields */}
      <div className="grid sm:grid-cols-2 gap-5">
        <label className="block">
          <span className={labelClass}>Email</span>
          <input
            type="email"
            value={p.email || ''}
            onChange={(e) => update('profile.email', e.target.value)}
            className={inputClass}
            style={errStyle('profile.email')}
            placeholder="email@cognizant.com"
          />
          <FieldError show={validationErrors['profile.email']} />
        </label>

        <label className="block">
          <span className={labelClass}>Phone</span>
          <input
            type="text"
            value={p.phone || ''}
            onChange={(e) => update('profile.phone', e.target.value)}
            className={inputClass}
            style={errStyle('profile.phone')}
            placeholder="+91 ..."
          />
          <FieldError show={validationErrors['profile.phone']} />
        </label>

        <label className="block">
          <span className={labelClass}>Location</span>
          <input
            type="text"
            value={p.location || ''}
            onChange={(e) => update('profile.location', e.target.value)}
            className={inputClass}
            style={errStyle('profile.location')}
            placeholder="City, Country"
          />
          <FieldError show={validationErrors['profile.location']} />
        </label>

        <label className="block">
          <span className={labelClass}>Role</span>
          <input
            type="text"
            value={p.role || ''}
            onChange={(e) => update('profile.role', e.target.value)}
            className={inputClass}
            style={errStyle('profile.role')}
            placeholder="e.g. Programmer Analyst"
          />
          <FieldError show={validationErrors['profile.role']} />
        </label>

        <label className="block">
          <span className={labelClass}>Cognizant ID</span>
          <input
            type="text"
            value={p.cognizantId || ''}
            onChange={(e) => update('profile.cognizantId', e.target.value)}
            className={inputClass}
            style={errStyle('profile.cognizantId')}
            placeholder="e.g. 123456"
          />
          <FieldError show={validationErrors['profile.cognizantId']} />
        </label>

        <label className="block">
          <span className={labelClass}>Track</span>
          <input
            type="text"
            value={p.track || ''}
            onChange={(e) => update('profile.track', e.target.value)}
            className={inputClass}
            style={errStyle('profile.track')}
            placeholder="e.g. GenC Elevate"
          />
          <FieldError show={validationErrors['profile.track']} />
        </label>

        <label className="block sm:col-span-2">
          <span className={labelClass}>LinkedIn</span>
          <input
            type="url"
            value={p.linkedIn || ''}
            onChange={(e) => update('profile.linkedIn', e.target.value)}
            className={inputClass}
            style={errStyle('profile.linkedIn')}
            placeholder="https://linkedin.com/in/..."
          />
          <FieldError show={validationErrors['profile.linkedIn']} />
        </label>

        <label className="block sm:col-span-2">
          <span className={labelClass}>GitHub</span>
          <input
            type="url"
            value={p.github || ''}
            onChange={(e) => update('profile.github', e.target.value)}
            className={inputClass}
            style={errStyle('profile.github')}
            placeholder="https://github.com/..."
          />
          <FieldError show={validationErrors['profile.github']} />
        </label>
      </div>
    </section>
  );
}
