"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

export interface LightboxVideo {
  src: string;
  /** Intrinsic size, so the player has its shape before the file loads. */
  width: number;
  height: number;
}

/** A button that plays a video in an overlay on top of the page. */
export default function VideoLightbox({
  video,
  title,
  className,
  children,
}: {
  video: LightboxVideo;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" data-card-link aria-haspopup="dialog" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {/* In <body>, so the player isn't nested in the card's heading. */}
      {open && createPortal(<Player video={video} title={title} onClose={() => setOpen(false)} />, document.body)}
    </>
  );
}

function Player({ video, title, onClose }: { video: LightboxVideo; title: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  // The page behind stays put while the overlay is open.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    const root = document.documentElement;
    const { overflow, scrollbarGutter } = root.style;
    if (window.innerWidth > root.clientWidth) root.style.scrollbarGutter = "stable";
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = overflow;
      root.style.scrollbarGutter = scrollbarGutter;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title} video`}
      onClose={onClose}
      // Anything that isn't the video or the close button is the backdrop.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/80 open:flex open:items-center open:justify-center"
    >
      <video
        src={video.src}
        width={video.width}
        height={video.height}
        controls
        autoPlay
        playsInline
        aria-label={`${title} walkthrough`}
        className="h-auto max-h-[calc(100dvh-144px)] w-auto max-w-[calc(100vw-32px)] rounded-[16px] bg-bg-surface"
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
      />
      <button
        type="button"
        aria-label="Close video"
        onClick={close}
        className="absolute right-[16px] top-[16px] flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </dialog>
  );
}
