"use client";

import { useFormState, useFormStatus } from "react-dom";
import { Phone, Mail, MapPin, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { submitContactAction, ContactFormState } from "@/app/actions/contact";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const initialState: ContactFormState = { status: "idle" };

export function ContactSection() {
  const [state, formAction] = useFormState(submitContactAction, initialState);

  return (
    <section id="kontakti" className="scroll-mt-24 py-24 md:py-32">
      <div className="container-page">
        <SectionHeading eyebrow="Контакти" title="Елате до нас или ни пишете" />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-md border border-charcoal-800">
              <iframe
                src={siteConfig.contact.mapEmbedSrc}
                title="Локация на Кралев Ауто"
                loading="lazy"
                className="h-72 w-full grayscale invert-[0.92] contrast-[0.9] md:h-80"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid gap-4 rounded-md border border-charcoal-800 bg-charcoal-900 p-6 text-sm sm:grid-cols-2">
              <a href={siteConfig.contact.phoneHref} className="flex items-center gap-3 text-ivory-dim hover:text-gold">
                <Phone size={17} className="text-gold" /> {siteConfig.contact.phoneDisplay}
              </a>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 text-ivory-dim hover:text-gold">
                <Mail size={17} className="text-gold" /> {siteConfig.contact.email}
              </a>
              <a
                href={siteConfig.contact.mapsLinkHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-ivory-dim hover:text-gold sm:col-span-2"
              >
                <MapPin size={17} className="mt-0.5 shrink-0 text-gold" />
                {siteConfig.contact.addressLine}
              </a>
              <div className="flex items-start gap-3 text-ivory-dim sm:col-span-2">
                <Clock size={17} className="mt-0.5 shrink-0 text-gold" />
                <ul className="space-y-1">
                  {siteConfig.contact.workingHours.map((h) => (
                    <li key={h.days} className="flex gap-2">
                      <span className="text-muted">{h.days}:</span> {h.hours}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-md border border-charcoal-800 bg-charcoal-900 p-6 md:p-8">
              <h3 className="font-display text-xl text-ivory">Изпратете запитване</h3>
              <p className="mt-2 text-sm text-muted">Отговаряме обикновено в рамките на работния ден.</p>

              {state.status === "success" ? (
                <div className="mt-6 flex items-start gap-3 rounded border border-gold/30 bg-gold/5 p-4 text-sm text-ivory-dim">
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />
                  <p>{state.message}</p>
                </div>
              ) : (
                <form action={formAction} className="mt-6 space-y-5">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    className="absolute -left-[9999px]"
                    aria-hidden="true"
                  />
                  <div>
                    <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-widest2 text-muted">
                      Име
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      className="w-full rounded border border-charcoal-700 bg-charcoal-950 px-4 py-3 text-sm text-ivory placeholder:text-muted focus:border-gold"
                      placeholder="Вашето име"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-xs uppercase tracking-widest2 text-muted">
                      Телефон
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      className="w-full rounded border border-charcoal-700 bg-charcoal-950 px-4 py-3 text-sm text-ivory placeholder:text-muted focus:border-gold"
                      placeholder="08XX XXX XXX"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-widest2 text-muted">
                      Съобщение
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      className="w-full resize-none rounded border border-charcoal-700 bg-charcoal-950 px-4 py-3 text-sm text-ivory placeholder:text-muted focus:border-gold"
                      placeholder="Интересувам се от..."
                    />
                  </div>
                  {state.status === "error" && (
                    <div className="flex items-start gap-2 text-sm text-red-400">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" />
                      <p>{state.message}</p>
                    </div>
                  )}
                  <ContactSubmitButton />
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactSubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Изпращане..." : "Изпрати запитване"}
    </Button>
  );
}
