import { defineCollection, z } from "astro:content";
import { file, glob } from "astro/loaders";
import { DOC_TITLE } from "./lib/bundle";
import { relative, resolve } from "node:path";
import { BUNDLE_DIR } from "./lib/bundle-dir";
import { validateBundle } from "../scripts/lib/validate-bundle.mjs";

// One check for the whole bundle (vendored schema + cross-file rules); a pending bundle only builds with PREVIEW=1.
validateBundle(BUNDLE_DIR, { allowPending: process.env.PREVIEW === "1" });
// Loaders get a cwd-relative POSIX path: Astro's file loader mishandles absolute Windows paths.
const BASE = relative(process.cwd(), resolve(BUNDLE_DIR)).replaceAll("\\", "/") || ".";

// content/bundle/ is the Open Thoughts public bundle (bundle-format ticket), pulled by scripts/pull-bundle.mjs.
const projects = defineCollection({
  loader: glob({ pattern: "*.json", base: `${BASE}/projects` }),
  schema: z.strictObject({
    slug: z.string(),
    name: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    description: z.string(),
    portfolio: z.object({
      schema_version: z.literal("1.0.0"),
      sections: z.record(z.string(), z.object({
        fields: z.record(z.string(), z.string()),
        status: z.enum(["needs_input", "draft", "reviewed"]),
        source_refs: z.array(z.string()),
        missing_fields: z.array(z.string()),
      })),
    }).optional(),
    media: z.array(
      z.strictObject({
        key: z.string(),
        kind: z.enum(["image", "video"]),
        checksum: z.string(),
        poster_key: z.string().nullable().optional(),
        caption: z.string().optional(),
        role: z.literal("demo").optional(),
        captions_key: z.string().nullable().optional(),
        aspect: z.string().optional(),
      }),
    ),
    part_of: z.string().nullable(),
    approved_at: z.string().nullable(),
    source_hash: z.string(),
  }),
});

const relations = defineCollection({
  loader: file(`${BASE}/relations.json`, {
    parser: (text) => JSON.parse(text).map((e: { from: string; to: string }, i: number) => ({ id: `${e.from}-${e.to}-${i}`, ...e })),
  }),
  // ponytail: not strict, the parser above adds `id` to each edge; validateBundle already refuses extra fields
  schema: z.object({
    from: z.string(),
    to: z.string(),
    type: z.enum(["uses", "part-of", "built-with", "related-to"]),
    evidence: z.string().optional(),
  }),
});

// docs/<parent>-<kind>.md; validateBundle already checked the frontmatter (parent, kind, slug == stem).
const docs = defineCollection({
  loader: glob({ pattern: "*.md", base: `${BASE}/docs` }),
  // ponytail: loose, YAML may turn an unquoted approved_at into a Date; the strict check is validateBundle's
  schema: z.object({ parent: z.string(), kind: z.enum(Object.keys(DOC_TITLE) as [keyof typeof DOC_TITLE]) }).passthrough(),
});

// In-repo, hand-written build notes: <slug>.md. The build page refuses a slug that is not a project.
const BUILDS_DIR = process.env.BUILDS_DIR ?? "src/content/builds";
const builds = defineCollection({
  loader: glob({ pattern: "*.md", base: BUILDS_DIR }),
  // Any frontmatter, unchecked: a build note's only contract is its filename (the project slug).
  schema: z.object({}).passthrough(),
});

export const collections = { projects, relations, docs, builds };
