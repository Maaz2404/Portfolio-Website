"use client";

import { useState } from "react";
import { bookingHref } from "@/lib/booking";

const LINKS = [
  { href: "#work", label: "Case studies" },
  { href: "#services", label: "Services" },
  { href: "#resume", label: "Resume" },
  { href: "#about", label: "About" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-6 h-[72px] flex items-center justify-between">
        <a
          href="#top"
          className="font-display font-semibold text-[17px] text-ink"
        >
          Maaz Ahmad
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] text-ink-soft hover:text-ink transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={bookingHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center rounded-full bg-accent px-5 py-2.5 text-[14px] font-medium text-white hover:bg-accent-dark transition-colors"
        >
          Book a call
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md text-ink"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            {open ? (
              <path
                d="M4 4L16 16M16 4L4 16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M2.5 5H17.5M2.5 10H17.5M2.5 15H17.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-line bg-bg px-6 py-4 flex flex-col items-center gap-4 text-center">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-[15px] text-ink-soft"
            >
              {link.label}
            </a>
          ))}
          <a
            href={bookingHref()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="inline-flex justify-center rounded-full bg-accent px-5 py-2.5 text-[14px] font-medium text-white"
          >
            Book a call
          </a>
        </div>
      )}
    </header>
  );
}
