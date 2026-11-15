import React, { useEffect } from 'react';
import { ExternalLink, Film, X } from 'lucide-react';
import type { MediaAsset } from '../types/cms';
import { parseVideoUrl } from '../utils/video';

interface VideoModalProps {
  video: MediaAsset | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [video, onClose]);

  if (!video) return null;
  const parsed = parseVideoUrl(video.filePath, video.videoSource);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F1B17]/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-[#162721] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#B99A62] uppercase tracking-wider">
              <span>{video.category}</span>
              {video.journeyDay && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Day {String(video.journeyDay).padStart(2, '0')}</span>
                </>
              )}
              {video.duration && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{video.duration}</span>
                </>
              )}
            </div>
            <h3 className="font-serif text-lg md:text-xl text-[#F7F5ED] truncate mt-0.5">
              {video.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[#F7F5ED]/80 hover:text-white hover:bg-white/10 transition-colors shrink-0"
            aria-label="Close video player"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="aspect-video bg-black flex items-center justify-center">
          {parsed.type === 'upload' && parsed.embedUrl ? (
            <video
              src={parsed.embedUrl}
              controls
              playsInline
              preload="metadata"
              poster={video.thumbnailPath || undefined}
              className="w-full h-full"
            />
          ) : (parsed.type === 'youtube' || parsed.type === 'gdrive') &&
            parsed.embedUrl ? (
            <iframe
              src={parsed.embedUrl}
              title={video.title}
              className="w-full h-full border-0"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="p-8 text-center max-w-md text-[#F7F5ED]">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4 text-[#B99A62]">
                <Film className="w-6 h-6" />
              </div>
              <p className="font-serif text-xl mb-2">
                {parsed.type === 'none'
                  ? 'Video Pending Upload'
                  : 'External Embed Unavailable'}
              </p>
              <p className="text-sm text-[#F7F5ED]/75 leading-relaxed">
                {parsed.reason}
              </p>
              {video.filePath && (
                <a
                  href={video.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#B99A62] text-[#173D32] text-sm font-medium hover:bg-[#c9ab74] transition-colors"
                >
                  Open Video Link <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          )}
        </div>

        {(video.description || video.caption) && (
          <div className="px-6 py-4 text-sm text-[#F7F5ED]/80 leading-relaxed">
            {video.description || video.caption}
          </div>
        )}
      </div>
    </div>
  );
};
