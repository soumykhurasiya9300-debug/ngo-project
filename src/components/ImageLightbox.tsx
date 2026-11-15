import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MediaAsset } from '../types/cms';

interface ImageLightboxProps {
  items: MediaAsset[];
  currentIndex: number | null;
  onClose: () => void;
  onSelectIndex: (idx: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  items,
  currentIndex,
  onClose,
  onSelectIndex,
}) => {
  const isOpen = currentIndex !== null && items[currentIndex] !== undefined;
  const current = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onSelectIndex((currentIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, currentIndex, items.length, onClose, onSelectIndex]);

  if (!isOpen || !current || currentIndex === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F1B17]/95 backdrop-blur-sm flex flex-col justify-between p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between text-[#F7F5ED]/80 text-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 text-xs tracking-wide uppercase">
          <span>{current.category}</span>
          {current.journeyDay && (
            <>
              <span aria-hidden="true">·</span>
              <span>Day {String(current.journeyDay).padStart(2, '0')}</span>
            </>
          )}
          {current.dateLabel && (
            <>
              <span aria-hidden="true">·</span>
              <span>{current.dateLabel}</span>
            </>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-lg text-[#F7F5ED] hover:bg-white/10 transition-colors"
          aria-label="Close lightbox"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {items.length > 1 && (
          <button
            onClick={() =>
              onSelectIndex((currentIndex - 1 + items.length) % items.length)
            }
            className="absolute left-0 md:left-4 z-10 p-3 rounded-full bg-black/40 text-[#F7F5ED] hover:bg-black/70 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <img
          src={current.filePath}
          alt={current.altText || current.title}
          referrerPolicy="no-referrer"
          className="max-h-[72vh] max-w-full object-contain rounded-lg shadow-2xl"
        />

        {items.length > 1 && (
          <button
            onClick={() => onSelectIndex((currentIndex + 1) % items.length)}
            className="absolute right-0 md:right-4 z-10 p-3 rounded-full bg-black/40 text-[#F7F5ED] hover:bg-black/70 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      <div
        className="max-w-3xl mx-auto text-center text-[#F7F5ED]"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="font-serif text-xl font-medium">{current.title}</h3>
        {(current.caption || current.description) && (
          <p className="mt-1.5 text-sm text-[#F7F5ED]/75 leading-relaxed">
            {current.caption || current.description}
          </p>
        )}
        <p className="mt-2 text-xs text-[#B99A62] tabular-nums">
          {currentIndex + 1} / {items.length}
        </p>
      </div>
    </div>
  );
};
