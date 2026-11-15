export interface ParsedVideo {
  embedUrl: string | null;
  type: 'youtube' | 'gdrive' | 'upload' | 'external' | 'none';
  reason?: string;
}

export function parseVideoUrl(
  filePath: string,
  videoSource?: string
): ParsedVideo {
  const url = (filePath || '').trim();
  if (!url) {
    return {
      embedUrl: null,
      type: 'none',
      reason: 'No video file or URL has been linked to this slot yet.',
    };
  }

  if (url.startsWith('/uploads/') || videoSource === 'upload') {
    return { embedUrl: url, type: 'upload' };
  }

  // YouTube
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,15})/
  );
  if (ytMatch?.[1]) {
    return {
      embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`,
      type: 'youtube',
    };
  }

  // Google Drive
  const gdMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (gdMatch?.[1]) {
    return {
      embedUrl: `https://drive.google.com/file/d/${gdMatch[1]}/preview`,
      type: 'gdrive',
    };
  }
  const gdOpenMatch = url.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/);
  if (gdOpenMatch?.[1]) {
    return {
      embedUrl: `https://drive.google.com/file/d/${gdOpenMatch[1]}/preview`,
      type: 'gdrive',
    };
  }

  if (/\.(mp4|webm|mov)(\?.*)?$/i.test(url)) {
    return { embedUrl: url, type: 'upload' };
  }

  return {
    embedUrl: null,
    type: 'external',
    reason:
      'This link cannot be embedded directly inside the player. Use a YouTube link, Google Drive file link (with "Anyone with link" sharing), or upload an MP4 file.',
  };
}
