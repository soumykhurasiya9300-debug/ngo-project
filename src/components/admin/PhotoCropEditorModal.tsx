import React, { useRef, useState } from 'react';
import { Crosshair, Upload, X } from 'lucide-react';
import type {
  AspectRatioOption,
  CornerRadiusOption,
  MediaAsset,
  ObjectFitOption,
  ObjectPositionOption,
} from '../../types/cms';
import { MediaFrame } from '../MediaFrame';

interface PhotoCropEditorModalProps {
  asset: MediaAsset;
  categories: string[];
  onClose: () => void;
  onSave: (id: string, updates: Partial<MediaAsset>) => Promise<void>;
  onReplaceFile: (id: string, file: File) => Promise<void>;
}

export const PhotoCropEditorModal: React.FC<PhotoCropEditorModalProps> = ({
  asset,
  categories,
  onClose,
  onSave,
  onReplaceFile,
}) => {
  const [form, setForm] = useState<MediaAsset>({ ...asset });
  const [saving, setSaving] = useState(false);
  const [replacing, setReplacing] = useState(false);
  const previewBoxRef = useRef<HTMLDivElement>(null);

  const handleFocalClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!previewBoxRef.current) return;
    const rect = previewBoxRef.current.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setForm((prev) => ({
      ...prev,
      objectPosition: 'custom',
      focalX: Math.max(0, Math.min(100, x)),
      focalY: Math.max(0, Math.min(100, y)),
    }));
  };

  const applyPresetPosition = (pos: ObjectPositionOption) => {
    const map: Record<ObjectPositionOption, { x: number; y: number }> = {
      center: { x: 50, y: 50 },
      left: { x: 0, y: 50 },
      right: { x: 100, y: 50 },
      top: { x: 50, y: 0 },
      bottom: { x: 50, y: 100 },
      custom: { x: form.focalX, y: form.focalY },
    };
    setForm((prev) => ({
      ...prev,
      objectPosition: pos,
      focalX: map[pos].x,
      focalY: map[pos].y,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(asset.id, form);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReplacing(true);
    try {
      await onReplaceFile(asset.id, file);
      onClose();
    } finally {
      setReplacing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[92vh] overflow-y-auto border border-[#173D32]/15 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#173D32]/10 sticky top-0 bg-white z-10">
          <div>
            <h2 className="font-serif text-2xl text-[#173D32]">
              Photo Frame, Crop &amp; Metadata Editor
            </h2>
            <p className="text-xs text-[#292D29]/65">
              Non-destructive presentation controls — original file remains preserved.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#E9E3D5] text-[#173D32]"
            aria-label="Close editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Live Frame Preview + Focal Picker */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#344B37]">
              <span className="font-medium flex items-center gap-1.5">
                <Crosshair className="w-3.5 h-3.5" />
                Click anywhere on preview to set focal point ({form.focalX}%, {form.focalY}%)
              </span>
              <span className="font-mono uppercase">{form.aspectRatio}</span>
            </div>

            <div
              ref={previewBoxRef}
              onClick={handleFocalClick}
              className="relative cursor-crosshair bg-[#E9E3D5]/50 p-3 rounded-xl border border-[#173D32]/15 flex items-center justify-center"
            >
              <div className="w-full max-w-md relative">
                <MediaFrame asset={form} className="w-full shadow-md" />
                <div
                  className="pointer-events-none absolute w-5 h-5 -ml-2.5 -mt-2.5 rounded-full border-2 border-white bg-[#B99A62]/80 shadow"
                  style={{ left: `${form.focalX}%`, top: `${form.focalY}%` }}
                />
              </div>
            </div>

            {/* Frame Controls */}
            <div className="grid grid-cols-2 gap-4 bg-[#F7F5ED] p-4 rounded-xl border border-[#173D32]/10">
              <div>
                <label className="block text-xs font-medium text-[#173D32] mb-1">
                  Aspect Ratio
                </label>
                <select
                  value={form.aspectRatio}
                  onChange={(e) =>
                    setForm({ ...form, aspectRatio: e.target.value as AspectRatioOption })
                  }
                  className="w-full px-2.5 py-2 rounded-lg border border-[#173D32]/20 bg-white text-xs"
                >
                  <option value="original">Original</option>
                  <option value="1:1">1:1 (Square)</option>
                  <option value="4:5">4:5 (Portrait)</option>
                  <option value="3:2">3:2 (Editorial)</option>
                  <option value="16:9">16:9 (Widescreen)</option>
                  <option value="9:16">9:16 (Vertical)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#173D32] mb-1">
                  Image Position
                </label>
                <select
                  value={form.objectPosition}
                  onChange={(e) =>
                    applyPresetPosition(e.target.value as ObjectPositionOption)
                  }
                  className="w-full px-2.5 py-2 rounded-lg border border-[#173D32]/20 bg-white text-xs"
                >
                  <option value="center">Center</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                  <option value="top">Top</option>
                  <option value="bottom">Bottom</option>
                  <option value="custom">Custom Focal Point</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#173D32] mb-1">
                  Object Fit
                </label>
                <select
                  value={form.objectFit}
                  onChange={(e) =>
                    setForm({ ...form, objectFit: e.target.value as ObjectFitOption })
                  }
                  className="w-full px-2.5 py-2 rounded-lg border border-[#173D32]/20 bg-white text-xs"
                >
                  <option value="cover">Cover (Fill frame)</option>
                  <option value="contain">Contain (Show entire photo)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#173D32] mb-1">
                  Corner Radius
                </label>
                <select
                  value={form.cornerRadius}
                  onChange={(e) =>
                    setForm({ ...form, cornerRadius: e.target.value as CornerRadiusOption })
                  }
                  className="w-full px-2.5 py-2 rounded-lg border border-[#173D32]/20 bg-white text-xs"
                >
                  <option value="square">Square</option>
                  <option value="slightly-rounded">Slightly Rounded</option>
                  <option value="rounded">Rounded</option>
                  <option value="full">Fully Rounded</option>
                </select>
              </div>

              <div className="col-span-2">
                <div className="flex justify-between text-xs font-medium text-[#173D32] mb-1">
                  <span>Zoom</span>
                  <span className="font-mono tabular-nums">{form.zoom.toFixed(2)}x</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={2.4}
                  step={0.05}
                  value={form.zoom}
                  onChange={(e) => setForm({ ...form, zoom: Number(e.target.value) })}
                  className="w-full accent-[#173D32]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#E9E3D5]/50 border border-[#173D32]/10">
              <span className="text-xs text-[#292D29]/80">
                Replace underlying photo file
              </span>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#173D32]/20 text-xs font-medium text-[#173D32] cursor-pointer hover:bg-[#F7F5ED]">
                <Upload className="w-3.5 h-3.5" />
                <span>{replacing ? 'Uploading...' : 'Choose New File'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                  disabled={replacing}
                />
              </label>
            </div>
          </div>

          {/* Metadata Fields */}
          <div className="lg:col-span-6 space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Photo Title / Filename Label
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#173D32] mb-1">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#173D32] mb-1">
                  Assigned Project Day
                </label>
                <select
                  value={form.journeyDay ?? ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      journeyDay: e.target.value ? Number(e.target.value) : null,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
                >
                  <option value="">Unassigned</option>
                  {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                    <option key={d} value={d}>
                      Day 0{d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Date Label
              </label>
              <input
                type="text"
                value={form.dateLabel}
                onChange={(e) => setForm({ ...form, dateLabel: e.target.value })}
                placeholder="e.g. 12 Oct 2026"
                className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Caption
              </label>
              <input
                type="text"
                value={form.caption}
                onChange={(e) => setForm({ ...form, caption: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Alt Text (Accessibility)
              </label>
              <input
                type="text"
                value={form.altText}
                onChange={(e) => setForm({ ...form, altText: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-5 pt-2">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#173D32] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
                  className="accent-[#173D32]"
                />
                Feature on Homepage
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#173D32] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isPublished}
                  onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                  className="accent-[#173D32]"
                />
                Published
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#173D32] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isPlaceholder}
                  onChange={(e) => setForm({ ...form, isPlaceholder: e.target.checked })}
                  className="accent-[#173D32]"
                />
                Mark as Editorial Placeholder
              </label>
            </div>

            <div className="pt-4 flex justify-end gap-3 border-t border-[#173D32]/10">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[#173D32]/20 text-sm text-[#173D32]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-lg bg-[#173D32] text-[#F7F5ED] text-sm font-medium hover:bg-[#344B37]"
              >
                {saving ? 'Saving...' : 'Save Frame & Metadata'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
