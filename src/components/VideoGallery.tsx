"use client";

import { useRef } from "react";
import { videoGallery } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

function VideoCard({
  title,
  src,
  poster,
  delay,
}: {
  title: string;
  src: string;
  poster: string;
  delay: number;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  return (
    <Reveal delay={delay}>
      <div
        className="group relative aspect-video overflow-hidden rounded-sm border border-steel bg-background-raised transition-transform duration-300 hover:-translate-y-1 hover:border-blood"
        onMouseEnter={() => videoRef.current?.play()}
        onMouseLeave={() => {
          const v = videoRef.current;
          if (!v) return;
          v.pause();
          v.currentTime = 0;
        }}
      >
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          controls
          preload="none"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber">
            {title}
          </p>
        </div>
      </div>
    </Reveal>
  );
}

export function VideoGallery() {
  return (
    <section id="videos" className="mx-auto max-w-5xl px-6 py-28">
      <Reveal>
        <h2 className="text-display text-3xl text-blood-bright text-glow sm:text-4xl">
          Live Footage
        </h2>
      </Reveal>
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {videoGallery.map((clip, i) => (
          <VideoCard
            key={clip.id}
            title={clip.title}
            src={clip.src}
            poster={clip.poster}
            delay={i * 100}
          />
        ))}
      </div>
    </section>
  );
}
