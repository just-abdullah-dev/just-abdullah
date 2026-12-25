"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { INTRO_VIDEO } from "@/lib/introVideo";

export default function IntroVideoPlayer({ className = "" }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-ink/10 bg-ink shadow-soft ${className}`}
    >
      <div className="relative aspect-video w-full">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={INTRO_VIDEO.embedUrl}
            title={INTRO_VIDEO.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0"
            aria-label={`Play intro video, ${INTRO_VIDEO.duration}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={INTRO_VIDEO.thumbnail}
              alt=""
              className="h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-ink/35 transition group-hover:bg-ink/25" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="inline-flex size-16 items-center justify-center rounded-full bg-white text-ink shadow-lift transition group-hover:scale-105 md:size-[4.5rem]">
                <Play className="ml-1 size-7 fill-current" />
              </span>
            </span>
            <span className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
              {INTRO_VIDEO.duration}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
