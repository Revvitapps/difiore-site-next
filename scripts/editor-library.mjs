// Lists the site's own photos for the page editor's photo picker.
// Run `npm run editor:library` after adding photos to public/.
import { readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.join(process.cwd(), "public");
const skip = /(logo|favicon|icon|badge|agent-floating|og-|apple-touch)/i;
const photos = [];

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!["admin", "uploads"].includes(entry.name)) walk(full);
    } else if (/\.(jpe?g|png|webp)$/i.test(entry.name) && !skip.test(entry.name)) {
      photos.push("/" + path.relative(root, full).split(path.sep).map(encodeURIComponent).join("/"));
    }
  }
}

walk(root);
photos.sort();
writeFileSync(path.join(process.cwd(), "src/site-editor/library.json"), JSON.stringify(photos, null, 2) + "\n");
console.log(`${photos.length} photos listed in src/site-editor/library.json`);
