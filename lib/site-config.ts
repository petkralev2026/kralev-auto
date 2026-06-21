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
      "Кралев Ауто е шоурум за внимателно подбрани автомобили — прозрачност, грижа и стил на всяка стъпка от сделката.",
    locale: "bg-BG",
  },

  contact: {
    // Verified via mobile.bg / car24.bg / Google listings on 2026-06-20.
    // Double-check the phone number with your brother before going live —
    // it came from a third-party listing aggregator, not him directly.
    phoneDisplay: "0894 610 602",
    phoneHref: "tel:+359894610602",
    whatsappHref: "https://wa.me/359894610602",
    email: "info@kralevauto.bg", // no public email found — placeholder, please confirm
    addressLine: "Буйна Яна, бул. „Гоце Делчев“ 59, 7015 Русе, България",
    workingHours: [
      { days: "Понеделник – Петък", hours: "09:00 – 18:00" },
      { days: "Събота", hours: "10:00 – 16:00" },
      { days: "Неделя", hours: "По заявка" },
    ],
    mapEmbedSrc:
      "https://www.google.com/maps?q=Кралев+Ауто,+Гоце+Делчев+59,+Русе&output=embed",
    mapsLinkHref: "https://maps.google.com/?q=Кралев+Ауто,+Гоце+Делчев+59,+Русе",
    // Real Google listing — 62 reviews, 5.00/5 (verified 2026-06-20). We link
    // to it instead of copying review text, since that text belongs to the
    // people who wrote it for Google, not this site.
    googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Кралев+Ауто+Гоце+Делчев+59+Русе",
  },

  social: {
    instagram: { handle: "@kralevauto", href: "https://instagram.com/kralevauto" },
    tiktok: { handle: "Кралев АУТО", href: "https://www.tiktok.com/@kralevauto" },
    facebook: { handle: "Кралев АУТО", href: "https://www.facebook.com/www.KRALEVAUTO.mobile.bg/" },
  },

  // 62 reviews / 5.00 rating is real, pulled from their Google listing
  // (oink.bg) on 2026-06-20 — update the rest once your brother confirms.
  stats: [
    { value: 62, suffix: "+", label: "отзива в Google (5.00/5)" },
    { value: 10, suffix: "+", label: "години опит" },
    { value: 98, suffix: "%", label: "доволни клиенти" },
    { value: 24, suffix: "ч", label: "средно време за отговор" },
  ],

  nav: [
    { label: "Начало", href: "/" },
    { label: "Автомобили", href: "/inventory" },
    { label: "Галерия", href: "/#galeriya" },
    { label: "Видео", href: "/#videa" },
    { label: "Отзиви", href: "/#otzivi" },
    { label: "Контакти", href: "/#kontakti" },
  ],
} as const;
