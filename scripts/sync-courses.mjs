// Pulls each course repo listed in src/data/courses.json into src/content/courses/<slug>/.
// That folder is generated and gitignored. Runs before `dev` and `build` (see package.json).
//
// Local authoring: set COURSES_LOCAL_ROOT to a folder that contains the course repos as
// sibling folders (for example C:\Users\you\Documents\my-work). The script then copies
// chapters/ and assets/ from there instead of cloning, so unpushed edits show up.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outRoot = path.join(root, "src", "content", "courses");
const courses = JSON.parse(readFileSync(path.join(root, "src", "data", "courses.json"), "utf8"));
const localRoot = process.env.COURSES_LOCAL_ROOT;

const SLUG = /^[a-z0-9][a-z0-9-]*$/;
const GITHUB_HTTPS = /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+?(\.git)?$/;

function git(args, cwd) {
  return execFileSync("git", args, { cwd, stdio: ["ignore", "pipe", "pipe"] }).toString();
}

// Chapters start with "# Title" so they read well on GitHub. The site renders the title as the
// page heading already, so remove that first H1 from the generated copy (never from the repo).
const LEADING_H1 = /^(---\r?\n[\s\S]*?\r?\n---\r?\n)\s*# [^\r\n]*\r?\n+/;
function stripLeadingH1(chaptersDir) {
  for (const name of readdirSync(chaptersDir)) {
    if (!name.endsWith(".md")) continue;
    const file = path.join(chaptersDir, name);
    const text = readFileSync(file, "utf8");
    const next = text.replace(LEADING_H1, "$1\n");
    if (next !== text) writeFileSync(file, next);
  }
}

function insideOutRoot(p) {
  const rel = path.relative(outRoot, p);
  return rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel);
}

for (const c of courses) {
  if (!SLUG.test(c.slug)) throw new Error(`Invalid course slug: ${c.slug}`);
  const dest = path.join(outRoot, c.slug);
  if (!insideOutRoot(dest)) throw new Error(`Refusing to write outside ${outRoot}: ${dest}`);

  if (localRoot) {
    const src = path.join(localRoot, c.slug);
    if (!existsSync(path.join(src, "chapters"))) throw new Error(`No chapters/ in ${src}`);
    rmSync(dest, { recursive: true, force: true });
    for (const dir of ["chapters", "assets"]) {
      if (existsSync(path.join(src, dir))) cpSync(path.join(src, dir), path.join(dest, dir), { recursive: true });
    }
    stripLeadingH1(path.join(dest, "chapters"));
    console.log(`[courses] ${c.slug}: copied from ${src}`);
    continue;
  }

  if (!GITHUB_HTTPS.test(c.repo)) throw new Error(`Unsupported repo URL for ${c.slug}: ${c.repo}`);
  const branch = c.branch ?? "main";
  try {
    if (existsSync(path.join(dest, ".git"))) {
      git(["fetch", "--depth", "1", "origin", branch], dest);
      git(["reset", "--hard", "FETCH_HEAD"], dest);
      console.log(`[courses] ${c.slug}: updated`);
    } else {
      rmSync(dest, { recursive: true, force: true });
      mkdirSync(outRoot, { recursive: true });
      git(["clone", "--depth", "1", "--branch", branch, c.repo, dest], root);
      console.log(`[courses] ${c.slug}: cloned`);
    }
    stripLeadingH1(path.join(dest, "chapters"));
  } catch (err) {
    if (existsSync(path.join(dest, "chapters"))) {
      console.warn(`[courses] ${c.slug}: could not refresh, using the existing copy. ${err.message.split("\n")[0]}`);
    } else {
      console.error(`[courses] ${c.slug}: clone failed. ${err.stderr?.toString() ?? err.message}`);
      process.exit(1);
    }
  }
}
