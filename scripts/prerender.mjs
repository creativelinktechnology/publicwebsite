// Runs after the client and server builds: writes one static HTML file per page,
// plus 404.html, sitemap.xml and robots.txt, so crawlers get real content.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { render, routes, getSeo, headTags, SITE, posts } from '../dist-ssr/entry-server.js';

const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const toHtml = ([tag, attrs, text]) => {
    const a = Object.entries(attrs).map(([k, v]) => `${k}="${escape(v)}"`).join(' ');
    const open = `<${tag} ${a} data-seo>`;
    return tag === 'script' ? `${open}${text}</script>` : open;
};

const template = await readFile('dist/index.html', 'utf8');

const writePage = async (url, file) => {
    const seo = getSeo(url);
    const html = template
        .replace(/<title>.*?<\/title>/, () => `<title>${escape(seo.title)}</title>\n  ${headTags(seo).map(toHtml).join('\n  ')}`)
        .replace('<div id="root"></div>', () => `<div id="root">${render(url)}</div>`);
    const out = join('dist', file);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, html);
};

for (const url of routes) {
    await writePage(url, url === '/' ? 'index.html' : `${url.slice(1)}.html`);
}
await writePage('/404', '404.html');
await writePage('/admin', 'admin.html');

const lastmod = (url) => {
    const post = posts.find((p) => `/blog/${p.slug}` === url);
    return post ? `<lastmod>${post.date}</lastmod>` : '';
};

await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((url) => `  <url><loc>${SITE.url}${url}</loc>${lastmod(url)}</url>`).join('\n')}
</urlset>
`,
);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

await rm('dist-ssr', { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages, 404.html, sitemap.xml and robots.txt`);
