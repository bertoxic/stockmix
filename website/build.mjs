import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { faqs, guides, pharmacy, play, shopTypes, workflows } from './content.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const dist = join(root, 'dist');
const siteCss = await readFile(join(root, 'assets', 'site.css'));
const cssFilename = `site-${createHash('sha256').update(siteCss).digest('hex').slice(0, 12)}.css`;
const host = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '');
if (process.env.VERCEL_ENV === 'production' && !host) {
  throw new Error('Set SITE_URL to the public origin or enable Vercel system environment variables.');
}
const origin = new URL(host || 'http://localhost:4173').origin;
if (host && !origin.startsWith('https://')) throw new Error('SITE_URL must use HTTPS.');
const indexable = Boolean(host) && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');
const icons = {
  offline: '<path d="m3 3 18 18M8.5 8.5a12 12 0 0 0-5 2.7m7.7-4.3a16 16 0 0 1 10 3.7M7 14a8 8 0 0 1 5-1.7m4.7 1.5.3.2m-7.5 3.3a4 4 0 0 1 5 0"/><circle cx="12" cy="20" r="1"/>',
  scan: '<path d="M3 8V4h4m10 0h4v4M3 16v4h4m10 0h4v-4M7 8v8m3-8v8m4-8v8m3-8v8"/>',
  box: '<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5m-9 5L3 7m9 5v10m-4.5-17.5 9 5"/>',
  receipt: '<path d="M5 3l2.3 1.6L9.6 3 12 4.6 14.4 3l2.3 1.6L19 3v18l-2.3-1.6-2.3 1.6-2.4-1.6L9.6 21l-2.3-1.6L5 21ZM8.5 9h7m-7 4h7m-7 3h4"/>',
  chart: '<path d="M3 3v18h18M7 16v-4m5 4V7m5 9v-6"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',
  book: '<path d="M12 6c-2.7-2-5.5-2.4-9-1.5v14c3.5-.9 6.3-.5 9 1.5 2.7-2 5.5-2.4 9-1.5v-14C17.5 3.6 14.7 4 12 6Zm0 0v14"/>',
  play: '<path d="M5 3.5v17l15-8.5Z" fill="currentColor" stroke-linejoin="round"/><path d="m5.7 4.8 8.8 9.7m-8.8 4.8 9.7-11" stroke="var(--plum)" stroke-width="1.3"/>'
};
function icon(name) {
  return '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';
}
const brand = '<a class="brand" href="/" aria-label="Stockmix home"><img src="/assets/stockmix.svg" width="38" height="38" alt="">Stockmix</a>';
const button = '<a class="button" href="' + play + '">' + icon('play') + 'Get on Google Play</a>';
function header(path) {
  const current = path === pharmacy.path ? ' aria-current="page"' : '';
  return `<header><div class="wrap head">${brand}<nav aria-label="Main navigation"><a href="/#features">Features</a><a href="/#guides">Guides</a><a href="${pharmacy.path}"${current}>Pharmacies</a><a href="/#faq">FAQ</a></nav><a class="get" href="${play}">Get the app</a></div></header>`;
}
const footer = '<footer><div class="wrap foot">' + brand + '<span>Offline inventory &amp; POS for Android</span><a href="https://bertoxic.github.io/stockmix/">App privacy policy</a><a href="mailto:stockmix.help@gmail.com">Contact support</a></div></footer>';
const pathFor = g => '/guides/' + g.slug + '/';
const safe = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
function photo(name, alt, size, priority = false) {
  const card = name.endsWith('-card');
  const widths = card ? [448,720] : [480,840,1122];
  const set = widths.map(w => '/assets/' + name + '-' + w + '.webp ' + w + 'w').join(', ');
  return '<img width="' + widths[0] + '" height="' + (card ? 291 : 400) + '" src="/assets/' + name + '-' + widths[0] + '.webp" srcset="' + set + '" sizes="' + size + '" alt="' + safe(alt) + '"' + (priority ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">';
}
function documentPage(path, title, description, schema, body, {
  script = '',
  shareImage = 'social.jpg',
  shareWidth = path === '/' ? 1200 : 1122,
  shareHeight = path === '/' ? 630 : 935
} = {}) {
  const url = origin + path;
  const isHome = path === '/';
  const googleVerification = isHome && indexable && origin === 'https://stockmix-website.vercel.app'
    ? '<meta name="google-site-verification" content="z3RAMGRO_xPb12SepcWz2p8UFkY-ovyq_uJ1QXMzD4s">'
    : '';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safe(title)}</title><meta name="description" content="${safe(description)}"><meta name="theme-color" content="#f7f5ef">
<meta name="robots" content="${indexable ? 'index,follow,max-image-preview:large' : 'noindex,follow'}"><link rel="canonical" href="${url}">
${googleVerification}
<meta property="og:type" content="${path.startsWith('/guides/') ? 'article' : 'website'}"><meta property="og:site_name" content="Stockmix"><meta property="og:url" content="${url}">
<meta property="og:title" content="${safe(title)}"><meta property="og:description" content="${safe(description)}">
<meta property="og:image" content="${origin}/assets/${shareImage}"><meta property="og:image:width" content="${shareWidth}"><meta property="og:image:height" content="${shareHeight}"><meta property="og:image:alt" content="${safe(title)}">
<meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/stockmix.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/${cssFilename}">
<script type="application/ld+json">${JSON.stringify(schema)}</script>${script}</head><body><a class="skip" href="#main">Skip to content</a>${header(path)}${body}${footer}</body></html>`;
}
const questions = items => items.map(([q,a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');
function demoVideo({ id, title, description, asset, label }) {
  return `<section class="wrap demo-video" id="${id}" aria-labelledby="${id}-heading">
    <div>
      <h2 id="${id}-heading">${safe(title)}</h2>
      <p>${safe(description)}</p>
    </div>
    <video controls playsinline preload="none" width="960" height="540" poster="/assets/${asset}-poster.webp" aria-label="${safe(label)}">
      <source src="/assets/${asset}.mp4" type="video/mp4">
      <a href="/assets/${asset}.mp4">Open the demo video</a>
    </video>
  </section>`;
}
function cards(items) {
  return items.map(g => `<a class="card" href="${pathFor(g)}"><div class="card-image">${photo(g.photo,g.label + ' in the Stockmix app.', '(min-width: 880px) 360px, (min-width: 600px) 46vw, 94vw')}</div><div class="card-copy"><span class="category">${icon(g.icon)}${g.label}</span><h3>${g.title}</h3><p>${g.intro}</p><span class="read">Read guide</span></div></a>`).join('');
}
const smallLabel = (symbol, label) => '<span class="ribbon-item">' + icon(symbol) + label + '</span>';
const tourSize = '(min-width: 1200px) 584px, (min-width: 800px) 49vw, 94vw';
const featuredGuides = guides.filter(guide => guide.photo);
const tour = featuredGuides.map((g,i) => {
  const img = photo(g.tour,g.alt,tourSize,i===0);
  return i === 0 ? '<div class="slide" data-slide>' + img + '</div>' : '<template data-slide>' + img + '</template>';
}).join('');
const controls = featuredGuides.map((g,i) => `<button type="button" data-index="${i}" aria-label="Show photo: ${g.caption}" aria-pressed="${i===0}" data-caption="${g.caption}"><span></span></button>`).join('');
const workflowRows = workflows.map(item => {
  const guide = guides.find(entry => entry.slug === item.guide);
  return `<article class="workflow-row"><figure>${photo(guide.tour,guide.alt,tourSize)}</figure><div class="workflow-copy">
    <p class="kicker">${icon(guide.icon)} ${item.kicker}</p><h3>${item.title}</h3><p>${item.body}</p>
    <p class="workflow-example">${item.example}</p><a class="text-link" href="${pathFor(guide)}">${item.link}</a>
  </div></article>`;
}).join('');
const home = `<main id="main"><section class="hero wrap"><div class="pitch"><p class="kicker"><span class="barcode" aria-hidden="true"></span> Offline inventory &amp; POS</p>
<h1>Your shop,<br><em>in your pocket.</em></h1><p class="lede">Scan products, ring up sales, and know what’s on your shelves. Stockmix keeps your shop running from your Android phone, even offline.</p>
<div class="actions">${button}<a class="text-link" href="#stockmix-demo">Watch the demo</a></div></div>
<figure class="tour" aria-label="Stockmix product photos">${tour}<span class="focus tl" aria-hidden="true"></span><span class="focus tr" aria-hidden="true"></span><figcaption><span class="caption-icon">${icon('scan')}</span><span aria-live="polite" id="tour-caption">${guides[0].caption}</span><div class="dots" aria-label="Choose a product photo" role="group" hidden>${controls}</div></figcaption></figure></section>
<div class="ribbon"><div class="wrap ribbon-inner">${smallLabel('offline','Works offline')}${smallLabel('scan','Barcode scanning')}${smallLabel('receipt','Digital receipts')}${smallLabel('chart','Sales reports')}</div></div>
${demoVideo({
  id: 'stockmix-demo', title: 'See a day at the counter.',
  description: 'Watch Stockmix scan a product, record a sale, update stock, and show what needs reordering. 36 seconds.',
  asset: 'stockmix-promo', label: 'Stockmix inventory and checkout demo'
})}
<section id="features" class="section wrap"><div class="section-title"><p class="kicker"><i></i> Inside Stockmix</p><h2>From opening stock<br>to <em>closing time.</em></h2><p>Follow a product from the shelf to a receipt, then see where the day’s money went.</p></div><div class="workflow-list">${workflowRows}</div></section>
<section class="shop-types"><div class="wrap"><h2>For shops that sell <em>in person.</em></h2><div class="shop-grid">${shopTypes.map(([name,copy,href])=>`<article><h3>${href ? `<a href="${href}">${name}</a>` : name}</h3><p>${copy}</p></article>`).join('')}</div></div></section>
<section id="guides" class="section wrap"><div class="section-title"><h2>Stockmix guides</h2><p>Set up inventory, run checkout, and review your daily sales with step-by-step instructions.</p></div><div class="cards">${cards(featuredGuides)}</div></section>
<section id="faq" class="faq"><div class="wrap faq-grid"><div><p class="kicker"><i></i> Common questions</p><h2>Shopkeeper<br><em>FAQ.</em></h2></div><div class="questions">${questions(faqs)}</div></div></section>
<section class="cta wrap"><div class="cta-panel"><div><p class="kicker">${icon('phone')} Stockmix for Android</p><h2>Ready for your next sale?</h2></div>${button}</div></section></main>`;
const app = { '@context':'https://schema.org','@type':'MobileApplication',name:'Stockmix',url:origin+'/',applicationCategory:'BusinessApplication',operatingSystem:'Android',downloadUrl:play,description:'Offline inventory tracking, barcode scanning, cash sales, and receipts for small shops.' };
await mkdir(dist,{recursive:true});
await cp(join(root,'assets'),join(dist,'assets'),{recursive:true});
await writeFile(join(dist, 'assets', cssFilename), siteCss);
await writeFile(join(dist,'app-ads.txt'),await readFile(join(root,'app-ads.txt')));
await cp(join(root,'google008dde2ee4b7eb81.html'),join(dist,'google008dde2ee4b7eb81.html'));
await writeFile(join(dist,'index.html'),documentPage('/','Stockmix | Offline Inventory & POS App for Small Shops','Track stock, scan barcodes, record sales and issue receipts from your Android phone. Stockmix is an offline inventory and point-of-sale app for small shops.',app,home,{script:'<script src="/assets/tour.js" defer></script>'}));
for (const g of guides) {
  const path = pathFor(g);
  const body = `<main id="main" class="wrap guide"><nav class="crumb" aria-label="Breadcrumb"><a href="/">Stockmix</a><span>/</span><a href="/#guides">Guides</a><span>/</span>${g.label}</nav>
  <article><div class="guide-hero"><div><p class="kicker">${icon(g.icon)} ${g.label} guide</p><h1>${g.title}</h1><p class="lede">${g.intro}</p></div><figure>${photo(g.tour,g.alt,tourSize,true)}</figure></div>
  <div class="guide-body"><aside><h2>In this guide</h2><ul>${g.sections.map(([t],i)=>'<li><a href="#step-'+(i+1)+'">'+t+'</a></li>').join('')}</ul></aside><div>${g.sections.map(([t,p],i)=>'<section id="step-'+(i+1)+'"><h2>'+t+'</h2><p>'+p+'</p></section>').join('')}${button}</div></div></article>
  <section class="related"><h2>More Stockmix guides</h2>${guides.filter(x=>x!==g).map(x=>'<a class="text-link" href="'+pathFor(x)+'">'+x.seo+'</a>').join('')}</section></main>`;
  const shareImage = g.tour + '-1122.webp';
  const schema = {'@context':'https://schema.org','@type':'TechArticle',headline:g.seo,description:g.description,url:origin+path,image:origin+'/assets/'+shareImage,author:{'@type':'Organization',name:'Stockmix',url:origin+'/'}};
  const folder = join(dist,'guides',g.slug);
  await mkdir(folder,{recursive:true});
  await writeFile(join(folder,'index.html'),documentPage(path,g.seo+' | Stockmix',g.description,schema,body,{shareImage}));
}
function pharmacyPhoto(name, height, alt, eager = false) {
  const widths = eager ? [480, 768, 960] : [360, 640];
  const file = width => `/assets/pharmacy-${name}-${width}.webp`;
  const srcset = widths.map(width => `${file(width)} ${width}w`).join(', ');
  const sizes = eager ? '(min-width: 1200px) 540px, (min-width: 800px) 46vw, 92vw' : '(min-width: 800px) 340px, 80vw';
  return `<img src="${file(widths[0])}" srcset="${srcset}" sizes="${sizes}" width="${widths[0]}" height="${height}" alt="${safe(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}
const pharmacyBody = `<main id="main" class="pharmacy-page">
  <section class="wrap hero pharmacy-hero">
    <div class="pitch"><p class="kicker"><span class="barcode" aria-hidden="true"></span> Stockmix for pharmacies</p>
      <h1>Pharmacy stock<br>and <em>checkout.</em></h1>
      <p class="lede">Scan a package, record the sale, and see what’s left on the shelf. Stockmix gives independent pharmacies an offline inventory and cash checkout app for Android.</p>
      <div class="actions">${button}<a class="text-link" href="#pharmacy-demo">Watch the demo</a></div>
    </div>
    <figure class="pharmacy-scan">${pharmacyPhoto('scan', 525, 'Hands using Stockmix on an Android phone to scan the barcode on a medicine carton.', true)}</figure>
  </section>
  <nav class="ribbon" aria-label="Pharmacy workflows"><div class="wrap ribbon-inner pharmacy-nav">
    ${pharmacy.workflows.map(item => `<a class="ribbon-item" href="#${item.id}">${icon(item.icon)}${item.label}</a>`).join('')}
  </div></nav>
  <div class="wrap section pharmacy-workflows">
    ${pharmacy.workflows.map(item => `<section class="workflow-row pharmacy-row" id="${item.id}">
      <figure class="pharmacy-photo">${pharmacyPhoto(item.image,item.height,item.alt)}</figure>
      <div class="workflow-copy">
        <p class="kicker">${icon(item.icon)}${item.label}</p>
        <h2>${item.title}</h2><p>${item.body}</p>
        <a class="text-link" href="/guides/${item.guide}/">${item.link}</a>
      </div>
    </section>`).join('')}
  </div>
  ${demoVideo({
    id: 'pharmacy-demo', title: 'See Stockmix at the pharmacy counter.',
    description: 'A 23-second look at scanning a product, sharing a receipt, and checking what needs reordering.',
    asset: 'pharmacy-promo', label: 'Stockmix pharmacy demo'
  })}
  <section class="faq"><div class="wrap faq-grid"><h2>Pharmacy <em>FAQ.</em></h2><div class="questions">${questions(pharmacy.faqs)}</div></div></section>
  <section class="cta wrap"><div class="cta-panel"><div><p class="kicker">${icon('phone')} Stockmix for Android</p><h2>Try it at one counter.</h2></div>${button}</div></section>
</main>`;
const pharmacySchema = {
  '@context': 'https://schema.org', '@type': 'WebPage', name: pharmacy.title,
  description: pharmacy.description, url: origin + pharmacy.path,
  about: { '@type': 'MobileApplication', name: 'Stockmix', operatingSystem: 'Android', url: origin + '/', downloadUrl: play }
};
const pharmacyFolder = join(dist, 'pharmacy');
await mkdir(pharmacyFolder, { recursive: true });
await writeFile(join(pharmacyFolder, 'index.html'), documentPage(
  pharmacy.path, pharmacy.title, pharmacy.description, pharmacySchema, pharmacyBody,
  { shareImage: 'pharmacy-social.jpg', shareWidth: 1280, shareHeight: 720 }
));

const urls = ['/',pharmacy.path,...guides.map(pathFor)];
await writeFile(join(dist,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(p=>'<url><loc>'+origin+p+'</loc></url>').join('')+'</urlset>\n');
await writeFile(join(dist,'robots.txt'),'User-agent: *\n'+(indexable?'Allow: /\nSitemap: '+origin+'/sitemap.xml':'Disallow: /')+'\n');
console.log('Built '+urls.length+' static pages for '+origin+' ('+(indexable?'indexable':'noindex')+').');
