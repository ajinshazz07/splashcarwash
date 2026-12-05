"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav } from "@/content/site";
import { bookMessage, waLink } from "@/lib/links";
import { Close, Menu, WhatsApp } from "./icons";
import { Logo } from "./logo";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const here = (href: string) => (href === "/" ? path === "/" : path.startsWith(href.replace(/\/$/, "")));

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-rinse/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" aria-label="Splash home" className="inline-flex min-h-11 items-center">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7 font-semibold">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={here(n.href) ? "page" : undefined}
                  className="link-wash py-2 text-ink-soft hover:text-white aria-[current=page]:text-white aria-[current=page]:underline aria-[current=page]:decoration-volt aria-[current=page]:decoration-[3px] aria-[current=page]:underline-offset-8"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={waLink(bookMessage())} className="btn btn-line hidden min-h-11 py-2 sm:inline-flex" target="_blank" rel="noopener">
            <WhatsApp className="h-5 w-5" />
            Book on WhatsApp
          </a>
          <button
            type="button"
            className="grid h-12 w-12 place-items-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-white/10 bg-rinse lg:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={here(n.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-2 py-3 text-lg font-semibold aria-[current=page]:text-splash-deep"
                >
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <a href={waLink(bookMessage())} className="btn btn-wax btn-glow w-full" target="_blank" rel="noopener">
                <WhatsApp className="h-5 w-5" />
                Book on WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
