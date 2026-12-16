import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Mail, Menu, MapPin, Phone, X } from "lucide-react";
import { img } from "@/lib/images";

export const CONTACT = {
  email: "info@gptl.com.bd",
  phones: ["+8801754247702", "+8801326824223"],
  address: "9/B North Tower, Sector-07, Uttara, Dhaka-1230, Bangladesh",
  web: "www.gptl.com.bd",
};

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/equipment", label: "Equipment" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="shrink-0">
          <img src={img("logo")} alt="GPTL – GeoPrecision Technology Ltd." className="h-14 w-auto" />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="text-sm font-semibold uppercase tracking-wide text-foreground/70 transition-colors hover:text-accent data-[status=active]:text-accent">
              {n.label}
            </Link>
          ))}
        </nav>
        <button className="md:hidden" aria-label="Menu" aria-expanded={open} data-menu-toggle onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {/* Always in the HTML so the static export can open it without React. */}
      <nav data-mobile-menu className={`${open ? "flex" : "hidden"} flex-col border-t border-border px-6 py-4 md:hidden`}>
        {NAV.map((n) => (
          <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 font-semibold">{n.label}</Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <div className="inline-block rounded-md bg-background p-2">
            <img src={img("logo")} alt="GPTL" className="h-12 w-auto" loading="lazy" />
          </div>
          <p className="mt-4 text-sm text-primary-foreground/70">Precision. Innovation. Solution. Geospatial data and technology solutions for smarter, data-driven decisions.</p>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold">Explore</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-primary-foreground/80">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-primary-foreground">{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="space-y-3 text-sm text-primary-foreground/80">
          <h3 className="font-display text-lg font-bold text-primary-foreground">Contact</h3>
          <p className="flex gap-2"><MapPin className="size-4 shrink-0" />{CONTACT.address}</p>
          {CONTACT.phones.map((p) => <a key={p} href={`tel:${p}`} className="flex gap-2 hover:text-primary-foreground"><Phone className="size-4" />{p}</a>)}
          <a href={`mailto:${CONTACT.email}`} className="flex gap-2 hover:text-primary-foreground"><Mail className="size-4" />{CONTACT.email}</a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} GeoPrecision Technology Ltd. · Reg. No. C-202391/2025 · Uttara, Dhaka
      </div>
    </footer>
  );
}

export function PageHero({ title, eyebrow, image, children }: { title: string; eyebrow: string; image: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" fetchPriority="high" />
      <div className="absolute inset-0 bg-linear-to-r from-primary via-primary/85 to-primary/30" />
      <div className="relative mx-auto max-w-7xl px-6 py-24">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-accent-soft">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold md:text-6xl">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg text-primary-foreground/80">{children}</div>}
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, center }: { eyebrow: string; title: string; center?: boolean }) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-accent">{eyebrow}</p>
      <h2 className="mt-2 font-display text-3xl font-extrabold text-primary md:text-4xl">{title}</h2>
      <div className={`mt-4 h-1 w-16 bg-accent ${center ? "mx-auto" : ""}`} />
    </div>
  );
}

export function Photo({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  return <img src={img(name)} alt={alt} loading="lazy" className={`rounded-lg object-cover shadow-card ${className}`} />;
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-accent text-accent-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-3xl font-extrabold">Ready to bring precision to your projects?</h2>
          <p className="mt-2 text-accent-foreground/85">Talk to GPTL about your needs and discover the GPTL advantage.</p>
        </div>
        <Link to="/contact" className="rounded-md bg-background px-7 py-3 font-bold text-primary shadow-card transition-transform hover:-translate-y-0.5">Get in touch</Link>
      </div>
    </section>
  );
}
