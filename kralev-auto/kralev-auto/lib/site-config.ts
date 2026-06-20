/**
 * site-config.ts
 * ------------------------------------------------------------------------
 * Single source of truth for every piece of editable brand/business data:
 * phone numbers, social links, address, working hours, trust stats.
 *
 * Edit THIS file when the business details change — nothing else in the
 * codebase should hardcode a phone number, handle, or address.
 * ------------------------------------------------------------------------
 */

export const siteConfig = {
  brand: {
    name: "Кралев Ауто",
    nameLatin: "Kralev Auto",
    tagline: "Автомобили, подбрани с прецизност.",
    description:
      "Кралев Ауто е дигитален шоурум за внимателно подбрани автомобили — прозрачност, грижа и стил на всяка стъпка от сделката.",
    locale: "bg-BG",
  },

  contact: {
    phoneDisplay: "+359 88 888 8888",
    phoneHref: "tel:+359888888888",
    whatsappHref: "https://wa.me/359888888888",
    email: "info@kralevauto.bg",
    addressLine: "бул. „Липник“ 123, Русе, България",
    workingHours: [
      { days: "Понеделник – Петък", hours: "09:00 – 18:00" },
      { days: "Събота", hours: "10:00 – 16:00" },
      { days: "Неделя", hours: "По заявка" },
    ],
    mapEmbedSrc:
      "https://www.google.com/maps?q=Ruse,Bulgaria&output=embed",
    mapsLinkHref: "https://maps.google.com/?q=Kralev+Auto+Ruse",
  },

  social: {
    instagram: { handle: "@kralev.auto", href: "https://instagram.com/kralev.auto" },
    tiktok: { handle: "@kralev.auto", href: "https://tiktok.com/@kralev.auto" },
    youtube: { handle: "Kralev Auto", href: "https://youtube.com/@kralevauto" },
  },

  // Shown in the homepage trust strip. Replace with real, verified numbers.
  stats: [
    { value: 150, suffix: "+", label: "продадени автомобила" },
    { value: 10, suffix: "+", label: "години опит" },
    { value: 98, suffix: "%", label: "доволни клиенти" },
    { value: 24, suffix: "ч", label: "средно време за отговор" },
  ],

  nav: [
    { label: "Начало", href: "/" },
    { label: "Автомобили", href: "/inventory" },
    { label: "Галерия", href: "/#galeriya" },
    { label: "Отзиви", href: "/#otzivi" },
    { label: "Контакти", href: "/#kontakti" },
  ],
} as const;
