const mods = import.meta.glob<{ url: string }>("../assets/*.asset.json", { eager: true, import: "default" });

/** Look up a company-profile image by its file name, e.g. img("matrice"). */
export function img(name: string): string {
  for (const [path, mod] of Object.entries(mods)) {
    const base = path.split("/").pop()?.replace(/\.(jpg|png)\.asset\.json$/, "");
    if (base === name) return mod.url;
  }
  return "";
}
