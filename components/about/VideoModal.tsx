"use client";

import { useRef } from "react";
import { Play, X } from "lucide-react";

/** White play button that opens the company video in a modal dialog. */
export function VideoModal({ src, exists }: { src: string; exists: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  function close() {
    videoRef.current?.pause();
    dialogRef.current?.close();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label="Play video about Car Rental"
        aria-haspopup="dialog"
        className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-[0_12px_32px_rgba(11,18,32,0.35)] transition-transform duration-300 ease-out-expo hover:scale-105 focus-visible:outline-white lg:size-20"
      >
        <span
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-white/50 motion-safe:animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite]"
        />
        <Play size={26} fill="currentColor" strokeWidth={0} aria-hidden className="ml-1" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Car Rental video"
        onClose={() => videoRef.current?.pause()}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        className="m-auto w-[min(960px,calc(100vw-32px))] overflow-visible rounded-[20px] bg-black p-0 backdrop:bg-ink/75 backdrop:backdrop-blur-sm"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close video"
          className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full bg-white text-black transition-colors hover:bg-surface"
        >
          <X size={22} aria-hidden />
        </button>
        {exists ? (
          <video
            ref={videoRef}
            src={src}
            controls
            playsInline
            preload="none"
            className="aspect-video w-full rounded-[20px] bg-black"
          />
        ) : (
          <div
            data-missing-image={src}
            className="flex aspect-video w-full items-center justify-center rounded-[20px] bg-ink-2 p-6 text-center text-base text-white/70"
          >
            Video coming soon
          </div>
        )}
      </dialog>
    </>
  );
}
