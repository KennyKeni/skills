// Repository rules that need no judgement. Reads files that Git tracks or
// would track. Copy to scripts/, edit the settings and add project rules at
// the end. In a project without Node, port it to the project's test runner.
import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, readFileSync } from "node:fs";
import { dirname, join, normalize } from "node:path";

// Settings -------------------------------------------------------------------
const USER_DOCS = false; // true allows docs/user/*.md
const LARGE = false; // true uses docs/README.md, docs/internals/ and docs/operations/
const LIMITS = { "AGENTS.md": 4_000, "README.md": 4_000 }; // bytes
const PAGE_LIMIT = 12_000;
const FILE_LIMIT = 1_000_000;
const PRIVATE = [/(^|\/)\.local\//, /\.(sqlite3?|db)$/, /(^|\/)\.env(\.(?!.*example$).*)?$/];
const CODE_ROOTS = ["src/", "scripts/", "tests/"]; // checked when docs name them
// -----------------------------------------------------------------------------

const files = [
  ...new Set(
    execFileSync("git", ["ls-files", "-z", "-co", "--exclude-standard"], { encoding: "utf8" })
      .split("\0")
      .filter((p) => p && lstatSync(p, { throwIfNoEntry: false })),
  ),
].sort();
const read = (p) => readFileSync(p, "utf8");
const errors = [];
const fail = (p, why) => errors.push(`${p}: ${why}`);

const prose = (text) => text.replace(/^```[\s\S]*?^```/gm, "");
const links = (text) => [...prose(text).matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
const anchors = (text) =>
  prose(text)
    .split("\n")
    .filter((l) => /^#+ /.test(l))
    .map((l) =>
      l.replace(/^#+ /, "").trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, "").replaceAll(" ", "-"),
    );

for (const p of ["README.md", "AGENTS.md"])
  if (!existsSync(p)) fail(p, "missing");
  else if (!files.includes(p)) fail(p, `ignored by Git. Add !/${p} to .gitignore`);
if (errors.length === 0) {
  // Claude Code reads AGENTS.md itself, but not when a CLAUDE.md exists.
  if (existsSync("CLAUDE.md") && read("CLAUDE.md").trim() !== "@AGENTS.md")
    fail("CLAUDE.md", "hides AGENTS.md from Claude Code. Move its content there and delete it");
  if (/agents\.md|claude\.md/i.test(read("README.md")))
    fail("README.md", "is for people. Put agent instructions in AGENTS.md");

  // The index must link every page: AGENTS.md, or docs/README.md in a large layout.
  const index = LARGE ? "docs/README.md" : "AGENTS.md";
  if (!existsSync(index)) fail(index, "missing");
  const listed = new Set(
    (existsSync(index) ? links(read(index)) : []).map((l) => normalize(join(dirname(index), l.split("#")[0]))),
  );
  const pages = files.filter((p) => p.toLowerCase().endsWith(".md"));
  for (const p of pages) {
    const top = ["README.md", "AGENTS.md", "CLAUDE.md"].includes(p);
    const page = (LARGE ? /^docs\/(internals|operations)\/\d\d_[^/]+\.md$/ : /^docs\/[^/]+\.md$/).test(p);
    const user = USER_DOCS && /^docs\/user\/[^/]+\.md$/.test(p);
    if (!top && !page && !user && p !== index)
      fail(p, LARGE
        ? "use docs/internals/NN_name.md or docs/operations/NN_name.md, and .local/ for notes"
        : "put lasting decisions in docs/<topic>.md and notes in .local/");
    if (page && !listed.has(p)) fail(p, `link it from ${index}`);

    const size = lstatSync(p).size;
    const limit = LIMITS[p] ?? PAGE_LIMIT;
    if (size > limit) fail(p, `${size} bytes, limit ${limit}. Cut what the code already says`);

    const text = read(p);
    for (const link of links(text)) {
      if (/^[a-z]+:/i.test(link)) continue;
      const [file, anchor] = link.split("#");
      const target = file ? normalize(join(dirname(p), file)) : p;
      if (!existsSync(target)) fail(p, `broken link ${link}`);
      else if (anchor && !anchors(read(target)).includes(anchor)) fail(p, `no heading for ${link}`);
    }
    for (const [, span] of prose(text).matchAll(/`([^`\n]+)`/g))
      if (CODE_ROOTS.some((r) => span.startsWith(r)) && !/[*\s<{]/.test(span) && !existsSync(span))
        fail(p, `no file ${span}`);
  }
}

for (const p of files) {
  if (PRIVATE.some((r) => r.test(p))) fail(p, "private or generated, keep it out of Git");
  const { size } = lstatSync(p);
  if (size > FILE_LIMIT) fail(p, `${size} bytes, limit ${FILE_LIMIT}`);
}

// Project rules ---------------------------------------------------------------

if (errors.length) {
  console.error(errors.map((e) => `  ${e}`).join("\n"));
  process.exit(1);
}
