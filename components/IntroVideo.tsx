"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { track } from "@vercel/analytics";
import { Play } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { Reveal } from "./Reveal";

const POSTER = "/video/fngn-tanitim-poster.webp";
const SRC_HD = "/video/fngn-tanitim-1080.mp4";
const SRC_SD = "/video/fngn-tanitim-720.mp4";

/**
 * Agency intro video. Shows a poster until the visitor presses play, so the
 * ~10 MB file is never downloaded unless it is actually watched.
 */
export function IntroVideo() {
  const { t } = useLanguage();
  const v = t.agency.video;
  const [src, setSrc] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const play = () => {
    // Phones and narrow screens get the lighter 720p file.
    setSrc(window.matchMedia("(max-width: 768px)").matches ? SRC_SD : SRC_HD);
    track("intro_video_play");
  };

  return (
    <section aria-label={v.label} className="pb-8 pt-4 sm:pb-12">
      <div className="container-x">
        <Reveal>
          <div className="relative aspect-video overflow-hidden rounded-3xl bg-media dark:ring-1 dark:ring-line sm:rounded-4xl">
            {src ? (
              <video
                ref={videoRef}
                src={src}
                poster={POSTER}
                controls
                autoPlay
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full"
              >
                {v.unsupported}
              </video>
            ) : (
              <button
                type="button"
                onClick={play}
                aria-label={v.play}
                className="group absolute inset-0 h-full w-full"
              >
                <Image
                  src={POSTER}
                  alt=""
                  fill
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/0" />
                <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-accent-fill py-1.5 pl-1.5 pr-4 text-xs font-medium text-on-accent shadow-lg transition-transform duration-300 group-hover:scale-105 sm:bottom-[16%] sm:gap-3 sm:py-3 sm:pl-3 sm:pr-6 sm:text-base">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-accent sm:h-11 sm:w-11">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current sm:h-5 sm:w-5" />
                  </span>
                  {v.cta}
                  <span className="hidden sm:inline">· {v.duration}</span>
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
