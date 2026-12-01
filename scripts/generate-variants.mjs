import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { URL } from 'node:url';

// All versions keep the approved page's content. Only the markup wrappers and CSS vary.
const source = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const directory = new URL('../public/versions/', import.meta.url);
mkdirSync(directory, { recursive: true });

const versions = [
  {
    slug: 'classic',
    name: 'Classic',
    description: 'Closest to the plain page: traditional serif text, blue links and ordinary lists.',
    css: `
    body { max-width: 750px; margin: 32px auto; padding: 0 20px; line-height: 1.5; }
    li { margin-bottom: 12px; }
    `,
  },
  {
    slug: 'blue',
    name: 'Blue',
    description: 'A little more polished: clean sans-serif text, blue headings and light dividing lines.',
    css: `
    body { max-width: 760px; margin: 32px auto; padding: 0 22px; font: 15px/1.7 Arial, sans-serif; color: #293441; background: white; }
    h1 { font-size: 32px; letter-spacing: -1px; color: #244c75; margin-bottom: 8px; }
    h2 { font-size: 19px; color: #244c75; border-bottom: 1px solid #dbe3ed; padding-bottom: 5px; margin-top: 30px; }
    a { color: #225e9c; text-underline-offset: 3px; }
    a:hover { color: #123b66; }
    .profile { border-top: 3px solid #527da5; padding-top: 4px; }
    .profile > p:first-of-type { color: #586777; }
    li { margin-bottom: 15px; }
    hr { border: 0; border-top: 1px solid #dbe3ed; margin-top: 28px; }
    small { color: #586777; }
    `,
  },
  {
    slug: 'paper',
    name: 'Paper',
    description: 'A quieter academic look: warm paper, Georgia type and muted rust-colored links.',
    css: `
    html { background: #f7f3eb; }
    body { max-width: 750px; margin: 32px auto; padding: 0 22px; color: #352e29; font: 16px/1.65 Georgia, serif; }
    h1 { font-size: 37px; font-weight: normal; letter-spacing: -1px; margin-bottom: 8px; }
    h2 { font-size: 23px; font-weight: normal; font-style: italic; margin-top: 30px; }
    a { color: #8a402d; text-decoration-thickness: 1px; text-underline-offset: 3px; }
    a:hover { color: #5c271b; }
    .profile { border-bottom: 1px solid #d8ccbd; padding-bottom: 8px; }
    .profile > p:first-of-type { color: #6d6055; }
    li { margin-bottom: 18px; }
    hr { border: 0; border-top: 1px solid #d8ccbd; margin-top: 28px; }
    small { color: #6d6055; }
    `,
  },
  {
    slug: 'sidebar',
    name: 'Sidebar',
    description: 'A simple two-column page: a short introduction on the left, research and papers on the right.',
    css: `
    body { max-width: 1020px; margin: 32px auto; padding: 0 24px; color: #303735; font: 14px/1.7 Arial, sans-serif; background: white; }
    main { display: grid; grid-template-columns: 225px minmax(0, 1fr); gap: 54px; align-items: start; margin-top: 34px; }
    .profile { position: sticky; top: 24px; border-top: 3px solid #527063; padding-top: 8px; }
    h1 { font: bold 30px/1.2 Georgia, serif; margin: 12px 0 20px; }
    .profile p { color: #5d6862; }
    .profile p:last-child { font-size: 13px; }
    a { color: #365f4e; text-underline-offset: 3px; }
    a:hover { color: #1f3b2e; }
    h2 { font: bold 21px/1.4 Georgia, serif; margin: 28px 0 12px; }
    .content section:first-child h2 { margin-top: 0; }
    #publications ul { list-style: none; padding-left: 0; }
    #publications li { border-bottom: 1px solid #e0e5e1; padding-bottom: 16px; margin-bottom: 16px; }
    #publications li:last-child { border-bottom: 0; padding-bottom: 0; }
    li { margin-bottom: 12px; }
    hr { border: 0; border-top: 1px solid #e0e5e1; margin-top: 30px; }
    small { color: #5d6862; }
    @media (max-width: 700px) {
      body { padding: 0 20px; }
      main { display: block; margin-top: 24px; }
      .profile { position: static; margin-bottom: 30px; padding-bottom: 10px; border-bottom: 1px solid #e0e5e1; }
    }
    `,
  },
];

const reviewStyle = `
    .version-nav { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 15px; padding-bottom: 16px; margin-bottom: 24px; border-bottom: 1px solid #ddd; font: 12px/1.8 Arial, sans-serif; }
    .version-nav a { color: #555; text-decoration: underline; text-underline-offset: 3px; }
    .version-nav a[aria-current="page"] { color: #222; font-weight: bold; text-decoration: none; }
    a:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
    @media print { .version-nav { display: none; } .profile { position: static; } }
`;

for (const version of versions) {
  const navigation = `<nav class="version-nav" aria-label="Design versions">\n    <a href="./">All versions</a>\n${versions.map(item => `    <a href="${item.slug}.html"${item.slug === version.slug ? ' aria-current="page"' : ''}>${item.name}</a>`).join('\n')}\n  </nav>`;
  const html = source
    .replace('<title>Fırat Yalçın</title>', `<title>Fırat Yalçın — ${version.name}</title>`)
    .replace(/<style>[\s\S]*?<\/style>/, `<style>${version.css}${reviewStyle}  </style>`)
    .replace('<body>', `<body>\n  ${navigation}`)
    .replace('  <main>', '  <main>\n    <header class="profile">')
    .replace('    <section id="research">', '    </header>\n    <div class="content">\n    <section id="research">')
    .replace('  </main>', '    </div>\n  </main>')
    .replace('datetime="2026-11-16">16 November 2026', 'datetime="2026-11-18">18 November 2026');
  writeFileSync(new URL(`${version.slug}.html`, directory), html);
}

writeFileSync(new URL('index.html', directory), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Four versions — Fırat Yalçın</title>
  <style>
    body { max-width: 780px; margin: 48px auto; padding: 0 20px; color: #292929; background: white; font: 16px/1.6 Georgia, serif; }
    h1 { font-size: 30px; }
    h2 { font-size: 21px; margin: 0 0 8px; }
    a { color: #234f78; text-underline-offset: 3px; }
    a:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
    .versions { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 32px 0; }
    article { border: 1px solid #ddd; padding: 22px; }
    article p { margin: 0; font-size: 14px; }
    article > a { display: inline-block; margin-top: 18px; font-size: 14px; }
    small { color: #666; }
    @media (max-width: 560px) { body { margin-top: 28px; } .versions { grid-template-columns: 1fr; gap: 14px; } }
  </style>
</head>
<body>
  <h1>Four versions of the same page</h1>
  <p>The same introduction, papers and software, with four different looks.</p>
  <main class="versions">
${versions.map((version, index) => `    <article>
      <h2><a href="${version.slug}.html">${index + 1}. ${version.name}</a></h2>
      <p>${version.description}</p>
      <a href="${version.slug}.html">View ${version.name.toLowerCase()} version →</a>
    </article>`).join('\n')}
  </main>
  <p><a href="../">The original plain page</a></p>
  <p><small>18 November 2026</small></p>
</body>
</html>
`);

console.log('Generated four static versions and public/versions/index.html.');
