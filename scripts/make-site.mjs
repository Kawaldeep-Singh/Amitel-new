/*
 * Runs after "npm run build" (postbuild). Turns out/ into what goes on the hosting:
 *   build/public_html/              the website, for /domains/amitel.in/public_html/
 *   build/amitel-public_html.zip    the same files in one zip
 *   build/amitel-config.php         the mail login made from .env, for /domains/amitel.in/ (above public_html). Never in the zip.
 * build/ is in .gitignore.
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { parseEnv } from "node:util";
import sharp from "sharp";

/* The same widths as imageSizes and deviceSizes in next.config.ts. */
const widths = [128, 256, 384, 640, 828, 1200, 1600];
const site = "build/public_html", zip = "build/amitel-public_html.zip", config = "build/amitel-config.php";
const files = (folder) => readdirSync(folder, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile()).map((entry) => path.join(entry.parentPath, entry.name));

const source = files("src").filter((file) => /\.(tsx?|css)$/.test(file)).map((file) => readFileSync(file, "utf8")).join("\n");

/* Images in the widths the pages ask for (src/lib/imageLoader.ts builds the same names). Only images the site uses.
   They go into out/ first: Vercel publishes that folder, the hosting gets the copy below. */
const images = files("public/images").map((file) => file.replaceAll("\\", "/")).filter((file) => /\.(jpe?g|png|webp)$/.test(file) && source.includes(file.slice("public".length)));
await Promise.all(images.map(async (file) => {
  const base = path.join("out", file.slice("public/".length).replace(/^images\//, "images/sized/").replace(/\.(\w+)$/, "-$1"));
  mkdirSync(path.dirname(base), { recursive: true });
  for (const width of widths) await sharp(file).resize({ width, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`${base}-${width}.webp`);
}));

rmSync(site, { recursive: true, force: true });
rmSync(zip, { force: true });
cpSync("out", site, { recursive: true });

/* Next.js built on Windows writes the link preload files into folders, but the browser asks for them with dots in the name. */
for (const file of files(site)) {
  const [, before, rest] = file.replaceAll("\\", "/").match(/^(.*\/)(__next\.[^/]+\/.+)$/) ?? [];
  if (rest) renameSync(file, before + rest.replaceAll("/", "."));
}
for (const entry of readdirSync(site, { recursive: true, withFileTypes: true })) {
  if (entry.isDirectory() && entry.name.startsWith("__next.")) rmSync(path.join(entry.parentPath, entry.name), { recursive: true, force: true });
}

/* Pictures no page uses stay in the project but are not uploaded. */
for (const file of files("public").map((name) => name.replaceAll("\\", "/"))) {
  if (/\.(jpe?g|png|webp|svg)$/.test(file) && !file.startsWith("public/api/") && !source.includes(file.slice("public".length))) rmSync(path.join(site, file.slice("public/".length)), { force: true });
}

/* Files whose name changes with their content may stay in the browser for a year. */
writeFileSync(path.join(site, "_next/static/.htaccess"), '<IfModule mod_headers.c>\nHeader set Cache-Control "public, max-age=31536000, immutable"\n</IfModule>\n');
writeFileSync(path.join(site, "images/.htaccess"), '<IfModule mod_headers.c>\nHeader set Cache-Control "public, max-age=2592000"\n</IfModule>\n');

/* Mail login: from .env, else the empty sample. */
const env = existsSync(".env") ? parseEnv(readFileSync(".env", "utf8")) : {};
const quote = (value) => `'${String(value).replace(/[\\']/g, "\\$&")}'`;
let php = readFileSync("scripts/amitel-config.sample.php", "utf8").replace("sample: it is pushed to GitHub", "zip or on GitHub");
for (const key of ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "LEAD_FROM_EMAIL", "LEAD_TO_EMAIL"]) {
  if (env[key]) php = php.replace(new RegExp(`('${key}' => )('[^']*'|\\d+),`), (_, start) => `${start}${quote(env[key])},`);
}
writeFileSync(config, php);

/* Stop if the password got into the website by accident. */
if (env.SMTP_PASS && files(site).some((file) => readFileSync(file).includes(env.SMTP_PASS))) {
  rmSync(site, { recursive: true, force: true });
  throw new Error("The mail password was found inside the website files. Nothing was packed.");
}

const temp = mkdtempSync(path.join(tmpdir(), "amitel-zip-"));
try {
  /* git is only used as a zip tool here, with its own temporary index: nothing in the repository changes. */
  const git = (...args) => execFileSync("git", ["-c", "core.autocrlf=false", "-c", "core.safecrlf=false", ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, GIT_DIR: path.join(temp, "repo") } }).trim();
  git("init", "--quiet");
  git("--work-tree", site, "add", "-A", "-f");
  git("archive", "--format=zip", "-o", path.resolve(zip), git("write-tree"));
} finally {
  rmSync(temp, { recursive: true, force: true });
}

const list = files(site);
console.log(`\nWebsite ready: ${site} (${list.length} files, ${(list.reduce((sum, file) => sum + statSync(file).size, 0) / 1048576).toFixed(1)} MB) and ${zip}`);
console.log(`Mail login: ${config} ${env.SMTP_PASS ? "(filled from .env)" : "(EMPTY: fill it in)"}. Upload it ABOVE public_html and do not share it.`);
