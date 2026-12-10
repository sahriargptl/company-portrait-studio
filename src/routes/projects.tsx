import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, SectionTitle } from "@/components/site";
import { img } from "@/lib/images";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects & Maps – GIS Portfolio | GPTL" },
      { name: "description", content: "Sample GPTL outputs: cadastral GIS mapping, water quality mapping, land use change detection, NDVI analysis and land acquisition mapping." },
      { property: "og:title", content: "GPTL Project Portfolio" },
      { property: "og:description", content: "Maps that serve as strategic instruments for decision-making." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Projects,
});

const WORK = [
  { img: "gis-cadastral", t: "Cadastral GIS Mapping — Maheshkhali", d: "Mouza sheet digitization and parcel mapping over satellite imagery." },
  { img: "water-quality", t: "Water Quality Mapping — Dharmapasha", d: "Interpolated DO, BOD, pH and TDS surfaces from field samples." },
  { img: "landuse-change", t: "Land Cover Change Detection (2019–2024)", d: "Multi-temporal classification revealing land cover transitions." },
  { img: "ndvi", t: "NDVI Comparison (2014 vs 2025)", d: "Vegetation health analysis along a project alignment." },
  { img: "land-acquisition", t: "Land Acquisition Mapping", d: "Parcel-level acquisition plan along a border corridor alignment." },
  { img: "land-maps", t: "Land Cover Mapping", d: "Temporal land cover mapping for urban growth analysis." },
];

function Projects() {
  return (
    <>
      <PageHero eyebrow="Portfolio" title="Maps that drive decisions" image={img("gis-cadastral")}>
        Smart planning, effective resource allocation and sustainable development — supported by actionable spatial insight.
      </PageHero>
      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle eyebrow="GIS mapping" title="Selected outputs" />
        <p className="mt-6 max-w-3xl text-muted-foreground">Cadastral maps, land use / land cover, zoning maps, infrastructure and utility mapping, topographic and thematic analysis, and custom digital maps and dashboards.</p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {WORK.map((w) => (
            <a key={w.t} href={img(w.img)} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-card">
              <div className="h-80 overflow-hidden bg-background p-3">
                <img src={img(w.img)} alt={w.t} loading="lazy" className="h-full w-full object-contain transition-transform group-hover:scale-105" />
              </div>
              <div className="border-t border-border p-5">
                <h3 className="font-display font-bold text-primary">{w.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{w.d}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="In the field" title="Our teams at work" center />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {["field-review", "boat-survey", "community", "static-gnss", "cadastral-field", "river-platform", "crowd", "team-field"].map((n) => (
              <img key={n} src={img(n)} alt="GPTL field work" loading="lazy" className="h-56 w-full rounded-lg object-cover" />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
