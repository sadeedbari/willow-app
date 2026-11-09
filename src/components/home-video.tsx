"use client";

import { useState } from "react";

// Click-to-play YouTube embed. Nothing is requested from YouTube until the
// visitor presses play, and the player then loads from youtube-nocookie.com,
// so the page stays fast and no third-party cookies are set up front.
const VIDEO_ID = "Q24TSIUFaZg";

export function HomeVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-border shadow-[0_30px_60px_-20px_rgba(38,48,43,0.28)]">
      <div className="relative aspect-video w-full bg-foreground">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
            title="What is Willow?"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play the video: What is Willow? (1 minute 40 seconds)"
            className="group absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-4 text-white"
            style={{
              background:
                "radial-gradient(90% 120% at 15% 0%, rgba(79,158,140,0.55) 0%, transparent 60%), radial-gradient(80% 100% at 100% 100%, rgba(158,143,214,0.5) 0%, transparent 60%), linear-gradient(135deg, #1f2b28 0%, #2e6e5f 100%)",
            }}
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-lg transition group-hover:scale-105 group-focus-visible:scale-105 sm:h-24 sm:w-24">
              <svg viewBox="0 0 24 24" className="ml-1 h-9 w-9 text-brand-ink sm:h-11 sm:w-11" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.5-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z" />
              </svg>
            </span>
            <span className="text-center">
              <span className="block text-[20px] font-bold tracking-tight sm:text-[26px]">What is Willow?</span>
              <span className="mt-1 block text-[13.5px] text-white/80 sm:text-[15px]">
                Watch a 1 minute 40 second walkthrough
              </span>
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
