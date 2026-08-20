import { tourDates } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function TourDates() {
  const tickerItems = [...tourDates, ...tourDates];

  return (
    <section id="tour" className="py-28">
      <Reveal className="mx-auto max-w-5xl px-6">
        <h2 className="text-display text-3xl text-blood-bright text-glow sm:text-4xl">
          Upcoming Shows
        </h2>
      </Reveal>

      <div className="my-10 overflow-hidden border-y border-border bg-background-raised py-3">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {tickerItems.map((show, i) => (
            <span
              key={i}
              className="text-sm uppercase tracking-widest text-amber"
            >
              {show.city} &middot; {formatDate(show.date)}
              <span className="ml-12 text-steel">/</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-3xl divide-y divide-border px-6">
        {tourDates.map((show, i) => (
          <Reveal key={`${show.date}-${show.city}`} delay={i * 90}>
            <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-sm text-muted">
                  {formatDate(show.date)}
                </p>
                <p className="text-lg text-foreground">
                  {show.venue} &mdash; {show.city}
                </p>
              </div>
              <a
                href={show.ticketUrl}
                className="w-fit rounded-sm border border-steel px-4 py-2 text-xs font-semibold uppercase tracking-widest text-foreground transition-colors hover:border-blood hover:text-blood-bright"
              >
                Tickets
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
