import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const directory = path.dirname(fileURLToPath(import.meta.url));
const siteUrl = 'https://www.absig-consulting.fr';
const distDirectory = path.join(directory, 'dist');

function getHtmlFiles(currentDirectory) {
  return fs.readdirSync(currentDirectory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(currentDirectory, entry.name);
    if (entry.isDirectory()) return getHtmlFiles(entryPath);
    return entry.isFile() && entry.name.endsWith('.html') ? [entryPath] : [];
  });
}

if (!fs.existsSync(distDirectory)) {
  throw new Error(`Build directory not found: ${distDirectory}`);
}

const urls = getHtmlFiles(distDirectory).map((file) => {
  const relativePath = path.relative(distDirectory, file).split(path.sep).join('/');
  const urlPath = relativePath === 'index.html'
    ? ''
    : relativePath.replace(/index\.html$/, '');
  return new URL(urlPath, `${siteUrl}/`).href;
});

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${url}</loc>
  </url>`).join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDirectory, 'sitemap.xml'), sitemap);
console.log(`Generated sitemap.xml with ${urls.length} URLs.`);
