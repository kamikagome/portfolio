import { marked } from "marked";
import { mkdir, cp } from "fs/promises";
import { join } from "path";

const ROOT = import.meta.dir;
const DIST = join(ROOT, "dist");

// Read source files
const markdown = await Bun.file(join(ROOT, "content", "index.md")).text();
const template = await Bun.file(join(ROOT, "templates", "layout.html")).text();

// Parse markdown to HTML
const content = await marked(markdown);

// Extract title from first h1, fallback to default
const titleMatch = markdown.match(/^#\s+(.+)$/m);
const title = titleMatch ? titleMatch[1] : "FryVibes";

// Build final HTML
const html = template
  .replace("{{title}}", title)
  .replace("{{content}}", content);

// Write output
await mkdir(DIST, { recursive: true });
await Bun.write(join(DIST, "index.html"), html);
await cp(join(ROOT, "public", "style.css"), join(DIST, "style.css"));

console.log("Built → dist/index.html");
