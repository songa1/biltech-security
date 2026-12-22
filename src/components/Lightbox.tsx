import React, { useEffect } from 'react';
import { CloseIcon } from './Icons';

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
}

interface LightboxProps {
  images: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  images,
  activeIndex,
  onClose,
  onSelectIndex,
}) => {
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        onSelectIndex((activeIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        onSelectIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, activeIndex, images.length, onClose, onSelectIndex]);

  if (!isOpen || activeIndex === null) return null;

  const current = images[activeIndex];
  const hasMultiple = images.length > 1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo preview"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/90 p-4 sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-lg bg-[var(--bg-surface)] shadow-2xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-4 py-3 sm:px-5">
          <p className="text-sm font-medium text-[var(--text-secondary)] tabular-nums">
            Photo {activeIndex + 1} of {images.length}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo preview"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {/* Image frame */}
        <div className="relative flex items-center justify-center bg-slate-100">
          <img
            src={current.src}
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-full object-contain"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + images.length) % images.length)}
                aria-label="Previous photo"
                className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white/95 text-lg font-bold text-[var(--text-primary)] shadow-md transition-colors hover:bg-white"
              >
                &#8249;
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % images.length)}
                aria-label="Next photo"
                className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white/95 text-lg font-bold text-[var(--text-primary)] shadow-md transition-colors hover:bg-white"
              >
                &#8250;
              </button>
            </>
          )}
        </div>

        {/* Caption */}
        <div className="border-t border-[var(--border-hairline)] px-4 py-3.5 sm:px-5">
          <p className="text-sm sm:text-base font-medium text-[var(--text-primary)]">
            {current.caption}
          </p>
        </div>
      </div>
    </div>
  );
};
