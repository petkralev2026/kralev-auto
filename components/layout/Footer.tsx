import Link from "next/link";
import { Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

// lucide-react has no TikTok glyph — a small inline mark keeps the icon set visually consistent.
function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82a4.28 4.28 0 0 1-2.93-1.18 4.32 4.32 0 0 1-1.31-2.96h-3.1v13.62a2.6 2.6 0 1 1-2.05-2.54V9.6a5.7 5.7 0 1 0 5.15 5.67V9.4a7.34 7.34 0 0 0 4.24 1.35V7.65a4.3 4.3 0 0 1-.0-1.83Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-charcoal-800 bg-charcoal-950">
      <div className="container-page grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-lg tracking-wide text-ivory">
            KRALEV<span className="text-gold">.</span>AUTO
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{siteConfig.brand.description}</p>
        </div>

        <div>
          <p className="eyebrow mb-4">Навигация</p>
          <ul className="space-y-3">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-ivory-dim hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Контакти</p>
          <ul className="space-y-3 text-sm text-ivory-dim">
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-gold" />
              <a href={siteConfig.contact.phoneHref} className="hover:text-gold">
                {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-gold" />
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-gold">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={14} className="mt-0.5 shrink-0 text-gold" />
              <span>{siteConfig.contact.addressLine}</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Последвайте ни</p>
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.social.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded border border-charcoal-700 text-ivory-dim transition-colors hover:border-gold hover:text-gold"
            >
              <Instagram size={17} />
            </a>
            <a
              href={siteConfig.social.tiktok.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex h-10 w-10 items-center justify-center rounded border border-charcoal-700 text-ivory-dim transition-colors hover:border-gold hover:text-gold"
            >
              <TikTokIcon size={16} />
            </a>
            <a
              href={siteConfig.social.facebook.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded border border-charcoal-700 text-ivory-dim transition-colors hover:border-gold hover:text-gold"
            >
              <Facebook size={17} />
            </a>
          </div>
        </div>
      </div>

      <div className="container-page flex flex-col items-center justify-between gap-3 border-t border-charcoal-800 py-6 text-xs text-muted md:flex-row">
        <p>© {new Date().getFullYear()} Кралев Ауто. Всички права запазени.</p>
        <Link href="/admin/login" className="hover:text-gold">
          Администрация
        </Link>
      </div>
    </footer>
  );
}
