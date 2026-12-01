import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const PULLED = "content/bundle-public"; // Open Thoughts pull (gitignored)
const CURATED = "content/curated"; // Jason's tracked, hiring-manager-ordered lineup

const hasProjects = (dir: string) => {
  try { return JSON.parse(readFileSync(join(dir, "bundle.json"), "utf8")).records.projects.length > 0; }
  catch { return false; }
};

/** Where the bundle lives; tests point BUNDLE_DIR at a fixture. A pulled bundle with projects wins over the curated one. */
export const BUNDLE_DIR = process.env.BUNDLE_DIR ?? (hasProjects(PULLED) ? PULLED : CURATED);

if (!existsSync(join(BUNDLE_DIR, "bundle.json"))) {
  throw new Error(`Bundle folder not found: ${BUNDLE_DIR} (run \`pnpm pull\` or set BUNDLE_DIR)`);
}
