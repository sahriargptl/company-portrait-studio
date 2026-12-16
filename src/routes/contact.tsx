import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, PageHero, SectionTitle } from "@/components/site";
import { img } from "@/lib/images";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact GPTL – Uttara, Dhaka" },
      { name: "description", content: "Contact GeoPrecision Technology Ltd. at North Tower, Sector-07, Uttara, Dhaka. Call +8801754247702 or email info@gptl.com.bd." },
      { property: "og:title", content: "Contact GeoPrecision Technology Ltd." },
      { property: "og:description", content: "Ready to bring precision to your projects? Get in touch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const items = [
    { icon: Phone, label: "Phone", lines: CONTACT.phones.map((p) => ({ text: p, href: `tel:${p}` })) },
    { icon: Mail, label: "Email", lines: [{ text: CONTACT.email, href: `mailto:${CONTACT.email}` }] },
    { icon: Globe, label: "Website", lines: [{ text: CONTACT.web, href: `https://${CONTACT.web}` }] },
    { icon: MapPin, label: "Office", lines: [{ text: CONTACT.address, href: "https://maps.google.com/?q=North+Tower+Sector+7+Uttara+Dhaka" }] },
  ];
  return (
    <>
      <PageHero eyebrow="Get in touch" title="Let's discuss your next project" image={img("gnss-topcon")}>
        Contact GeoPrecision Technology Ltd. today to discuss your needs and discover the GPTL advantage.
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
        <div className="grid gap-6 sm:grid-cols-2">
          {items.map((it) => (
            <div key={it.label} className="rounded-xl border border-border bg-card p-6">
              <div className="flex size-11 items-center justify-center rounded-lg bg-accent text-accent-foreground"><it.icon className="size-5" /></div>
              <h2 className="mt-4 font-display font-bold text-primary">{it.label}</h2>
              {it.lines.map((l) => <a key={l.text} href={l.href} className="mt-1 block break-words text-sm text-muted-foreground hover:text-accent">{l.text}</a>)}
            </div>
          ))}
        </div>
        <div className="overflow-hidden rounded-xl border border-border">
          <iframe title="GPTL office location" className="h-full min-h-96 w-full" loading="lazy"
            src="https://www.google.com/maps?q=North%20Tower%20Sector%207%20Uttara%20Dhaka&output=embed" />
        </div>
      </section>
      <section className="bg-secondary/40">
        <div className="mx-auto max-w-3xl px-6 py-24">
          <SectionTitle eyebrow="Contact us" title="Send us a message" center />
          <ContactForm />
        </div>
      </section>
    </>
  );
}

const FIELD = "mt-1 w-full rounded-md border border-input bg-background px-4 py-3 text-sm text-foreground outline-hidden focus:border-accent focus:ring-3 focus:ring-accent/20";

// On the exported static site this form posts to contact.php, which sends the email
// (see scripts/export-static.ts). Keep the field names in sync with scripts/contact-handler.php.
function ContactForm() {
  const [previewNote, setPreviewNote] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPreviewNote(true);
  };
  return (
    <form method="post" action="contact.php#contact-form" id="contact-form" onSubmit={onSubmit}
      className="mt-10 rounded-xl border border-border bg-card p-6 shadow-card md:p-8">
      <div id="form-status">
        {previewNote && (
          <p role="status" className="mb-6 rounded-md border border-border bg-secondary px-4 py-3 text-sm text-foreground">
            This is a preview. Messages are sent once the site is running on your PHP hosting.
          </p>
        )}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-primary">Full name *
          <input name="name" type="text" required maxLength={100} autoComplete="name" className={FIELD} />
        </label>
        <label className="block text-sm font-semibold text-primary">Email *
          <input name="email" type="email" required maxLength={150} autoComplete="email" className={FIELD} />
        </label>
        <label className="block text-sm font-semibold text-primary">Phone
          <input name="phone" type="tel" maxLength={30} autoComplete="tel" className={FIELD} />
        </label>
        <label className="block text-sm font-semibold text-primary">Subject *
          <input name="subject" type="text" required maxLength={150} className={FIELD} />
        </label>
        <label className="block text-sm font-semibold text-primary sm:col-span-2">Message *
          <textarea name="message" required maxLength={5000} rows={6} className={FIELD} />
        </label>
      </div>
      {/* Spam trap: real visitors never see or fill this field. */}
      <div className="hidden" aria-hidden="true">
        <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" className="mt-6 rounded-md bg-accent px-7 py-3 font-bold text-accent-foreground transition-transform hover:-translate-y-0.5">
        Send message
      </button>
    </form>
  );
}
