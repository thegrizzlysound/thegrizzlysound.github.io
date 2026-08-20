import { site } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/optimized/hero-loop.mp4"
        poster="/videos/optimized/hero-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/videos/optimized/hero-loop.webm" type="video/webm" />
        <source src="/videos/optimized/hero-loop.mp4" type="video/mp4" />
      </video>

      {/* darken + tint the footage so text stays legible */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
      <div className="absolute inset-0 bg-blood/10" />

      {/* occasional lightning flash */}
      <div className="animate-flash pointer-events-none absolute inset-0 bg-white" />

      <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
        <h1 className="text-display animate-flicker text-5xl text-blood-bright sm:text-7xl md:text-8xl">
          {site.artistName}
        </h1>
        <p className="max-w-xl text-lg text-foreground/90 sm:text-xl">
          {site.tagline}
        </p>
        <p className="max-w-md text-sm text-muted sm:text-base">
          {site.heroBlurb}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#videos"
            className="animate-pulse-glow rounded-sm border border-blood bg-blood px-6 py-3 text-sm font-semibold uppercase tracking-widest text-foreground transition-colors hover:bg-blood-bright"
          >
            Watch Live
          </a>
          <a
            href="#tour"
            className="rounded-sm border border-steel px-6 py-3 text-sm font-semibold uppercase tracking-widest text-foreground transition-colors hover:border-amber hover:text-amber"
          >
            Tour Dates
          </a>
        </div>
      </div>

      <div className="divider-jagged absolute bottom-0 left-0 z-10" />
    </section>
  );
}
