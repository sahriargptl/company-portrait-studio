import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero, Photo, SectionTitle } from "@/components/site";
import { img } from "@/lib/images";

export const Route = createFileRoute("/equipment")({
  head: () => ({
    meta: [
      { title: "Equipment – UAVs, RTK GNSS, Total Stations | GPTL" },
      { name: "description", content: "DJI Matrice 300 RTK, Phantom 4, CHCNAV RTK GNSS, Stonex RW 1000 and Kolida X4 total stations, leveling and 3D photogrammetry workstations." },
      { property: "og:title", content: "GPTL Equipment & Technology" },
      { property: "og:description", content: "Our fleet of survey and mapping technology." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Equipment,
});

function Spec({ name, image, specs }: { name: string; image: string; specs: string[] }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex h-56 items-center justify-center bg-background p-4">
        <img src={img(image)} alt={name} loading="lazy" className="max-h-full max-w-full object-contain" />
      </div>
      <div className="border-t border-border p-6">
        <h3 className="font-display text-lg font-bold text-primary">{name}</h3>
        <ul className="mt-3 space-y-1 text-sm text-muted-foreground">{specs.map((s) => <li key={s}>· {s}</li>)}</ul>
      </div>
    </div>
  );
}

function Equipment() {
  return (
    <>
      <PageHero eyebrow="Technology" title="Survey, GIS mapping & remote sensing equipment" image={img("drone-landscape")}>
        A robust fleet of advanced UAVs and survey instruments for high-precision data across every terrain.
      </PageHero>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle eyebrow="UAV fleet" title="Drones for mapping & 3D models" />
        <p className="mt-6 max-w-3xl text-muted-foreground">With platforms such as the DJI Phantom 4 RTK, Matrice 300 RTK and other industry-leading UAV systems, GPTL performs high-precision surveys and produces detailed topographic maps, accurate orthophotos and 3D models.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <Spec name="DJI Matrice 300 RTK" image="matrice" specs={["DJI mapping drone", "45 MP camera, 960p resolution", "Endurance up to 55 minutes", "Maximum altitude 7000 m", "Landing accuracy 20 cm"]} />
          <Spec name="DJI Phantom 4" image="phantom" specs={["Multipurpose drone", "Max flight time ~30 minutes", "5-direction obstacle sensing", "GPS/GLONASS positioning", "Angular speed S-mode 250°/s, A-mode 150°/s"]} />
        </div>
      </section>

      <section className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Positioning" title="CHCNAV RTK GNSS" />
          <p className="mt-6 max-w-3xl text-muted-foreground">Using CHCNAV and Emlid RTK GNSS receivers, we deliver centimeter-level accuracy — around 0.8 cm horizontally and 1.5 cm vertically — for cadastral and topographic surveys, infrastructure planning and boundary demarcation. 624-channel GNSS tracks GPS, GLONASS, Galileo and BeiDou, with Bluetooth, Wi-Fi, NFC, 4G and a UHF radio for rover range up to 5 km.</p>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[["gnss-rover", "CHCNAV rover receiver"], ["gnss-case", "GNSS receiver kit"], ["gnss-handheld", "Field data controller"], ["gnss-tripod", "Base and rover setup"]].map(([n, a]) => (
              <figure key={n} className="rounded-xl bg-card p-4 text-center">
                <img src={img(n ?? "")} alt={a} loading="lazy" className="mx-auto h-40 object-contain" />
                <figcaption className="mt-3 text-sm font-semibold text-primary">{a}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Core competency" title="Static GNSS observation" />
          <p className="mt-6 text-muted-foreground">A high-precision method where GNSS receivers remain stationary for an extended period to collect raw satellite data. GPTL has core competency in static GNSS observation and processing for precise positional data.</p>
        </div>
        <Photo name="static-gnss" alt="Static GNSS observation in the field" className="h-96 w-full" />
      </section>

      <section className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle eyebrow="Instruments" title="Total stations" />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Spec name="Stonex RW 1000 1″ Total Station" image="stonex" specs={["Absolute encoder reading system", "Accuracy 1″, 30x magnification", "Field of view 1°30′", "Minimum focusing 1.0 m, 45 mm aperture"]} />
            <Spec name="Kolida X4 Total Station" image="kolida" specs={["Reflectorless range up to 1000 m", "Single prism range up to 5 km", "Angle accuracy 1″", "2mm+2ppm with prism, 3mm+2ppm without", "30X erect telescope, 45 mm aperture"]} />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Photo name="field-mountain-1" alt="Survey crew in a paddy field" className="h-80 w-full" />
            <Photo name="field-mountain-2" alt="Surveyor using a total station" className="h-80 w-full" />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2">
        <div>
          <SectionTitle eyebrow="Heights" title="Leveling" />
          <p className="mt-6 text-muted-foreground">Leveling surveys determine height differences between points on the ground — fundamental for construction, mapping, roads and canals. GPTL has core competency in leveling survey and processing with precise height data.</p>
          <Photo name="leveling" alt="Leveling survey work" className="mt-8 w-full" />
        </div>
        <div>
          <SectionTitle eyebrow="Processing" title="3D workstation" />
          <p className="mt-6 text-muted-foreground">Stereo 3D photogrammetry workstations turn aerial imagery into accurate models, maps and measurements.</p>
          <Photo name="workstation" alt="3D photogrammetry workstation" className="mt-8 w-full" />
          <Photo name="gnss-topcon" alt="GNSS receiver on a tripod" className="mt-6 h-64 w-full" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
