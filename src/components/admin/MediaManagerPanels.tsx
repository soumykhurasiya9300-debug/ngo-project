import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Crop,
  Eye,
  EyeOff,
  Film,
  Plus,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import type { CmsAdminData, MediaAsset } from '../../types/cms';
import { MediaFrame } from '../MediaFrame';
import { PhotoCropEditorModal } from './PhotoCropEditorModal';
import { VideoModal } from '../VideoModal';

interface MediaManagerProps {
  adminData: CmsAdminData;
  apiFetch: (url: string, opts?: RequestInit) => Promise<any>;
  onUpdateData: (next: CmsAdminData) => void;
  notify: (msg: string) => void;
  confirmDelete: (label: string, fn: () => Promise<void>) => void;
}

export const PhotoManagerPanel: React.FC<MediaManagerProps> = ({
  adminData,
  apiFetch,
  onUpdateData,
  notify,
  confirmDelete,
}) => {
  const photos = adminData.mediaAssets.filter((m) => m.mediaType === 'image');
  const [editingPhoto, setEditingPhoto] = useState<MediaAsset | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadDay, setUploadDay] = useState<string>('');
  const [uploadCat, setUploadCat] = useState<string>(
    adminData.galleryCategories[0] || 'NGO Activities'
  );
  const [newCategory, setNewCategory] = useState('');
  const [dragId, setDragId] = useState<string | null>(null);

  const handleMultiUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const fd = new FormData();
      Array.from(files).forEach((f) => fd.append('files', f));
      if (uploadDay) fd.append('journeyDay', uploadDay);
      fd.append('category', uploadCat);
      fd.append('isPublished', 'true');
      const res = await apiFetch('/api/admin/media/upload', {
        method: 'POST',
        body: fd,
      });
      onUpdateData(res.data);
      notify(`Uploaded ${res.created.length} photograph(s).`);
    } finally {
      setUploading(false);
    }
  };

  const handleReorder = async (orderedIds: string[]) => {
    const res = await apiFetch('/api/admin/media/reorder', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderedIds }),
    });
    onUpdateData(res);
    notify('Photo order updated.');
  };

  const moveItem = async (id: string, dir: -1 | 1) => {
    const idx = photos.findIndex((p) => p.id === id);
    if (idx === -1) return;
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= photos.length) return;
    const copy = [...photos];
    [copy[idx], copy[swapIdx]] = [copy[swapIdx], copy[idx]];
    const otherIds = adminData.mediaAssets
      .filter((m) => m.mediaType !== 'image')
      .map((m) => m.id);
    await handleReorder([...copy.map((p) => p.id), ...otherIds]);
  };

  const onDropOnCard = async (targetId: string) => {
    if (!dragId || dragId === targetId) return;
    const fromIdx = photos.findIndex((p) => p.id === dragId);
    const toIdx = photos.findIndex((p) => p.id === targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    const copy = [...photos];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    setDragId(null);
    const otherIds = adminData.mediaAssets
      .filter((m) => m.mediaType !== 'image')
      .map((m) => m.id);
    await handleReorder([...copy.map((p) => p.id), ...otherIds]);
  };

  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    const res = await apiFetch('/api/admin/categories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newCategory.trim() }),
    });
    onUpdateData(res);
    setNewCategory('');
    notify('Category created.');
  };

  const deleteCategory = async (name: string) => {
    const res = await apiFetch(
      `/api/admin/categories/${encodeURIComponent(name)}`,
      { method: 'DELETE' }
    );
    onUpdateData(res);
    notify(`Removed category "${name}".`);
  };

  return (
    <div className="space-y-8">
      {/* Upload Box */}
      <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl text-[#173D32]">
              Upload Photographs
            </h2>
            <p className="text-xs text-[#292D29]/70">
              Upload one or multiple photos (JPG, PNG, WEBP, GIF). Adjust crop &amp; focal point per image without altering the original file.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <select
              value={uploadCat}
              onChange={(e) => setUploadCat(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs bg-[#F7F5ED]"
            >
              {adminData.galleryCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={uploadDay}
              onChange={(e) => setUploadDay(e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs bg-[#F7F5ED]"
            >
              <option value="">Assign Day (Optional)</option>
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <option key={d} value={d}>
                  Day 0{d}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleMultiUpload(e.dataTransfer.files);
          }}
          className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-[#173D32]/25 rounded-xl bg-[#F7F5ED]/60 hover:bg-[#E9E3D5]/50 cursor-pointer transition-colors"
        >
          <Upload className="w-7 h-7 text-[#173D32] mb-2" />
          <span className="text-sm font-medium text-[#173D32]">
            {uploading
              ? 'Uploading files...'
              : 'Click to browse or drag & drop photographs here'}
          </span>
          <span className="text-xs text-[#292D29]/60 mt-1">
            Up to 12 images at once · Max 50MB per upload
          </span>
          <input
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            disabled={uploading}
            onChange={(e) => handleMultiUpload(e.target.files)}
          />
        </label>
      </div>

      {/* Category Manager */}
      <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-4">
        <h3 className="font-serif text-xl text-[#173D32]">Gallery Categories</h3>
        <div className="flex flex-wrap gap-2">
          {adminData.galleryCategories.map((cat) => (
            <div
              key={cat}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F7F5ED] border border-[#173D32]/15 text-xs text-[#173D32]"
            >
              <span>{cat}</span>
              <button
                type="button"
                onClick={() => deleteCategory(cat)}
                className="text-[#292D29]/50 hover:text-red-700"
                title={`Remove ${cat}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <form onSubmit={addCategory} className="flex gap-2 max-w-sm">
          <input
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="New category name"
            className="flex-1 px-3 py-2 rounded-lg border border-[#173D32]/20 text-xs"
          />
          <button
            type="submit"
            className="px-3.5 py-2 rounded-lg bg-[#173D32] text-[#F7F5ED] text-xs font-medium inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add
          </button>
        </form>
      </div>

      {/* Photo Grid (Drag & Drop Reorderable) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl text-[#173D32]">
            Photo Library ({photos.length})
          </h3>
          <p className="text-xs text-[#292D29]/65">
            Drag cards or use arrows to reorder display sequence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {photos.map((photo, idx) => (
            <div
              key={photo.id}
              draggable
              onDragStart={() => setDragId(photo.id)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDropOnCard(photo.id)}
              className="bg-white rounded-2xl border border-[#173D32]/12 overflow-hidden flex flex-col justify-between cursor-grab active:cursor-grabbing"
            >
              <div>
                <MediaFrame
                  asset={photo}
                  overrideAspectRatio="3:2"
                  overrideRadius="square"
                />
                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-[#344B37]">
                      {photo.category}
                      {photo.journeyDay ? ` · Day 0${photo.journeyDay}` : ''}
                    </span>
                    <span className="text-[11px] font-mono text-[#292D29]/60">
                      {photo.aspectRatio} · {photo.zoom.toFixed(1)}x
                    </span>
                  </div>
                  <h4 className="font-serif text-lg text-[#173D32] truncate">
                    {photo.title}
                  </h4>
                  <p className="text-xs text-[#292D29]/65">
                    {photo.isPublished ? 'Published' : 'Draft'}
                    {photo.isFeatured ? ' · Featured' : ''}
                    {photo.isPlaceholder ? ' · Placeholder' : ''}
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 bg-[#F7F5ED]/70 border-t border-[#173D32]/10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(photo.id, -1)}
                    className="p-1.5 rounded hover:bg-[#E9E3D5] disabled:opacity-30 text-[#173D32]"
                    title="Move earlier"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === photos.length - 1}
                    onClick={() => moveItem(photo.id, 1)}
                    className="p-1.5 rounded hover:bg-[#E9E3D5] disabled:opacity-30 text-[#173D32]"
                    title="Move later"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const next = await apiFetch(`/api/admin/media/${photo.id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          ...photo,
                          isFeatured: !photo.isFeatured,
                        }),
                      });
                      onUpdateData(next);
                      notify('Updated featured status.');
                    }}
                    className={`p-1.5 rounded hover:bg-[#E9E3D5] ${
                      photo.isFeatured ? 'text-[#B99A62]' : 'text-[#292D29]/45'
                    }`}
                    title="Toggle featured"
                  >
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const next = await apiFetch(`/api/admin/media/${photo.id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          ...photo,
                          isPublished: !photo.isPublished,
                        }),
                      });
                      onUpdateData(next);
                      notify(
                        photo.isPublished ? 'Moved photo to draft.' : 'Photo published.'
                      );
                    }}
                    className="p-1.5 rounded hover:bg-[#E9E3D5] text-[#173D32]"
                    title={photo.isPublished ? 'Unpublish' : 'Publish'}
                  >
                    {photo.isPublished ? (
                      <Eye className="w-3.5 h-3.5" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditingPhoto(photo)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#173D32] text-[#F7F5ED] text-xs font-medium hover:bg-[#344B37]"
                  >
                    <Crop className="w-3 h-3" /> Edit Frame
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      confirmDelete(photo.title, async () => {
                        const next = await apiFetch(`/api/admin/media/${photo.id}`, {
                          method: 'DELETE',
                        });
                        onUpdateData(next);
                        notify('Photo deleted.');
                      })
                    }
                    className="p-1.5 rounded-lg text-red-700 hover:bg-red-50"
                    title="Delete photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editingPhoto && (
        <PhotoCropEditorModal
          asset={editingPhoto}
          categories={adminData.galleryCategories}
          onClose={() => setEditingPhoto(null)}
          onSave={async (id, updates) => {
            const next = await apiFetch(`/api/admin/media/${id}`, {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(updates),
            });
            onUpdateData(next);
            notify('Photo framing & metadata saved.');
          }}
          onReplaceFile={async (id, file) => {
            const fd = new FormData();
            fd.append('file', file);
            const next = await apiFetch(`/api/admin/media/${id}/replace`, {
              method: 'POST',
              body: fd,
            });
            onUpdateData(next);
            notify('Photo file replaced.');
          }}
        />
      )}
    </div>
  );
};

export const VideoManagerPanel: React.FC<MediaManagerProps> = ({
  adminData,
  apiFetch,
  onUpdateData,
  notify,
  confirmDelete,
}) => {
  const videos = adminData.mediaAssets.filter((m) => m.mediaType === 'video');
  const photos = adminData.mediaAssets.filter((m) => m.mediaType === 'image');

  const [sourceType, setSourceType] = useState<'youtube' | 'gdrive' | 'upload'>(
    'youtube'
  );
  const [urlInput, setUrlInput] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');
  const [category, setCategory] = useState(
    adminData.galleryCategories[0] || 'Project Moments'
  );
  const [journeyDay, setJourneyDay] = useState<string>('');
  const [thumbnailPath, setThumbnailPath] = useState('');
  const [uploading, setUploading] = useState(false);
  const [editingVideo, setEditingVideo] = useState<MediaAsset | null>(null);
  const [previewVideo, setPreviewVideo] = useState<MediaAsset | null>(null);

  const handleAddExternal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    const next = await apiFetch('/api/admin/media/external', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        filePath: urlInput.trim(),
        mediaType: 'video',
        videoSource: sourceType,
        title: title || 'Field Documentary Clip',
        description,
        duration,
        category,
        journeyDay: journeyDay ? Number(journeyDay) : null,
        thumbnailPath,
        isPublished: true,
      }),
    });
    onUpdateData(next);
    setUrlInput('');
    setTitle('');
    setDescription('');
    setDuration('');
    notify('Video added to gallery.');
  };

  const handleVideoFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('files', files[0]);
      if (journeyDay) fd.append('journeyDay', journeyDay);
      fd.append('category', category);
      fd.append('isPublished', 'true');
      const res = await apiFetch('/api/admin/media/upload', {
        method: 'POST',
        body: fd,
      });
      onUpdateData(res.data);
      notify('Video file uploaded.');
    } finally {
      setUploading(false);
    }
  };

  const saveVideoEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVideo) return;
    const next = await apiFetch(`/api/admin/media/${editingVideo.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editingVideo),
    });
    onUpdateData(next);
    setEditingVideo(null);
    notify('Video details saved.');
  };

  return (
    <div className="space-y-8">
      {/* Add Video Form */}
      <div className="bg-white rounded-2xl border border-[#173D32]/12 p-6 space-y-5">
        <div>
          <h2 className="font-serif text-2xl text-[#173D32]">
            Add Documentary Video
          </h2>
          <p className="text-xs text-[#292D29]/70 mt-1">
            Recommended: host large documentary reels on YouTube or Google Drive (Anyone with link can view), or upload smaller MP4/WEBM clips directly (max 50MB).
          </p>
        </div>

        <div className="inline-flex p-1 bg-[#E9E3D5] rounded-lg">
          {(['youtube', 'gdrive', 'upload'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSourceType(t)}
              className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors ${
                sourceType === t
                  ? 'bg-[#173D32] text-[#F7F5ED]'
                  : 'text-[#173D32]'
              }`}
            >
              {t === 'youtube'
                ? 'YouTube Link'
                : t === 'gdrive'
                ? 'Google Drive Link'
                : 'Direct Upload'}
            </button>
          ))}
        </div>

        {sourceType === 'upload' ? (
          <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-[#173D32]/25 rounded-xl bg-[#F7F5ED]/60 cursor-pointer hover:bg-[#E9E3D5]/50">
            <Film className="w-7 h-7 text-[#173D32] mb-2" />
            <span className="text-sm font-medium text-[#173D32]">
              {uploading ? 'Uploading video...' : 'Choose MP4 / WEBM / MOV file'}
            </span>
            <input
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              className="hidden"
              disabled={uploading}
              onChange={(e) => handleVideoFileUpload(e.target.files)}
            />
          </label>
        ) : (
          <form onSubmit={handleAddExternal} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                {sourceType === 'youtube' ? 'YouTube Video URL' : 'Google Drive File Share URL'}
              </label>
              <input
                type="url"
                required
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder={
                  sourceType === 'youtube'
                    ? 'https://www.youtube.com/watch?v=...'
                    : 'https://drive.google.com/file/d/.../view'
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Video Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Duration (optional)
              </label>
              <input
                type="text"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="e.g. 03:45"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#173D32]/20 text-sm"
              >
                {adminData.galleryCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Assign Day
              </label>
              <select
                value={journeyDay}
                onChange={(e) => setJourneyDay(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#173D32]/20 text-sm"
              >
                <option value="">General Documentary</option>
                {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                  <option key={d} value={d}>
                    Day 0{d}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Thumbnail Image (from Photo Library)
              </label>
              <select
                value={thumbnailPath}
                onChange={(e) => setThumbnailPath(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#173D32]/20 text-sm"
              >
                <option value="">None / Default</option>
                {photos.map((p) => (
                  <option key={p.id} value={p.filePath}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Short Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#173D32] text-[#F7F5ED] text-sm font-medium hover:bg-[#344B37]"
              >
                Save Video Entry
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Video List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {videos.map((vid) => (
          <div
            key={vid.id}
            className="bg-white rounded-2xl border border-[#173D32]/12 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <MediaFrame
                asset={{
                  ...vid,
                  filePath: vid.thumbnailPath || '',
                  mediaType: 'image',
                }}
                overrideAspectRatio="16:9"
                overrideRadius="square"
                fallbackTitle={vid.title}
              />
              <div className="p-5 space-y-2">
                <div className="flex justify-between text-xs text-[#344B37]">
                  <span>
                    {vid.category}
                    {vid.journeyDay ? ` · Day 0${vid.journeyDay}` : ''}
                  </span>
                  <span>{vid.isPublished ? 'Published' : 'Draft'}</span>
                </div>
                <h3 className="font-serif text-xl text-[#173D32]">{vid.title}</h3>
                <p className="text-xs text-[#292D29]/70 truncate">
                  {vid.filePath || 'Pending video URL/upload'}
                </p>
              </div>
            </div>
            <div className="px-5 py-3 bg-[#F7F5ED]/70 border-t border-[#173D32]/10 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setPreviewVideo(vid)}
                className="px-3 py-1.5 rounded-lg border border-[#173D32]/20 text-xs font-medium text-[#173D32] hover:bg-white"
              >
                Preview Player
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingVideo({ ...vid })}
                  className="px-3 py-1.5 rounded-lg bg-[#173D32] text-[#F7F5ED] text-xs font-medium"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() =>
                    confirmDelete(vid.title, async () => {
                      const next = await apiFetch(`/api/admin/media/${vid.id}`, {
                        method: 'DELETE',
                      });
                      onUpdateData(next);
                      notify('Video removed.');
                    })
                  }
                  className="p-1.5 rounded-lg text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Video Modal */}
      {editingVideo && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form
            onSubmit={saveVideoEdit}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 border border-[#173D32]/15"
          >
            <h3 className="font-serif text-2xl text-[#173D32]">Edit Video</h3>
            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Title
              </label>
              <input
                type="text"
                required
                value={editingVideo.title}
                onChange={(e) =>
                  setEditingVideo({ ...editingVideo, title: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Video URL (YouTube / Google Drive / Upload path)
              </label>
              <input
                type="text"
                value={editingVideo.filePath}
                onChange={(e) =>
                  setEditingVideo({ ...editingVideo, filePath: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#173D32] mb-1">
                  Day
                </label>
                <select
                  value={editingVideo.journeyDay ?? ''}
                  onChange={(e) =>
                    setEditingVideo({
                      ...editingVideo,
                      journeyDay: e.target.value ? Number(e.target.value) : null,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
                >
                  <option value="">General</option>
                  {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                    <option key={d} value={d}>
                      Day 0{d}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#173D32] mb-1">
                  Thumbnail
                </label>
                <select
                  value={editingVideo.thumbnailPath || ''}
                  onChange={(e) =>
                    setEditingVideo({
                      ...editingVideo,
                      thumbnailPath: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
                >
                  <option value="">Default</option>
                  {photos.map((p) => (
                    <option key={p.id} value={p.filePath}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#173D32] mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={editingVideo.description}
                onChange={(e) =>
                  setEditingVideo({ ...editingVideo, description: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg border border-[#173D32]/20 text-sm"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#173D32]">
              <input
                type="checkbox"
                checked={editingVideo.isPublished}
                onChange={(e) =>
                  setEditingVideo({
                    ...editingVideo,
                    isPublished: e.target.checked,
                  })
                }
                className="accent-[#173D32]"
              />
              Published
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingVideo(null)}
                className="px-4 py-2 rounded-lg border border-[#173D32]/20 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#173D32] text-[#F7F5ED] text-sm font-medium"
              >
                Save Video
              </button>
            </div>
          </form>
        </div>
      )}

      <VideoModal video={previewVideo} onClose={() => setPreviewVideo(null)} />
    </div>
  );
};
