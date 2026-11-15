import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Columns3, Grid, LayoutGrid, Play } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';
import { ImageLightbox } from '../components/ImageLightbox';
import { VideoModal } from '../components/VideoModal';
import type { MediaAsset } from '../types/cms';

type PhotoLayout = 'masonry' | 'uniform' | 'featured';

export const GalleryPage: React.FC = () => {
  const { data } = useCms();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'videos' ? 'videos' : 'photos';

  const [mediaTab, setMediaTab] = useState<'photos' | 'videos'>(initialTab);
  const [photoLayout, setPhotoLayout] = useState<PhotoLayout>('masonry');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<MediaAsset | null>(null);

  if (!data) return null;

  const excludedGalleryIds = new Set([
    'media-student-soumy',
    'media-hero-sanctuary',
    'media-about-care',
    'media-field-nature',
    'media-doc-still',
  ]);
  const filteredPhotos = data.mediaAssets.filter(
    (m) =>
      m.mediaType === 'image' &&
      m.id !== data.projectDoc.studentImageId &&
      !excludedGalleryIds.has(m.id)
  );
  const filteredVideos = data.mediaAssets.filter(
    (m) => m.mediaType === 'video'
  );

  const switchTab = (tab: 'photos' | 'videos') => {
    setMediaTab(tab);
    setSearchParams(tab === 'videos' ? { tab: 'videos' } : {});
  };

  return (
    <div className="pt-28 pb-24 bg-[#F7F5ED] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-[#173D32]/10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B99A62]">
              Visual Archive
            </p>
            <h1 className="font-serif text-4xl md:text-6xl font-medium text-[#173D32]">
              Memories of Service
            </h1>
            <p className="text-base text-[#292D29]/80 leading-relaxed">
              A visual collection of our field experiences, observations, and moments from the community service project.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex p-1 bg-[#E9E3D5] rounded-lg">
              <button
                type="button"
                onClick={() => switchTab('photos')}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  mediaTab === 'photos'
                    ? 'bg-[#173D32] text-[#F7F5ED]'
                    : 'text-[#173D32] hover:bg-white/60'
                }`}
              >
                Photos ({filteredPhotos.length})
              </button>
              <button
                type="button"
                onClick={() => switchTab('videos')}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  mediaTab === 'videos'
                    ? 'bg-[#173D32] text-[#F7F5ED]'
                    : 'text-[#173D32] hover:bg-white/60'
                }`}
              >
                Videos ({filteredVideos.length})
              </button>
            </div>

            {mediaTab === 'photos' && (
              <div className="inline-flex p-1 bg-[#E9E3D5] rounded-lg" role="group" aria-label="Gallery layout">
                <button
                  type="button"
                  onClick={() => setPhotoLayout('masonry')}
                  title="Masonry Layout"
                  className={`p-2 rounded-md transition-colors ${
                    photoLayout === 'masonry'
                      ? 'bg-white text-[#173D32] shadow-sm'
                      : 'text-[#292D29]/70 hover:text-[#173D32]'
                  }`}
                >
                  <Columns3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoLayout('uniform')}
                  title="Uniform Grid"
                  className={`p-2 rounded-md transition-colors ${
                    photoLayout === 'uniform'
                      ? 'bg-white text-[#173D32] shadow-sm'
                      : 'text-[#292D29]/70 hover:text-[#173D32]'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoLayout('featured')}
                  title="Featured Layout"
                  className={`p-2 rounded-md transition-colors ${
                    photoLayout === 'featured'
                      ? 'bg-white text-[#173D32] shadow-sm'
                      : 'text-[#292D29]/70 hover:text-[#173D32]'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {mediaTab === 'photos' ? (
          filteredPhotos.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-2xl border border-[#173D32]/10 space-y-2">
              <p className="font-serif text-2xl text-[#173D32]">
                No Photographs in This Filter
              </p>
              <p className="text-sm text-[#292D29]/70">
                Try another category or upload new photos via the Admin Photo Gallery.
              </p>
            </div>
          ) : photoLayout === 'uniform' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPhotos.map((item, idx) => (
                <figure key={item.id} className="space-y-2">
                  <MediaFrame
                    asset={item}
                    overrideAspectRatio="4:5"
                    hoverZoom
                    onClick={() => setLightboxIdx(idx)}
                  />
                  <figcaption className="px-1">
                    <p className="text-sm font-medium text-[#173D32]">{item.title}</p>
                    <p className="text-xs text-[#292D29]/65">
                      {item.category}
                      {item.journeyDay ? ` · Day 0${item.journeyDay}` : ''}
                      {item.dateLabel ? ` · ${item.dateLabel}` : ''}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : photoLayout === 'featured' ? (
            <div className="space-y-8">
              <figure className="space-y-2.5">
                <MediaFrame
                  asset={filteredPhotos[0]}
                  overrideAspectRatio="16:9"
                  hoverZoom
                  onClick={() => setLightboxIdx(0)}
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <span className="font-serif text-xl text-[#173D32]">
                    {filteredPhotos[0].title}
                  </span>
                  <span className="text-xs text-[#292D29]/65">
                    {filteredPhotos[0].category}
                    {filteredPhotos[0].journeyDay
                      ? ` · Day 0${filteredPhotos[0].journeyDay}`
                      : ''}
                  </span>
                </figcaption>
              </figure>
              {filteredPhotos.length > 1 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPhotos.slice(1).map((item, idx) => (
                    <figure key={item.id} className="space-y-2">
                      <MediaFrame
                        asset={item}
                        overrideAspectRatio="3:2"
                        hoverZoom
                        onClick={() => setLightboxIdx(idx + 1)}
                      />
                      <figcaption className="text-xs text-[#292D29]/75 px-1">
                        {item.title}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filteredPhotos.map((item, idx) => (
                <figure key={item.id} className="break-inside-avoid space-y-2">
                  <MediaFrame
                    asset={item}
                    hoverZoom
                    onClick={() => setLightboxIdx(idx)}
                  />
                  <figcaption className="px-1">
                    <p className="text-sm font-medium text-[#173D32]">{item.title}</p>
                    <p className="text-xs text-[#292D29]/65">
                      {item.category}
                      {item.journeyDay ? ` · Day 0${item.journeyDay}` : ''}
                      {item.dateLabel ? ` · ${item.dateLabel}` : ''}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )
        ) : filteredVideos.length === 0 ? (
          <div className="py-20 text-center bg-white rounded-2xl border border-[#173D32]/10 space-y-2">
            <p className="font-serif text-2xl text-[#173D32]">
              No Videos in This Filter
            </p>
            <p className="text-sm text-[#292D29]/70">
              Add YouTube links, Google Drive links, or video files in Admin → Video Gallery.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredVideos.map((vid) => (
              <div
                key={vid.id}
                onClick={() => setActiveVideo(vid)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveVideo(vid);
                  }
                }}
                className="group bg-white rounded-2xl overflow-hidden border border-[#173D32]/10 cursor-pointer shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-video bg-[#E9E3D5] overflow-hidden">
                  {!vid.thumbnailPath &&
                  /\.(mp4|webm|mov)(\?.*)?$/i.test(vid.filePath) ? (
                    <video
                      src={`${vid.filePath}#t=0.5`}
                      preload="metadata"
                      muted
                      playsInline
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <MediaFrame
                      asset={{
                        ...vid,
                        filePath: vid.thumbnailPath || '',
                        mediaType: 'image',
                      }}
                      overrideAspectRatio="16:9"
                      overrideRadius="square"
                      hoverZoom
                      fallbackTitle={vid.title}
                      fallbackHint="Click to open video player"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-[#F7F5ED] text-[#173D32] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <Play className="w-5 h-5 ml-0.5 fill-current" />
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#344B37]/80">
                    <span>{vid.category}</span>
                    {vid.journeyDay && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Day 0{vid.journeyDay}</span>
                      </>
                    )}
                    {vid.duration && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{vid.duration}</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-serif text-2xl text-[#173D32]">{vid.title}</h2>
                  {vid.description && (
                    <p className="text-sm text-[#292D29]/80 leading-relaxed">
                      {vid.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ImageLightbox
        items={filteredPhotos}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelectIndex={(idx) => setLightboxIdx(idx)}
      />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
};
