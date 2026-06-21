"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-charcoal-800 bg-charcoal-950/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav className="container-page flex h-20 items-center justify-between">
        <Link href="/" className="font-display text-lg tracking-wide text-ivory" aria-label="Кралев Ауто — начало">
          KRALEV<span className="text-gold">.</span>AUTO
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm font-medium text-ivory-dim transition-colors hover:text-gold"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 md:flex">
          <a
            href={siteConfig.contact.phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-ivory-dim hover:text-gold"
          >
            <Phone size={15} />
            {siteConfig.contact.phoneDisplay}
          </a>
          <ButtonLink href="/inventory" size="md">
            Разгледай автомобилите
          </ButtonLink>
        </div>

        <button
          className="text-ivory md:hidden"
          aria-label={open ? "Затвори менюто" : "Отвори менюто"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-charcoal-800 bg-charcoal-950 px-6 pb-8 pt-4 md:hidden">
          <ul className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base font-medium text-ivory-dim hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3">
            <a href={siteConfig.contact.phoneHref} className="flex items-center gap-2 py-2 text-ivory-dim">
              <Phone size={16} /> {siteConfig.contact.phoneDisplay}
            </a>
            <ButtonLink href="/inventory" size="lg" className="w-full">
              Разгледай автомобилите
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
