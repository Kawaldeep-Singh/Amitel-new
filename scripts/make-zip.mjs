/*
 * Runs after "npm run build" (postbuild). Packs the source for the hosting owner into build/amitel-web-hostinger.zip.
 * Everything in .gitignore stays out: .env, node_modules, .next. The server installs and builds by itself.
 * On the server there is no git checkout, so the script stops quietly; it never makes a build fail.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const zip = "build/amitel-web-hostinger.zip";

if (existsSync(".git") && !process.env.CI) {
  const temp = mkdtempSync(path.join(tmpdir(), "amitel-zip-"));
  try {
    /* A temporary index: packs the files as they are now, committed or not, without touching what is staged. */
    const git = (...args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], env: { ...process.env, GIT_INDEX_FILE: path.join(temp, "index") } }).trim();
    git("add", "-A");
    const secrets = git("ls-files").split("\n").filter((file) => /(^|\/)\.env/.test(file) && !file.endsWith(".env.example"));
    if (secrets.length) throw new Error(`${secrets.join(", ")} would end up in the zip. Add it to .gitignore first.`);
    mkdirSync("build", { recursive: true });
    git("archive", "--format=zip", "-o", zip, git("write-tree"));
    console.log(`\nZip for the hosting: ${zip} (${(statSync(zip).size / 1048576).toFixed(1)} MB). It has no .env: send those values separately.`);
  } catch (error) {
    console.warn(`\nThe zip was not made: ${error.message}`);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}
