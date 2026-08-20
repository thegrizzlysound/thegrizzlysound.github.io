"use client";

import { navLinks, site } from "@/lib/content";

export function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="text-display text-xl text-blood-bright text-glow"
        >
          {site.artistName}
        </a>
        <ul className="flex items-center gap-6 text-sm tracking-wide text-muted">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="uppercase transition-colors hover:text-blood-bright"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
