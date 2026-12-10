import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Cpu, Globe2, Handshake, Layers, Satellite, ShieldCheck, Target, Users } from "lucide-react";
import { CtaBand, Photo, SectionTitle } from "@/components/site";
import { img } from "@/lib/images";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GPTL – Geospatial Surveying, GIS & Planning | Dhaka" },
      { name: "description", content: "GeoPrecision Technology Ltd. delivers surveying, GIS mapping, remote sensing, LiDAR, UAV and urban planning solutions across Bangladesh." },
      { property: "og:title", content: "GPTL – GeoPrecision Technology Ltd." },
      { property: "og:description", content: "Geographical intelligence with absolute precision." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICES = [
  { icon: Building2, t: "Urban Planning", d: "Development policy, sustainable infrastructure, urban design and climate resilience." },
  { icon: Target, t: "Survey & Solution", d: "Topographic, cadastral and geospatial surveys with total stations, GNSS and UAVs." },
  { icon: Globe2, t: "GIS Analysis & Mapping", d: "Spatial analysis, geodatabases, modelling and map production in ArcGIS Pro, QGIS and more." },
  { icon: Satellite, t: "Remote Sensing", d: "Satellite and aerial imagery processing, classification and change detection." },
  { icon: Layers, t: "LiDAR & Aerial Survey", d: "Point clouds, orthomosaics, DSMs, DTMs and 3D surface models." },
  { icon: ShieldCheck, t: "Feasibility Study", d: "Risk identification, cost-benefit analysis and sectoral assessments." },
];

const WHY = [
  { icon: ShieldCheck, t: "Unwavering Precision", d: "Rigorous QA/QC processes ensure accurate, reliable, fit-for-purpose data." },
  { icon: Cpu, t: "Technology at Our Core", d: "Continuous investment in the latest hardware, software and proprietary algorithms." },
  { icon: Users, t: "Expert Team", d: "Surveyors, data scientists, GIS analysts and software engineers working together." },
  { icon: Handshake, t: "Client-Centric Approach", d: "Customized solutions built in partnership that deliver measurable ROI." },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <img src={img("drone-landscape")} alt="Survey drone flying over a landscape" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-linear-to-r from-primary via-primary/80 to-primary/20" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-[1.2fr_1fr] md:py-32">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-accent-soft">Precision · Innovation · Solution</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight md:text-6xl">Geographical intelligence with absolute precision.</h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/80">GeoPrecision Technology Ltd. turns complex spatial data into actionable insight for governments, businesses and organizations — through surveying, GIS, remote sensing and planning.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/services" className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-bold text-accent-foreground transition-transform hover:-translate-y-0.5">Our services <ArrowRight className="size-4" /></Link>
              <Link to="/contact" className="rounded-md border border-primary-foreground/40 px-6 py-3 font-bold hover:bg-primary-foreground/10">Contact us</Link>
            </div>
          </div>
          <div className="relative hidden md:block">
            <img src={img("green-city")} alt="Green city skyline" className="h-96 w-full rounded-xl object-cover shadow-card" />
            <img src={img("hero-survey")} alt="Surveying instrument at a construction site" className="absolute -bottom-10 -left-10 h-48 w-40 rounded-xl border-4 border-background object-cover shadow-card" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <Photo name="walkway" alt="Tree-lined urban walkway" className="h-80 w-full" />
          <div className="grid gap-4">
            <Photo name="team-field" alt="GPTL team on a field survey" className="h-38 w-full" />
            <Photo name="sustainability" alt="Sustainability and net-zero concept" className="h-38 w-full" />
          </div>
        </div>
        <div>
          <SectionTitle eyebrow="About us" title="A premier geospatial solutions provider" />
          <p className="mt-6 text-muted-foreground">GeoPrecision Technology Ltd. (GPTL) specializes in transforming complex geographical information into actionable intelligence, empowering businesses, governments and organizations to make smarter, data-driven decisions.</p>
          <p className="mt-4 text-muted-foreground">By leveraging AI, IoT and machine learning, we bridge the gap between raw spatial data and strategic insight — helping clients optimize operations, mitigate risk and discover new opportunities.</p>
          <Link to="/about" className="mt-6 inline-flex items-center gap-2 font-bold text-accent">Learn more about GPTL <ArrowRight className="size-4" /></Link>
        </div>
      </section>

      <section className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="What we do" title="Our services" center />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <div key={s.t} className="group rounded-xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-card">
                <div className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground group-hover:bg-accent"><s.icon className="size-6" /></div>
                <h3 className="mt-5 font-display text-xl font-bold text-primary">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center"><Link to="/services" className="inline-flex items-center gap-2 font-bold text-accent">View all services <ArrowRight className="size-4" /></Link></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <SectionTitle eyebrow="Why choose GPTL" title="End-to-end solutions, from field to decision" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {WHY.map((w) => (
                <div key={w.t}>
                  <w.icon className="size-7 text-accent" />
                  <h3 className="mt-3 font-display font-bold text-primary">{w.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{w.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Photo name="static-gnss" alt="Static GNSS observation in the field" className="col-span-2 h-64 w-full" />
            <Photo name="workstation" alt="3D photogrammetry workstation" className="h-44 w-full" />
            <Photo name="boat-survey" alt="Hydrological survey from a boat" className="h-44 w-full" />
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
          <div className="rounded-xl border border-primary-foreground/15 p-8">
            <h3 className="font-display text-2xl font-extrabold text-accent-soft">Vision</h3>
            <p className="mt-3 text-primary-foreground/85">To be the global benchmark in sustainable geospatial solutions, shaping a resilient and net-zero future through intelligent planning and precision technology.</p>
          </div>
          <div className="rounded-xl border border-primary-foreground/15 p-8">
            <h3 className="font-display text-2xl font-extrabold text-accent-soft">Mission</h3>
            <p className="mt-3 text-primary-foreground/85">To guide sustainable development with integrated geospatial solutions that de-risk projects and optimize outcomes.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
