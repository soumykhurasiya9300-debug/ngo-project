import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ExternalLink,
  Plus,
  Trash2,
} from 'lucide-react';
import type {
  CmsAdminData,
  CustomContentBlock,
  FounderProfile,
  JourneyDay,
  NgoProfile,
  PageSection,
  ProjectDoc,
  SiteSettings,
  TeamMember,
} from '../../types/cms';

interface EditorProps {
  adminData: CmsAdminData;
  apiFetch: (url: string, opts?: RequestInit) => Promise<any>;
  onUpdateData: (next: CmsAdminData) => void;
  notify: (msg: string) => void;
  confirmDelete: (label: string, fn: () => Promise<void>) => void;
}

/* -------------------------------------------------------------------------- */
/* 1. SEVEN-DAY JOURNEY MANAGER                                               */
/* -------------------------------------------------------------------------- */
export const JourneyManagerPanel: React.FC<EditorProps> = ({
  adminData,
  apiFetch,
  onUpdateData,
  notify,
}) => {
  const [selectedDayNum, setSelectedDayNum] = useState(1);
  const currentDay =
    adminData.journeyDays.find((d) => d.dayNumber === selectedDayNum) ||
    adminData.journeyDays[0];
  const [form, setForm] = useState<JourneyDay>({ ...currentDay });
  const [saving, setSaving] = useState(false);

  const photos = adminData.mediaAssets.filter((m) => m.mediaType === 'image');

  const selectDay = (dayNum: number) => {
    setSelectedDayNum(dayNum);
    const found = adminData.journeyDays.find((d) => d.dayNumber === dayNum);
    if (found) setForm({ ...found });
  };

  const saveDay = async (publishState?: boolean) => {
    setSaving(true);
    try {
      const payload =
        publishState !== undefined ? { ...form, isPublished: publishState } : form;
      const next = await apiFetch(`/api/admin/journey/${form.dayNumber}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      onUpdateData(next);
      setForm(
        next.journeyDays.find((d: JourneyDay) => d.dayNumber === form.dayNumber)
      );
      notify(
        `Day 0${form.dayNumber} saved (${
          payload.isPublished ? 'Published' : 'Draft'
        }).`
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {adminData.journeyDays.map((d) => (
          <button
            key={d.dayNumber}
            type="button"
            onClick={() => selectDay(d.dayNumber)}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
              selectedDayNum === d.dayNumber
                ? 'bg-[#173D32] text-[#F7F5ED]'
                : 'bg-white border border-[#173D32]/15 text-[#173D32] hover:bg-[#E9E3D5]'
            }`}
          >
            Day 0{d.dayNumber} {d.isPublished ? '' : '(Draft)'}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#173D32]/10 pb-4">
          <div>
            <h2 className="font-serif text-2xl text-[#173D32]">
              Day {String(form.dayNumber).padStart(2, '0')} Editor
            </h2>
            <p className="text-xs text-[#292D29]/65">
              Status: {form.isPublished ? 'Published on site' : 'Saved as Draft'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`/journey/${form.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs font-medium text-[#173D32] hover:bg-[#F7F5ED]"
            >
              Preview Day <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              disabled={saving}
              onClick={() => saveDay(false)}
              className="px-4 py-2 rounded-lg bg-[#E9E3D5] text-[#173D32] text-xs font-medium hover:bg-[#ddd5c2]"
            >
              Save Draft
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => saveDay(true)}
              className="px-4 py-2 rounded-lg bg-[#173D32] text-[#F7F5ED] text-xs font-medium hover:bg-[#344B37]"
            >
              Publish Day
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Day Title
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Date
            </label>
            <input
              type="text"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Location
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Featured Day Image
            </label>
            <select
              value={form.featuredImageId || ''}
              onChange={(e) =>
                setForm({ ...form, featuredImageId: e.target.value || null })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            >
              <option value="">Auto / Unassigned</option>
              {photos.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Image Side
              </label>
              <select
                value={form.imagePosition}
                onChange={(e) =>
                  setForm({
                    ...form,
                    imagePosition: e.target.value === 'left' ? 'left' : 'right',
                  })
                }
                className="w-full px-2.5 py-2 rounded-lg border border-[#173D32]/20 text-xs"
              >
                <option value="right">Right</option>
                <option value="left">Left</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Photo Layout
              </label>
              <select
                value={form.galleryLayout}
                onChange={(e) =>
                  setForm({
                    ...form,
                    galleryLayout: e.target.value as JourneyDay['galleryLayout'],
                  })
                }
                className="w-full px-2.5 py-2 rounded-lg border border-[#173D32]/20 text-xs"
              >
                <option value="masonry">Masonry</option>
                <option value="two-column">Two Column</option>
                <option value="full-width">Full Width</option>
                <option value="portrait">Portrait</option>
                <option value="featured">Featured</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Short Introduction
          </label>
          <textarea
            rows={2}
            value={form.introduction}
            onChange={(e) => setForm({ ...form, introduction: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Detailed Experience &amp; Field Observations
          </label>
          <textarea
            rows={5}
            value={form.experience}
            onChange={(e) => setForm({ ...form, experience: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              What We Observed
            </label>
            <textarea
              rows={3}
              value={form.observations}
              onChange={(e) => setForm({ ...form, observations: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              What We Learned
            </label>
            <textarea
              rows={3}
              value={form.learnings}
              onChange={(e) => setForm({ ...form, learnings: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Management Concepts We Understood
            </label>
            <textarea
              rows={3}
              value={form.managementConcepts}
              onChange={(e) =>
                setForm({ ...form, managementConcepts: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Personal Reflection
          </label>
          <textarea
            rows={3}
            value={form.reflection}
            onChange={(e) => setForm({ ...form, reflection: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>

        <label className="inline-flex items-center gap-2 text-xs text-[#173D32]">
          <input
            type="checkbox"
            checked={form.isPlaceholder}
            onChange={(e) =>
              setForm({ ...form, isPlaceholder: e.target.checked })
            }
            className="accent-[#173D32]"
          />
          Mark as placeholder (uncheck once verified field observations are entered)
        </label>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. NGO PROFILE MANAGER                                                     */
/* -------------------------------------------------------------------------- */
export const NgoProfilePanel: React.FC<EditorProps> = ({
  adminData,
  apiFetch,
  onUpdateData,
  notify,
}) => {
  const [form, setForm] = useState<NgoProfile>({ ...adminData.ngoProfile });
  const [saving, setSaving] = useState(false);
  const photos = adminData.mediaAssets.filter((m) => m.mediaType === 'image');

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const next = await apiFetch('/api/admin/ngo-profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      onUpdateData(next);
      notify('NGO Profile saved.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 md:p-8 space-y-5">
        <div className="flex justify-between items-center border-b border-[#173D32]/10 pb-4">
          <h2 className="font-serif text-2xl text-[#173D32]">
            NGO Profile &amp; Story
          </h2>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2 rounded-lg bg-[#173D32] text-[#F7F5ED] text-xs font-medium hover:bg-[#344B37]"
          >
            {saving ? 'Saving...' : 'Save NGO Profile'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              NGO Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Location
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Established Year
            </label>
            <input
              type="text"
              value={form.establishedYear}
              onChange={(e) =>
                setForm({ ...form, establishedYear: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Establishment Verification Note
            </label>
            <input
              type="text"
              value={form.establishedNote}
              onChange={(e) =>
                setForm({ ...form, establishedNote: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Focus Summary
            </label>
            <input
              type="text"
              value={form.focusSummary}
              onChange={(e) => setForm({ ...form, focusSummary: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              About Hero Photograph
            </label>
            <select
              value={form.heroImageId || ''}
              onChange={(e) =>
                setForm({ ...form, heroImageId: e.target.value || null })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            >
              <option value="">None</option>
              {photos.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Introduction
          </label>
          <textarea
            rows={4}
            value={form.introduction}
            onChange={(e) => setForm({ ...form, introduction: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Foundation Story Content
          </label>
          <textarea
            rows={5}
            value={form.storyContent}
            onChange={(e) => setForm({ ...form, storyContent: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            NGO Environment Note
          </label>
          <textarea
            rows={3}
            value={form.environmentNote}
            onChange={(e) =>
              setForm({ ...form, environmentNote: e.target.value })
            }
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
      </div>

      {/* Areas of Work */}
      <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-serif text-xl text-[#173D32]">Areas of Work</h3>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                areasOfWork: [
                  ...form.areasOfWork,
                  {
                    id: `area-${Date.now()}`,
                    title: 'New Area',
                    description: '',
                    confirmed: true,
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E9E3D5] text-[#173D32] text-xs font-medium"
          >
            <Plus className="w-3.5 h-3.5" /> Add Area
          </button>
        </div>
        {form.areasOfWork.map((area, idx) => (
          <div
            key={area.id}
            className="p-4 rounded-xl bg-[#F7F5ED] border border-[#173D32]/10 space-y-2"
          >
            <div className="flex gap-3 items-center">
              <input
                type="text"
                value={area.title}
                onChange={(e) => {
                  const next = [...form.areasOfWork];
                  next[idx] = { ...area, title: e.target.value };
                  setForm({ ...form, areasOfWork: next });
                }}
                className="flex-1 px-3 py-1.5 rounded-lg border border-[#173D32]/20 bg-white text-sm"
              />
              <label className="text-xs flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={area.confirmed}
                  onChange={(e) => {
                    const next = [...form.areasOfWork];
                    next[idx] = { ...area, confirmed: e.target.checked };
                    setForm({ ...form, areasOfWork: next });
                  }}
                />
                Confirmed
              </label>
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    areasOfWork: form.areasOfWork.filter((a) => a.id !== area.id),
                  })
                }
                className="text-red-700 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <textarea
              rows={2}
              value={area.description}
              onChange={(e) => {
                const next = [...form.areasOfWork];
                next[idx] = { ...area, description: e.target.value };
                setForm({ ...form, areasOfWork: next });
              }}
              className="w-full px-3 py-1.5 rounded-lg border border-[#173D32]/20 bg-white text-xs"
            />
          </div>
        ))}
      </div>

      {/* Working Process */}
      <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-serif text-xl text-[#173D32]">
            Observed Working Process Steps
          </h3>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                workingProcess: [
                  ...form.workingProcess,
                  {
                    id: `step-${Date.now()}`,
                    step: form.workingProcess.length + 1,
                    title: 'New Step',
                    description: '',
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E9E3D5] text-[#173D32] text-xs font-medium"
          >
            <Plus className="w-3.5 h-3.5" /> Add Step
          </button>
        </div>
        {form.workingProcess.map((st, idx) => (
          <div
            key={st.id}
            className="p-4 rounded-xl bg-[#F7F5ED] border border-[#173D32]/10 grid grid-cols-1 md:grid-cols-12 gap-3 items-center"
          >
            <span className="md:col-span-1 font-mono text-xs text-[#173D32]">
              #{idx + 1}
            </span>
            <input
              type="text"
              value={st.title}
              onChange={(e) => {
                const next = [...form.workingProcess];
                next[idx] = { ...st, step: idx + 1, title: e.target.value };
                setForm({ ...form, workingProcess: next });
              }}
              className="md:col-span-4 px-3 py-1.5 rounded-lg border border-[#173D32]/20 bg-white text-sm"
            />
            <input
              type="text"
              value={st.description}
              onChange={(e) => {
                const next = [...form.workingProcess];
                next[idx] = { ...st, step: idx + 1, description: e.target.value };
                setForm({ ...form, workingProcess: next });
              }}
              className="md:col-span-6 px-3 py-1.5 rounded-lg border border-[#173D32]/20 bg-white text-xs"
            />
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  workingProcess: form.workingProcess
                    .filter((s) => s.id !== st.id)
                    .map((s, i) => ({ ...s, step: i + 1 })),
                })
              }
              className="md:col-span-1 text-red-700 justify-self-end"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Optional Verified Stats */}
      <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-serif text-xl text-[#173D32]">
              Verified Statistics (Optional)
            </h3>
            <p className="text-xs text-[#292D29]/65">
              Only add numbers verified directly from official NGO records. Leave empty if unverified.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setForm({
                ...form,
                verifiedStats: [
                  ...form.verifiedStats,
                  { id: `stat-${Date.now()}`, label: 'Label', value: '0' },
                ],
              })
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E9E3D5] text-[#173D32] text-xs font-medium"
          >
            <Plus className="w-3.5 h-3.5" /> Add Verified Stat
          </button>
        </div>
        {form.verifiedStats.map((st, idx) => (
          <div key={st.id} className="flex gap-3 items-center">
            <input
              type="text"
              value={st.value}
              onChange={(e) => {
                const next = [...form.verifiedStats];
                next[idx] = { ...st, value: e.target.value };
                setForm({ ...form, verifiedStats: next });
              }}
              placeholder="Value"
              className="w-36 px-3 py-1.5 rounded-lg border border-[#173D32]/20 text-sm"
            />
            <input
              type="text"
              value={st.label}
              onChange={(e) => {
                const next = [...form.verifiedStats];
                next[idx] = { ...st, label: e.target.value };
                setForm({ ...form, verifiedStats: next });
              }}
              placeholder="Verified Label"
              className="flex-1 px-3 py-1.5 rounded-lg border border-[#173D32]/20 text-sm"
            />
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  verifiedStats: form.verifiedStats.filter((s) => s.id !== st.id),
                })
              }
              className="text-red-700"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. FOUNDER PROFILE MANAGER                                                 */
/* -------------------------------------------------------------------------- */
export const FounderProfilePanel: React.FC<EditorProps> = ({
  adminData,
  apiFetch,
  onUpdateData,
  notify,
}) => {
  const [form, setForm] = useState<FounderProfile>({
    ...adminData.founderProfile,
  });
  const [saving, setSaving] = useState(false);
  const photos = adminData.mediaAssets.filter((m) => m.mediaType === 'image');

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const next = await apiFetch('/api/admin/founder-profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      onUpdateData(next);
      notify('Founder profile saved.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={save}
      className="bg-white rounded-2xl border border-[#173D32]/12 p-6 md:p-8 space-y-5"
    >
      <div className="flex justify-between items-center border-b border-[#173D32]/10 pb-4">
        <h2 className="font-serif text-2xl text-[#173D32]">Founder Profile</h2>
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2 rounded-lg bg-[#173D32] text-[#F7F5ED] text-xs font-medium hover:bg-[#344B37]"
        >
          {saving ? 'Saving...' : 'Save Founder Profile'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Founder Name
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Role / Title
          </label>
          <input
            type="text"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Spelling / Verification Note
          </label>
          <input
            type="text"
            value={form.nameNote}
            onChange={(e) => setForm({ ...form, nameNote: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Founder Portrait (from Photo Library)
          </label>
          <select
            value={form.imageId || ''}
            onChange={(e) =>
              setForm({ ...form, imageId: e.target.value || null })
            }
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          >
            <option value="">No portrait assigned yet</option>
            {photos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#173D32] mb-1">
          Biography
        </label>
        <textarea
          rows={4}
          value={form.biography}
          onChange={(e) => setForm({ ...form, biography: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-[#173D32] mb-1">
          Journey &amp; Motivation
        </label>
        <textarea
          rows={4}
          value={form.motivation}
          onChange={(e) => setForm({ ...form, motivation: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-[#173D32] mb-1">
          Key Contributions
        </label>
        <textarea
          rows={3}
          value={form.contributions}
          onChange={(e) => setForm({ ...form, contributions: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
        />
      </div>
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. TEAM MANAGER                                                            */
/* -------------------------------------------------------------------------- */
export const TeamManagerPanel: React.FC<EditorProps> = ({
  adminData,
  apiFetch,
  onUpdateData,
  notify,
  confirmDelete,
}) => {
  const photos = adminData.mediaAssets.filter((m) => m.mediaType === 'image');
  const [newMember, setNewMember] = useState({
    name: '',
    designation: '',
    group: 'student' as 'founder' | 'ngo' | 'student',
    responsibility: '',
    bio: '',
    imageId: '',
    isPublished: true,
  });
  const [editing, setEditing] = useState<TeamMember | null>(null);

  const addMember = async (e: React.FormEvent) => {
    e.preventDefault();
    const next = await apiFetch('/api/admin/team', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...newMember,
        imageId: newMember.imageId || null,
      }),
    });
    onUpdateData(next);
    setNewMember({
      name: '',
      designation: '',
      group: 'student',
      responsibility: '',
      bio: '',
      imageId: '',
      isPublished: true,
    });
    notify('Team member added.');
  };

  const saveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const next = await apiFetch(`/api/admin/team/${editing.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editing),
    });
    onUpdateData(next);
    setEditing(null);
    notify('Team profile updated.');
  };

  const moveMember = async (id: string, dir: -1 | 1) => {
    const idx = adminData.teamMembers.findIndex((t) => t.id === id);
    if (idx === -1) return;
    const swap = idx + dir;
    if (swap < 0 || swap >= adminData.teamMembers.length) return;
    const copy = [...adminData.teamMembers];
    [copy[idx], copy[swap]] = [copy[swap], copy[idx]];
    const next = await apiFetch('/api/admin/team/reorder', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderedIds: copy.map((m) => m.id) }),
    });
    onUpdateData(next);
    notify('Team order updated.');
  };

  return (
    <div className="space-y-8">
      <form
        onSubmit={addMember}
        className="bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-4"
      >
        <h2 className="font-serif text-2xl text-[#173D32]">Add Team Profile</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            required
            placeholder="Full Name"
            value={newMember.name}
            onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
            className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
          <input
            type="text"
            placeholder="Designation / Role"
            value={newMember.designation}
            onChange={(e) =>
              setNewMember({ ...newMember, designation: e.target.value })
            }
            className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
          <select
            value={newMember.group}
            onChange={(e) =>
              setNewMember({
                ...newMember,
                group: e.target.value as 'founder' | 'ngo' | 'student',
              })
            }
            className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          >
            <option value="student">Student Project Team</option>
            <option value="ngo">NGO Team Member</option>
            <option value="founder">Founder</option>
          </select>
          <input
            type="text"
            placeholder="Key Responsibility"
            value={newMember.responsibility}
            onChange={(e) =>
              setNewMember({ ...newMember, responsibility: e.target.value })
            }
            className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
          <select
            value={newMember.imageId}
            onChange={(e) =>
              setNewMember({ ...newMember, imageId: e.target.value })
            }
            className="md:col-span-2 px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          >
            <option value="">Profile Photo (Optional)</option>
            {photos.map((p) => (
              <option key={p.id} value={p.id}>
                {p.title}
              </option>
            ))}
          </select>
        </div>
        <textarea
          rows={2}
          placeholder="Short biography..."
          value={newMember.bio}
          onChange={(e) => setNewMember({ ...newMember, bio: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
        />
        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-[#173D32] text-[#F7F5ED] text-xs font-medium hover:bg-[#344B37]"
        >
          Add Profile
        </button>
      </form>

      <div className="space-y-3">
        {adminData.teamMembers.map((member, idx) => (
          <div
            key={member.id}
            className="bg-white rounded-xl border border-[#173D32]/12 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <p className="text-xs uppercase tracking-wider text-[#B99A62]">
                {member.group} · {member.isPublished ? 'Published' : 'Hidden'}
              </p>
              <h3 className="font-serif text-xl text-[#173D32]">{member.name}</h3>
              <p className="text-xs text-[#292D29]/70">{member.designation}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveMember(member.id, -1)}
                className="p-2 rounded-lg border border-[#173D32]/15 disabled:opacity-30"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === adminData.teamMembers.length - 1}
                onClick={() => moveMember(member.id, 1)}
                className="p-2 rounded-lg border border-[#173D32]/15 disabled:opacity-30"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setEditing({ ...member })}
                className="px-3 py-1.5 rounded-lg bg-[#173D32] text-[#F7F5ED] text-xs"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() =>
                  confirmDelete(member.name, async () => {
                    const next = await apiFetch(`/api/admin/team/${member.id}`, {
                      method: 'DELETE',
                    });
                    onUpdateData(next);
                    notify('Team member removed.');
                  })
                }
                className="p-2 rounded-lg text-red-700 hover:bg-red-50"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={saveEdit}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4"
          >
            <h3 className="font-serif text-2xl text-[#173D32]">Edit Profile</h3>
            <input
              type="text"
              required
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
            <input
              type="text"
              value={editing.designation}
              onChange={(e) =>
                setEditing({ ...editing, designation: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
            <select
              value={editing.imageId || ''}
              onChange={(e) =>
                setEditing({ ...editing, imageId: e.target.value || null })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            >
              <option value="">No photo</option>
              {photos.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
            <textarea
              rows={3}
              value={editing.bio}
              onChange={(e) => setEditing({ ...editing, bio: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
            <label className="inline-flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={editing.isPublished}
                onChange={(e) =>
                  setEditing({ ...editing, isPublished: e.target.checked })
                }
              />
              Published
            </label>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-lg border text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#173D32] text-white text-sm"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. PAGE SECTIONS & HOMEPAGE EDITOR                                         */
/* -------------------------------------------------------------------------- */
export const PageSectionsPanel: React.FC<EditorProps> = ({
  adminData,
  apiFetch,
  onUpdateData,
  notify,
}) => {
  const [sections, setSections] = useState<PageSection[]>([
    ...adminData.pageSections,
  ]);
  const [customBlocks, setCustomBlocks] = useState<CustomContentBlock[]>([
    ...adminData.customBlocks,
  ]);
  const [saving, setSaving] = useState(false);
  const photos = adminData.mediaAssets.filter((m) => m.mediaType === 'image');

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const copy = [...sections];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setSections(copy);
  };

  const saveAll = async () => {
    setSaving(true);
    try {
      const next = await apiFetch('/api/admin/page-sections', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sections, customBlocks }),
      });
      onUpdateData(next);
      notify('Homepage sections & custom blocks saved.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="font-serif text-2xl text-[#173D32]">
            Homepage Sections &amp; Layout Control
          </h2>
          <p className="text-xs text-[#292D29]/70">
            Reorder, show/hide, edit headings, buttons, and images across the homepage.
          </p>
        </div>
        <div className="flex gap-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#173D32]/20 bg-white text-xs font-medium text-[#173D32]"
          >
            Preview Homepage <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            disabled={saving}
            onClick={saveAll}
            className="px-5 py-2 rounded-lg bg-[#173D32] text-[#F7F5ED] text-xs font-medium hover:bg-[#344B37]"
          >
            {saving ? 'Saving...' : 'Publish Layout Changes'}
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {sections.map((sec, idx) => (
          <div
            key={sec.id}
            className="bg-white rounded-2xl border border-[#173D32]/12 p-5 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#173D32]/10 pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#B99A62]">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-lg text-[#173D32]">{sec.label}</h3>
              </div>
              <div className="flex items-center gap-2">
                <label className="text-xs flex items-center gap-1.5 mr-2">
                  <input
                    type="checkbox"
                    checked={sec.isEnabled}
                    onChange={(e) => {
                      const next = [...sections];
                      next[idx] = { ...sec, isEnabled: e.target.checked };
                      setSections(next);
                    }}
                  />
                  Visible
                </label>
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => move(idx, -1)}
                  className="p-1.5 rounded border border-[#173D32]/15 disabled:opacity-30"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === sections.length - 1}
                  onClick={() => move(idx, 1)}
                  className="p-1.5 rounded border border-[#173D32]/15 disabled:opacity-30"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={sec.kicker}
                placeholder="Label / Kicker"
                onChange={(e) => {
                  const next = [...sections];
                  next[idx] = { ...sec, kicker: e.target.value };
                  setSections(next);
                }}
                className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs"
              />
              <input
                type="text"
                value={sec.heading}
                placeholder="Heading"
                onChange={(e) => {
                  const next = [...sections];
                  next[idx] = { ...sec, heading: e.target.value };
                  setSections(next);
                }}
                className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs"
              />
              <input
                type="text"
                value={sec.subheading}
                placeholder="Subheading"
                onChange={(e) => {
                  const next = [...sections];
                  next[idx] = { ...sec, subheading: e.target.value };
                  setSections(next);
                }}
                className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs"
              />
              <select
                value={sec.imageId || ''}
                onChange={(e) => {
                  const next = [...sections];
                  next[idx] = { ...sec, imageId: e.target.value || null };
                  setSections(next);
                }}
                className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs"
              >
                <option value="">Default Section Image</option>
                {photos.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>

              {sec.key === 'featured' && (
                <div className="md:col-span-2">
                  <label className="block text-[11px] font-medium text-[#173D32] mb-1">
                    Featured Memories Layout
                  </label>
                  <select
                    value={sec.layout}
                    onChange={(e) => {
                      const next = [...sections];
                      next[idx] = {
                        ...sec,
                        layout: e.target.value as PageSection['layout'],
                      };
                      setSections(next);
                    }}
                    className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs"
                  >
                    <option value="featured">Featured Editorial Collage</option>
                    <option value="masonry">Masonry</option>
                    <option value="uniform">Uniform Grid</option>
                  </select>
                </div>
              )}

              <textarea
                rows={2}
                value={sec.description}
                placeholder="Description"
                onChange={(e) => {
                  const next = [...sections];
                  next[idx] = { ...sec, description: e.target.value };
                  setSections(next);
                }}
                className="md:col-span-2 px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs"
              />
              <input
                type="text"
                value={sec.primaryButtonText}
                placeholder="Primary Button Text"
                onChange={(e) => {
                  const next = [...sections];
                  next[idx] = { ...sec, primaryButtonText: e.target.value };
                  setSections(next);
                }}
                className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs"
              />
              <input
                type="text"
                value={sec.primaryButtonLink}
                placeholder="Primary Button Destination (/journey, /about...)"
                onChange={(e) => {
                  const next = [...sections];
                  next[idx] = { ...sec, primaryButtonLink: e.target.value };
                  setSections(next);
                }}
                className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Custom Content Blocks */}
      <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-serif text-xl text-[#173D32]">
              Additional Content Blocks
            </h3>
            <p className="text-xs text-[#292D29]/65">
              Add extra editorial blocks to Home, About, or Project pages.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setCustomBlocks([
                ...customBlocks,
                {
                  id: `blk-${Date.now()}`,
                  page: 'home',
                  kicker: 'Field Note',
                  heading: 'New Content Block',
                  body: '',
                  displayOrder: customBlocks.length + 1,
                  isPublished: true,
                },
              ])
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E9E3D5] text-[#173D32] text-xs font-medium"
          >
            <Plus className="w-3.5 h-3.5" /> Add Block
          </button>
        </div>

        {customBlocks.map((blk, idx) => (
          <div
            key={blk.id}
            className="p-4 rounded-xl bg-[#F7F5ED] border border-[#173D32]/10 space-y-3"
          >
            <div className="flex flex-wrap gap-2 items-center">
              <select
                value={blk.page}
                onChange={(e) => {
                  const next = [...customBlocks];
                  next[idx] = {
                    ...blk,
                    page: e.target.value as CustomContentBlock['page'],
                  };
                  setCustomBlocks(next);
                }}
                className="px-2.5 py-1.5 rounded-lg border border-[#173D32]/20 bg-white text-xs"
              >
                <option value="home">Home Page</option>
                <option value="about">About Page</option>
                <option value="project">Project Page</option>
              </select>
              <input
                type="text"
                value={blk.heading}
                onChange={(e) => {
                  const next = [...customBlocks];
                  next[idx] = { ...blk, heading: e.target.value };
                  setCustomBlocks(next);
                }}
                className="flex-1 px-3 py-1.5 rounded-lg border border-[#173D32]/20 bg-white text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  setCustomBlocks(customBlocks.filter((b) => b.id !== blk.id))
                }
                className="text-red-700"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <textarea
              rows={2}
              value={blk.body}
              onChange={(e) => {
                const next = [...customBlocks];
                next[idx] = { ...blk, body: e.target.value };
                setCustomBlocks(next);
              }}
              className="w-full px-3 py-1.5 rounded-lg border border-[#173D32]/20 bg-white text-xs"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. WEBSITE CONTENT (ACADEMIC PROJECT DOCUMENTATION)                        */
/* -------------------------------------------------------------------------- */
export const WebsiteContentPanel: React.FC<EditorProps> = ({
  adminData,
  apiFetch,
  onUpdateData,
  notify,
}) => {
  const [doc, setDoc] = useState<ProjectDoc>({ ...adminData.projectDoc });
  const [saving, setSaving] = useState(false);
  const photos = adminData.mediaAssets.filter((m) => m.mediaType === 'image');

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const next = await apiFetch('/api/admin/project-doc', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(doc),
      });
      onUpdateData(next);
      notify('Academic project documentation saved.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 md:p-8 space-y-5">
        <div className="flex flex-wrap justify-between items-center gap-3 border-b border-[#173D32]/10 pb-4">
          <div>
            <h2 className="font-serif text-2xl text-[#173D32]">
              Academic Project Documentation
            </h2>
            <p className="text-xs text-[#292D29]/65">
              Edit student submission details, college metadata, and all 12 project report sections.
            </p>
          </div>
          <div className="flex gap-2">
            <a
              href="/project"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs font-medium text-[#173D32]"
            >
              Preview Report <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg bg-[#173D32] text-[#F7F5ED] text-xs font-medium hover:bg-[#344B37]"
            >
              {saving ? 'Saving...' : 'Save Documentation'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              College / Institute Name
            </label>
            <input
              type="text"
              value={doc.collegeName}
              onChange={(e) => setDoc({ ...doc, collegeName: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Course Name
            </label>
            <input
              type="text"
              value={doc.courseName}
              onChange={(e) => setDoc({ ...doc, courseName: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Student Name(s)
            </label>
            <input
              type="text"
              value={doc.studentNames}
              onChange={(e) => setDoc({ ...doc, studentNames: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Student Photo (from Photo Gallery)
            </label>
            <select
              value={doc.studentImageId || ''}
              onChange={(e) =>
                setDoc({ ...doc, studentImageId: e.target.value || null })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            >
              <option value="">None / Show Upload Prompt</option>
              {photos.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Faculty Coordinator
            </label>
            <input
              type="text"
              value={doc.facultyCoordinator}
              onChange={(e) =>
                setDoc({ ...doc, facultyCoordinator: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Project Duration
            </label>
            <input
              type="text"
              value={doc.projectDuration}
              onChange={(e) =>
                setDoc({ ...doc, projectDuration: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-[#173D32] mb-1">
              Submission Date
            </label>
            <input
              type="text"
              value={doc.submissionDate}
              onChange={(e) =>
                setDoc({ ...doc, submissionDate: e.target.value })
              }
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {doc.sections.map((sec, idx) => (
          <div
            key={sec.id}
            className="bg-white rounded-2xl border border-[#173D32]/12 p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-[#B99A62]">
                  {sec.number}.
                </span>
                <input
                  type="text"
                  value={sec.title}
                  onChange={(e) => {
                    const next = [...doc.sections];
                    next[idx] = { ...sec, title: e.target.value };
                    setDoc({ ...doc, sections: next });
                  }}
                  className="font-serif text-lg text-[#173D32] border-b border-transparent focus:border-[#173D32]/30 outline-none"
                />
              </div>
              <label className="text-xs flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={sec.isPublished}
                  onChange={(e) => {
                    const next = [...doc.sections];
                    next[idx] = { ...sec, isPublished: e.target.checked };
                    setDoc({ ...doc, sections: next });
                  }}
                />
                Published
              </label>
            </div>
            <textarea
              rows={3}
              value={sec.content}
              onChange={(e) => {
                const next = [...doc.sections];
                next[idx] = { ...sec, content: e.target.value };
                setDoc({ ...doc, sections: next });
              }}
              className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
            />
          </div>
        ))}
      </div>
    </form>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. WEBSITE SETTINGS                                                        */
/* -------------------------------------------------------------------------- */
export const WebsiteSettingsPanel: React.FC<EditorProps> = ({
  adminData,
  apiFetch,
  onUpdateData,
  notify,
}) => {
  const [form, setForm] = useState<SiteSettings>({ ...adminData.siteSettings });
  const [saving, setSaving] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const next = await apiFetch('/api/admin/site-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      onUpdateData(next);
      notify('Website settings saved.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={save}
      className="bg-white rounded-2xl border border-[#173D32]/12 p-6 md:p-8 space-y-5"
    >
      <div className="flex justify-between items-center border-b border-[#173D32]/10 pb-4">
        <h2 className="font-serif text-2xl text-[#173D32]">Website Settings</h2>
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2 rounded-lg bg-[#173D32] text-[#F7F5ED] text-xs font-medium hover:bg-[#344B37]"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Website Title
          </label>
          <input
            type="text"
            value={form.siteTitle}
            onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Location Text
          </label>
          <input
            type="text"
            value={form.locationText}
            onChange={(e) => setForm({ ...form, locationText: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Logo Image URL (optional)
          </label>
          <input
            type="text"
            value={form.logoUrl}
            onChange={(e) => setForm({ ...form, logoUrl: e.target.value })}
            placeholder="Leave empty for clean text wordmark"
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Contact Email
          </label>
          <input
            type="text"
            value={form.contactEmail}
            onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Contact Phone
          </label>
          <input
            type="text"
            value={form.contactPhone}
            onChange={(e) => setForm({ ...form, contactPhone: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Address
          </label>
          <input
            type="text"
            value={form.contactAddress}
            onChange={(e) => setForm({ ...form, contactAddress: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#173D32] mb-1">
          Footer Description
        </label>
        <textarea
          rows={2}
          value={form.footerDescription}
          onChange={(e) =>
            setForm({ ...form, footerDescription: e.target.value })
          }
          className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-[#173D32] mb-1">
          Student Field-Project Disclaimer
        </label>
        <textarea
          rows={2}
          value={form.disclaimer}
          onChange={(e) => setForm({ ...form, disclaimer: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            SEO Title
          </label>
          <input
            type="text"
            value={form.seoTitle}
            onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#173D32] mb-1">
            Copyright Line
          </label>
          <input
            type="text"
            value={form.copyrightText}
            onChange={(e) => setForm({ ...form, copyrightText: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-[#173D32] mb-1">
          SEO Description
        </label>
        <textarea
          rows={2}
          value={form.seoDescription}
          onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
        />
      </div>

      <div className="pt-2 border-t border-[#173D32]/10 space-y-3">
        <p className="text-xs font-medium text-[#173D32]">
          Confirmed Social Media Links (leave blank if unconfirmed)
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(['instagram', 'facebook', 'youtube', 'website'] as const).map(
            (net) => (
              <input
                key={net}
                type="url"
                placeholder={`${net} URL`}
                value={form.socialLinks?.[net] || ''}
                onChange={(e) =>
                  setForm({
                    ...form,
                    socialLinks: {
                      ...form.socialLinks,
                      [net]: e.target.value,
                    },
                  })
                }
                className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs"
              />
            )
          )}
        </div>
      </div>
    </form>
  );
};
