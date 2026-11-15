import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import type {
  AspectRatioOption,
  CornerRadiusOption,
  MediaAsset,
  ObjectPositionOption,
} from '../types/cms';

interface MediaFrameProps {
  asset?: MediaAsset | null;
  fallbackTitle?: string;
  fallbackHint?: string;
  overrideAspectRatio?: AspectRatioOption;
  overrideRadius?: CornerRadiusOption;
  className?: string;
  imgClassName?: string;
  hoverZoom?: boolean;
  onClick?: () => void;
  showPlaceholderNote?: boolean;
}

const ASPECT_CLASSES: Record<AspectRatioOption, string> = {
  original: '',
  '1:1': 'aspect-square',
  '4:5': 'aspect-[4/5]',
  '3:2': 'aspect-[3/2]',
  '16:9': 'aspect-video',
  '9:16': 'aspect-[9/16]',
};

const RADIUS_CLASSES: Record<CornerRadiusOption, string> = {
  square: 'rounded-none',
  'slightly-rounded': 'rounded-lg',
  rounded: 'rounded-2xl',
  full: 'rounded-full',
};

export function resolveObjectPosition(
  pos: ObjectPositionOption,
  focalX = 50,
  focalY = 50
): string {
  switch (pos) {
    case 'left':
      return '0% 50%';
    case 'right':
      return '100% 50%';
    case 'top':
      return '50% 0%';
    case 'bottom':
      return '50% 100%';
    case 'custom':
      return `${focalX}% ${focalY}%`;
    case 'center':
    default:
      return `${focalX}% ${focalY}%`;
  }
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  asset,
  fallbackTitle = 'Field Photograph Pending',
  fallbackHint = 'Upload verified documentary image via Admin Media Manager',
  overrideAspectRatio,
  overrideRadius,
  className = '',
  imgClassName = '',
  hoverZoom = false,
  onClick,
  showPlaceholderNote = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const aspect = overrideAspectRatio || asset?.aspectRatio || '3:2';
  const radius = overrideRadius || asset?.cornerRadius || 'rounded';
  const aspectClass = ASPECT_CLASSES[aspect] || '';
  const radiusClass = RADIUS_CLASSES[radius] || 'rounded-2xl';
  const objectFit = asset?.objectFit === 'contain' ? 'object-contain' : 'object-cover';
  const zoom = asset?.zoom && asset.zoom >= 1 ? asset.zoom : 1;
  const focalPos = resolveObjectPosition(
    asset?.objectPosition || 'center',
    asset?.focalX ?? 50,
    asset?.focalY ?? 50
  );

  const src = asset?.mediaType === 'video' ? asset.thumbnailPath : asset?.filePath;
  const hasImage = Boolean(src) && !imgFailed;

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      className={`group relative overflow-hidden bg-[#E9E3D5] ${aspectClass} ${radiusClass} ${
        onClick ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#173D32]' : ''
      } ${className}`}
    >
      {hasImage ? (
        <img
          src={src}
          alt={asset?.altText || asset?.title || fallbackTitle}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          style={{
            objectPosition: focalPos,
            transform: `scale(${zoom})`,
            transformOrigin: focalPos,
          }}
          className={`w-full h-full ${objectFit} transition-transform duration-500 ease-out ${
            hoverZoom ? 'group-hover:scale-[1.04]' : ''
          } ${imgClassName}`}
        />
      ) : (
        <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#E9E3D5] via-[#F7F5ED] to-[#A8B9A0]/25 border border-[#173D32]/12">
          <div className="w-11 h-11 rounded-full bg-[#173D32]/10 flex items-center justify-center mb-3 text-[#173D32]">
            <Camera className="w-5 h-5" />
          </div>
          <p className="font-serif text-base text-[#173D32] font-medium">
            {asset?.title || fallbackTitle}
          </p>
          <p className="mt-1 text-xs text-[#292D29]/65 max-w-xs leading-relaxed">
            {fallbackHint}
          </p>
        </div>
      )}

      {showPlaceholderNote && asset?.isPlaceholder && hasImage && (
        <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
          <span className="inline-block bg-[#173D32]/85 backdrop-blur-sm text-[#F7F5ED] text-[11px] px-2.5 py-1 rounded">
            Editorial placeholder · Replace in Admin
          </span>
        </div>
      )}
    </div>
  );
};
