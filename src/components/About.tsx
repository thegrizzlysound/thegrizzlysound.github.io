import { bio } from "@/lib/content";
import { Reveal } from "@/components/Reveal";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-3xl px-6 py-28">
      <Reveal>
        <h2 className="text-display text-3xl text-blood-bright text-glow sm:text-4xl">
          The Story
        </h2>
      </Reveal>
      <div className="mt-8 space-y-5">
        {bio.paragraphs.map((paragraph, i) => (
          <Reveal key={i} delay={i * 120}>
            <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
              {paragraph}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
