import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CtaBand, PageHero, SectionTitle } from "@/components/site";
import { img } from "@/lib/images";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services – Surveying, GIS, LiDAR, Planning | GPTL" },
      { name: "description", content: "Urban planning, land & cadastral survey, GIS mapping, remote sensing, LiDAR, UAV mapping, hydrology, feasibility, EIA and socio-economic surveys." },
      { property: "og:title", content: "GPTL Services" },
      { property: "og:description", content: "An integrated suite of geospatial and planning services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

type Svc = { t: string; d?: string; items: string[]; imgs: string[] };
const SERVICES: Svc[] = [
  { t: "Urban Planning", d: "Planning, development policy, strategy & framework and sustainable infrastructure for shelter, education, health, governance, community space and economic activity — with cultural heritage protection, emergency management, disaster and climate resilience, and urban design.",
    items: ["Land use planning", "Transportation planning", "Infrastructure development", "Housing and community development", "Public engagement", "Policy and regulation", "Environmental sustainability"], imgs: ["urban-aerial", "site-plan"] },
  { t: "Feasibility Study", d: "Identification of risks, constraints and mitigation strategies, cost-benefit analyses, financial projections and sectoral assessments (transport, housing, water, sanitation).",
    items: ["UAV aerial survey", "Mouza sheet alignment", "Area demarcation and feature identification", "Environmental Impact Assessment (EIA)", "Traffic study and forecasting", "Technical, financial and market analysis", "Socio-economic profiling and resettlement planning"], imgs: ["crowd", "meeting"] },
  { t: "Geospatial Data Acquisition & Mapping", items: ["High-resolution topographic and bathymetric surveys", "Aerial & land-based LiDAR scanning", "Photogrammetry and 3D modelling", "Drone (UAV) surveying for rapid, accurate data collection"], imgs: ["gis-layers", "field-review"] },
  { t: "Geographic Information Systems (GIS)", d: "Field GIS data collection, validation, projection and transformation, spatial analysis, geodatabase preparation, modelling, digitizing and georeferencing using ArcGIS Pro, QGIS, SAGA GIS, Global Mapper and more.",
    items: ["Custom GIS platform development and integration", "Spatial data management, analysis and visualization", "Asset management and infrastructure mapping", "Web and mobile GIS application development"], imgs: ["gis-devices", "gis-cadastral"] },
  { t: "Precision Analytics & AI", items: ["Predictive spatial modelling for risk (flood, erosion)", "AI-powered land use / land cover classification", "Site suitability analysis and territory planning", "IoT sensor data integration for real-time monitoring"], imgs: ["iot", "ndvi"] },
  { t: "Land Planning & Land Survey", d: "Boundary demarcation and monumentation, permanent control points (TBMs, CORS), high-precision GNSS surveys, datum transformation, georeferencing of land maps and parcel indexing.",
    items: ["Land area demarcation", "Land use profiling", "Residential site planning", "Land use policy initiative", "Participatory land use service"], imgs: ["land-maps", "hero-survey"] },
  { t: "UAV Mapping & Aerial Survey", d: "Photogrammetric image alignment and stitching, orthomosaics, DSMs, DTMs, texture mapping and 3D surface models, vegetation health (NDVI, canopy height) and land cover classification.",
    items: ["High-resolution aerial imagery, orthophotos and 3D models", "Safe data collection in remote, hazardous or inaccessible areas"], imgs: ["uav-model", "drone-landscape"] },
  { t: "LiDAR 3D Scanning", d: "3D object detection & tracking, sensor fusion, SLAM, LiDAR odometry, urban feature extraction and change detection.",
    items: ["Robust, accurate 3D representation of surveyed sites", "Detailed 3D point clouds, DEMs, DTMs and contour lines"], imgs: ["pointcloud", "bridge-lidar"] },
  { t: "Hydrological Survey & Analysis", items: ["Delineation of watersheds", "Flow modelling and measurement", "Water quality sampling", "Floodplain mapping", "Flood frequency analysis"], imgs: ["ship-sonar", "river-platform"] },
  { t: "Cadastral Survey & Solution", items: ["Land records and land administration", "Boundary measurement and marking", "Corner points, monuments and legal descriptions", "GNSS, total stations and leveling", "Land valuation, taxation and transactions"], imgs: ["cadastral-field", "field-mountain-2"] },
  { t: "Socio-Economic Survey & Resettlement", d: "Household surveys, Focus Group Discussions (FGDs), Key Informant Interviews (KIIs), GIS databases for land acquisition, cost estimation and resettlement planning.",
    items: ["Population size and composition", "Household income and expenditure", "Employment, education and literacy", "Access to healthcare and utilities", "Housing conditions and land ownership", "Migration patterns and social services"], imgs: ["community", "socio-wheel"] },
  { t: "Environmental Study", d: "Baseline survey and data collection, Initial Environmental Examination (IEE), impact estimation, environmental management plans and full-scale Environmental Impact Assessment (EIA).",
    items: ["Baseline data collection", "IEE and EIA", "Environmental management plans"], imgs: ["sustainability", "green-city"] },
  { t: "Consulting & Implementation", items: ["Geospatial strategy and workflow consulting", "End-to-end project management for large-scale infrastructure", "Training and capacity building for client teams"], imgs: ["meeting", "team-field"] },
];

function Services() {
  return (
    <>
      <PageHero eyebrow="Our services" title="An integrated suite of geospatial services" image={img("urban-aerial")}>
        From field data collection to advanced analytics and decision support — tailored to diverse industry needs.
      </PageHero>
      <div className="mx-auto max-w-7xl space-y-24 px-6 py-24">
        {SERVICES.map((s, i) => (
          <section key={s.t} className="grid items-center gap-10 md:grid-cols-2">
            <div className={i % 2 ? "md:order-2" : ""}>
              <SectionTitle eyebrow={`Service ${String(i + 1).padStart(2, "0")}`} title={s.t} />
              {s.d && <p className="mt-6 text-muted-foreground">{s.d}</p>}
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-accent" />{it}</li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-5 gap-4">
              <img src={img(s.imgs[0] ?? "")} alt={s.t} loading="lazy" className="col-span-3 h-72 w-full rounded-lg object-cover shadow-card" />
              <img src={img(s.imgs[1] ?? "")} alt={`${s.t} detail`} loading="lazy" className="col-span-2 mt-10 h-72 w-full rounded-lg bg-card object-cover shadow-card" />
            </div>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
