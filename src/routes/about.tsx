import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, Photo, SectionTitle } from "@/components/site";
import { img } from "@/lib/images";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About GPTL – Leadership & Company Information" },
      { name: "description", content: "Meet the board of GeoPrecision Technology Ltd., read our MD's message and see our company registration details." },
      { property: "og:title", content: "About GeoPrecision Technology Ltd." },
      { property: "og:description", content: "Our story, leadership, vision and company information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const BOARD = [
  { img: "dir-rashid", name: "Md. Rashid Sahriar", role: "Chairman", bio: "B.URP, Khulna University of Engineering and Technology (KUET); Masters in “GIS for Environment and Development”, Jahangirnagar University. Specialist in GIS analysis, coordinate systems, geoprocessing of cadastral maps, geodesy and GNSS, UAV flying and photogrammetry processing." },
  { img: "dir-mushfiq", name: "Mushfiqur Rahman Chowdhury", role: "Managing Director", bio: "B.URP, KUET; Masters in “GIS for Environment and Development”, Jahangirnagar University. Specialist in GIS analysis, field GIS, data collection design and management, water modelling, environmental impact assessment and geoprocessing of cadastral maps." },
  { img: "dir-harun", name: "Harun-Or-Rashid", role: "Director (Business Development)", bio: "M.Com. in Management, MCUC. Over two decades of experience in corporate sales since 1998." },
];

const INFO: [string, string][] = [
  ["Name of the Firm", "GeoPrecision Technology Ltd."], ["Short Name", "GPTL"],
  ["Type of Constitution", "Private Limited Company"], ["Year of Establishment", "2025"],
  ["Country of Incorporation", "Bangladesh"], ["Trade License No.", "TRAD/DNCC/014463/2025"],
  ["Company Registration No.", "C-202391/2025"], ["Taxpayer’s Identity Number", "341847804279"],
  ["Nature of Business", "Consulting Services"], ["Mailing Address", "9/B North Tower, Sector-07, Uttara, Dhaka-1230"],
];

function About() {
  return (
    <>
      <PageHero eyebrow="About us" title="Shaping a smarter, more sustainable future" image={img("walkway")}>
        Delivering geographical intelligence with absolute precision since 2025.
      </PageHero>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-[1fr_1.4fr]">
        <Photo name="md-portrait" alt="Mushfiqur Rahman Chowdhury Seam, Managing Director" className="h-[28rem] w-full" />
        <div>
          <SectionTitle eyebrow="Welcome" title="Message from the Managing Director" />
          <div className="mt-6 space-y-4 italic text-muted-foreground">
            <p>As the Managing Director of GeoPrecision Technology Limited, it is my pleasure to welcome you to our company. I am proud to lead a team dedicated to providing innovative solutions in surveying, master planning, feasibility studies, GIS-based applications and remote sensing.</p>
            <p>At GeoPrecision Technology, we are committed to excellence, integrity and innovation. Whether you're looking to transform your projects with cutting-edge GIS technology or seeking in-depth feasibility analysis, we have the expertise and resources to support your goals.</p>
            <p>Thank you for considering us as your trusted partner. We look forward to partnering with you on your next successful venture.</p>
          </div>
          <p className="mt-6 font-display font-bold text-primary">Musfiqur Rahman Chowdhury Seam</p>
          <p className="text-sm text-accent">Managing Director, GeoPrecision Technology Limited</p>
        </div>
      </section>

      <section className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Leadership" title="Board of Directors" center />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {BOARD.map((b) => (
              <article key={b.name} className="overflow-hidden rounded-xl bg-card shadow-card">
                <img src={img(b.img)} alt={b.name} loading="lazy" className="h-72 w-full bg-secondary object-cover object-top" />
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-primary">{b.name}</h3>
                  <p className="text-sm font-semibold text-accent">{b.role}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{b.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Credentials" title="Company information" />
          <dl className="mt-8 divide-y divide-border rounded-xl border border-border">
            {INFO.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-4 px-5 py-3 text-sm">
                <dt className="font-semibold text-accent">{k}</dt><dd className="text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
          <h3 className="mt-12 font-display text-2xl font-extrabold text-primary">Our commitment</h3>
          <p className="mt-3 text-muted-foreground">Innovation is embedded in our culture. We invest in R&amp;D to explore Digital Twins, Augmented Reality for spatial data visualization and next-generation satellite analytics — so our clients are always equipped for the future.</p>
        </div>
        <figure>
          <Photo name="certificate" alt="Certificate of Incorporation No. C-202391/2025" className="w-full border border-border" />
          <figcaption className="mt-3 text-center text-sm text-muted-foreground">Certificate of Incorporation, RJSC Bangladesh — 22 May 2025</figcaption>
        </figure>
      </section>

      <section className="grid md:grid-cols-2">
        <img src={img("team-field")} alt="GPTL team at a project site" loading="lazy" className="h-80 w-full object-cover" />
        <img src={img("sustainability")} alt="Net-zero sustainability icons" loading="lazy" className="h-80 w-full object-cover" />
      </section>
      <CtaBand />
    </>
  );
}
