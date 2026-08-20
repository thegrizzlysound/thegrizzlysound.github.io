import { contactEmail, site, socials } from "@/lib/content";
import { socialIcons } from "@/components/icons";
import { Reveal } from "@/components/Reveal";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-background-raised">
      <Reveal className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-20 text-center">
        <h2 className="text-display text-3xl text-blood-bright text-glow-amber sm:text-4xl">
          Stay Loud
        </h2>
        <p className="max-w-md text-muted">
          Booking, press, and fan mail — reach out directly.
        </p>
        <a
          href={`mailto:${contactEmail}`}
          className="text-lg text-amber underline decoration-amber/40 underline-offset-4 transition-colors hover:text-blood-bright"
        >
          {contactEmail}
        </a>

        <div className="mt-4 flex items-center gap-5">
          {socials.map((social) => {
            const Icon = socialIcons[social.id];
            return (
              <a
                key={social.id}
                href={social.href}
                aria-label={social.label}
                className="text-foreground/70 transition-colors hover:text-blood-bright"
              >
                {Icon ? <Icon className="h-6 w-6" /> : social.label}
              </a>
            );
          })}
        </div>

        <p className="mt-10 text-xs tracking-widest text-steel">
          &copy; {new Date().getFullYear()} {site.artistName.toUpperCase()}
        </p>
      </Reveal>
    </footer>
  );
}
