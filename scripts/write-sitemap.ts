import { writeFile } from "node:fs/promises";
import path from "node:path";
import { publicPaths } from "../src/content/publicRoutes";
import { canonicalUrl } from "../src/content/siteIdentity";

const urls = publicPaths
    .map((route) => `  <url><loc>${canonicalUrl(route)}</loc></url>`)
    .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const target = path.resolve("public/sitemap.xml");
await writeFile(target, xml);
console.log(`Wrote ${publicPaths.length} URLs to ${target}`);
