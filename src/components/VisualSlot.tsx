import React, { useState } from 'react';
import { ShieldIcon } from './Icons';

interface VisualSlotProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}

/**
 * Resilient responsive image wrapper with explicit dimensions (prevents CLS)
 * and a clean fallback state if an image fails to load.
 */
export const VisualSlot: React.FC<VisualSlotProps> = ({
  src,
  alt,
  width,
  height,
  priority = false,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[var(--bg-subtle)] text-[var(--text-secondary)] p-6 text-center ${className}`}
      >
        <ShieldIcon className="w-8 h-8 text-[var(--color-accent)]" />
        <p className="text-sm max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
