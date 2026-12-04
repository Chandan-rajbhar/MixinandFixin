import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

/**
 * Image component with explicit width/height, lazy loading (eager for hero),
 * object-cover, and a styled gray/tinted icon box fallback if an image fails to load.
 */
export function SafeImage({
  src,
  alt,
  width = 400,
  height = 300,
  loading = 'lazy',
  className = 'w-full h-full object-cover',
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt || 'Image placeholder'}
        className="w-full h-full bg-surface-low flex flex-col items-center justify-center gap-1 text-muted p-2"
      >
        <ImageIcon className="w-6 h-6 opacity-60" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
