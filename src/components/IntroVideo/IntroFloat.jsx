"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Play, X } from "lucide-react";
import IntroVideoPlayer from "./IntroVideoPlayer";

function introSectionInView() {
  const intro = document.getElementById("intro-video");
  if (!intro) return false;
  const rect = intro.getBoundingClientRect();
  return rect.top < window.innerHeight * 0.72 && rect.bottom > 96;
}

export default function IntroFloat() {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [introInView, setIntroInView] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setReady(false);
    setOpen(false);

    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reveal = () => {
      if (cancelled) return;
      window.setTimeout(() => {
        if (!cancelled) setReady(true);
      }, reduce ? 0 : 380);
    };

    if (document.readyState === "complete") reveal();
    else window.addEventListener("load", reveal, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", reveal);
    };
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      setIntroInView(false);
      return undefined;
    }

    const update = () => setIntroInView(introSectionInView());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const visible = ready && !introInView && !open;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`fixed bottom-5 right-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white shadow-lift transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:bottom-8 md:right-8 ${
          visible
            ? "translate-x-0 opacity-100"
            : "pointer-events-none translate-x-[120%] opacity-0"
        }`}
        aria-haspopup="dialog"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
      >
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-signal">
          <Play className="ml-0.5 size-4 fill-current" />
        </span>
        Watch Intro
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/70 p-4 backdrop-blur-sm md:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Intro video"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-3xl bg-stone p-3 shadow-lift md:p-4"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <p className="text-sm font-semibold text-ink">Meet Abdullah</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex size-11 items-center justify-center rounded-full border border-ink/10 text-ink"
                aria-label="Close intro video"
              >
                <X size={18} />
              </button>
            </div>
            <IntroVideoPlayer />
          </div>
        </div>
      ) : null}
    </>
  );
}
