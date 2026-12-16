// Builds a plain static copy of the site (HTML + CSS + images, no Node.js needed on the host)
// with the Contact page as contact.php. Run: bun scripts/export-static.ts [output folder]
// Needs the dev server on localhost:8080 to download the images.
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const out = resolve(process.argv[2] ?? "/tmp/gptl-static");
const ASSET_HOST = process.env["ASSET_HOST"] ?? "http://localhost:8080";

// route -> exported file name
const PAGES: Record<string, string> = {
  "/": "index.html",
  "/about": "about.html",
  "/services": "services.html",
  "/equipment": "equipment.html",
  "/projects": "projects.html",
  "/contact": "contact.php",
};

if (!process.env["SKIP_BUILD"]) execSync("bun run build", { cwd: root, stdio: "inherit" });

function findClientDir(): string {
  const stack = [join(root, ".output"), join(root, "dist")].filter(existsSync);
  while (stack.length) {
    const dir = stack.pop()!;
    if (existsSync(join(dir, "about", "index.html")) || existsSync(join(dir, "about.html"))) return dir;
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      if (name !== "node_modules" && statSync(p).isDirectory()) stack.push(p);
    }
  }
  throw new Error("Prerendered pages not found in the build output");
}
const client = findClientDir();

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "images"), { recursive: true });
mkdirSync(join(out, "assets"), { recursive: true });

const MENU_SCRIPT = `<script>
document.addEventListener("click", function (e) {
  var btn = e.target.closest("[data-menu-toggle]");
  if (!btn) return;
  var menu = document.querySelector("[data-mobile-menu]");
  var open = menu.classList.toggle("hidden") === false;
  menu.classList.toggle("flex", open);
  btn.setAttribute("aria-expanded", String(open));
});
</script>`;

const STATUS_PHP = `<?php if ($sent): ?>
<p role="status" class="mb-6 rounded-md border border-border bg-secondary px-4 py-3 text-sm font-semibold text-foreground">Thank you. Your message has been sent and we will get back to you soon.</p>
<?php elseif ($errors): ?>
<div role="alert" class="mb-6 rounded-md border border-destructive bg-background px-4 py-3 text-sm text-destructive"><?php foreach ($errors as $error): ?><p><?= h($error) ?></p><?php endforeach; ?></div>
<?php endif; ?>`;

const images = new Map<string, string>(); // remote path -> local file name
const cssFiles = new Set<string>();

function must(html: string, pattern: RegExp, replacement: string, what: string): string {
  if (!pattern.test(html)) throw new Error(`Export: could not find ${what}`);
  return html.replace(pattern, replacement);
}

function convert(html: string, file: string): string {
  // No React on the static host: drop every script and script preload.
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  html = html.replace(/<link\b[^>]*rel="(?:modulepreload|preload)"[^>]*>/g, "");
  // Images hosted by Lovable -> local images/ folder.
  html = html.replace(/\/__l5e\/assets-v1\/[0-9a-f-]+\/([\w.\-]+)/g, (path, name: string) => {
    images.set(path, name);
    return `images/${name}`;
  });
  html = html.replace(/(href|src)="\/assets\/([^"]+)"/g, (_m, attr: string, name: string) => {
    if (name.endsWith(".css")) cssFiles.add(name);
    return `${attr}="assets/${name}"`;
  });
  html = html.replace(/href="\/favicon\.png"/g, 'href="favicon.png"');
  // Page links -> file names.
  html = html.replace(/href="(\/[a-z]*)\/?(#[^"]*)?"/g, (m, path: string, hash?: string) => {
    const target = PAGES[path];
    return target ? `href="${target}${hash ?? ""}"` : m;
  });
  html = html.replace("</body>", `${MENU_SCRIPT}</body>`);

  if (file === "contact.php") {
    html = must(html, /<div id="form-status">[\s\S]*?<\/div>/, `<div id="form-status">${STATUS_PHP}</div>`, "the form status box");
    for (const field of ["name", "email", "phone", "subject"]) {
      html = must(html, new RegExp(`(<input\\b[^>]*\\bname="${field}")`), `$1 value="<?= h($form['${field}']) ?>"`, `the ${field} field`);
    }
    html = must(html, /(<textarea\b[^>]*\bname="message"[^>]*>)[\s\S]*?<\/textarea>/, `$1<?= h($form['message']) ?></textarea>`, "the message field");
    // "<?" must never appear outside our own PHP blocks.
    html = readFileSync(join(root, "scripts/contact-handler.php"), "utf8").trimEnd() + "\n" + html;
  }
  if (/\/__l5e\/|src="\/|href="\/(?!\/)/.test(html)) throw new Error(`Export: ${file} still has site-root links`);
  return html;
}

for (const [route, file] of Object.entries(PAGES)) {
  const candidates = route === "/" ? ["index.html"] : [`${route.slice(1)}/index.html`, `${route.slice(1)}.html`];
  const source = candidates.map((c) => join(client, c)).find(existsSync);
  if (!source) throw new Error(`Prerendered page missing for ${route}`);
  writeFileSync(join(out, file), convert(readFileSync(source, "utf8"), file));
}

for (const name of cssFiles) {
  let css = readFileSync(join(client, "assets", name), "utf8");
  css = css.replace(/\/__l5e\/assets-v1\/[0-9a-f-]+\/([\w.\-]+)/g, (path, img: string) => {
    images.set(path, img);
    return `../images/${img}`;
  });
  writeFileSync(join(out, "assets", name), css);
}
cpSync(join(root, "public/favicon.png"), join(out, "favicon.png"));
cpSync(join(root, "public/robots.txt"), join(out, "robots.txt"));

const names = new Set<string>();
for (const [path, name] of images) {
  if (names.has(name)) throw new Error(`Two images share the name ${name}`);
  names.add(name);
  const res = await fetch(ASSET_HOST + path);
  if (!res.ok) throw new Error(`Image download failed: ${path} (${res.status})`);
  writeFileSync(join(out, "images", name), Buffer.from(await res.arrayBuffer()));
}

// Apache: old-style addresses such as /about and /contact keep working.
writeFileSync(join(out, ".htaccess"), `DirectoryIndex index.html
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^([a-z]+)/?$ $1.html [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.php -f
RewriteRule ^([a-z]+)/?$ $1.php [L]
</IfModule>
`);

console.log(`Static site written to ${out}: ${Object.values(PAGES).join(", ")}, ${images.size} images`);
