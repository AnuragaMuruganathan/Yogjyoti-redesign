"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { social } from "@/lib/content";
import { Close } from "./icons";

const VideoContext = createContext<() => void>(() => {});

export const useVideo = () => useContext(VideoContext);

// Native <dialog> gives focus trapping, Esc-to-close and a top layer for free.
export function VideoProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  const open = useCallback(() => {
    setPlaying(true);
    ref.current?.showModal();
  }, []);

  const close = () => ref.current?.close();

  return (
    <VideoContext.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        aria-label="Intro video"
        onClose={() => setPlaying(false)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[min(92vw,1100px)] overflow-visible bg-transparent p-0 backdrop:bg-ink/85 backdrop:backdrop-blur-sm"
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-ink">
          {playing && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${social.youtubeId}?autoplay=1&rel=0`}
              title="YogJyoti intro video"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          )}
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close video"
          className="on-dark absolute -top-14 right-0 grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <Close />
        </button>
      </dialog>
    </VideoContext.Provider>
  );
}
