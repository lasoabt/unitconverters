// Builds one page per popular conversion ("cm-to-inches/index.html"), the "Popular conversions" links on the home
// page and the sitemap. Run: node scripts/build-pages.mjs   (static files: Cloudflare serves them as they are)
import fs from 'fs';
import path from 'path';
import vm from 'vm';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = 'https://unit-converters.org';
const ctx = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/converters.js'), 'utf8') + ';this.U = UnitConverters;', ctx);
const U = ctx.U;

// Every unit: its name (one / many), its symbol, and its category in js/converters.js
const UNITS = {
  m: ['meter', 'meters', 'm', 'length'], cm: ['centimeter', 'centimeters', 'cm', 'length'], mm: ['millimeter', 'millimeters', 'mm', 'length'],
  km: ['kilometer', 'kilometers', 'km', 'length'], in: ['inch', 'inches', 'in', 'length'], ft: ['foot', 'feet', 'ft', 'length'],
  yd: ['yard', 'yards', 'yd', 'length'], mi: ['mile', 'miles', 'mi', 'length'],
  kg: ['kilogram', 'kilograms', 'kg', 'weight'], g: ['gram', 'grams', 'g', 'weight'], mg: ['milligram', 'milligrams', 'mg', 'weight'],
  lb: ['pound', 'pounds', 'lb', 'weight'], oz: ['ounce', 'ounces', 'oz', 'weight'], st: ['stone', 'stone', 'st', 'weight'], t: ['tonne', 'tonnes', 't', 'weight'],
  l: ['liter', 'liters', 'L', 'volume'], ml: ['milliliter', 'milliliters', 'ml', 'volume'], gal: ['US gallon', 'US gallons', 'gal', 'volume'],
  qt: ['US quart', 'US quarts', 'qt', 'volume'], pt: ['US pint', 'US pints', 'pt', 'volume'], cup: ['US cup', 'US cups', 'cup', 'volume'],
  floz: ['US fluid ounce', 'US fluid ounces', 'fl oz', 'volume'], tbsp: ['tablespoon', 'tablespoons', 'tbsp', 'volume'], tsp: ['teaspoon', 'teaspoons', 'tsp', 'volume'],
  c: ['degree Celsius', 'degrees Celsius', '°C', 'temperature'], f: ['degree Fahrenheit', 'degrees Fahrenheit', '°F', 'temperature'], k: ['kelvin', 'kelvin', 'K', 'temperature'],
  sqm: ['square meter', 'square meters', 'm²', 'area'], sqft: ['square foot', 'square feet', 'ft²', 'area'], sqkm: ['square kilometer', 'square kilometers', 'km²', 'area'],
  sqmi: ['square mile', 'square miles', 'mi²', 'area'], acre: ['acre', 'acres', 'ac', 'area'], hectare: ['hectare', 'hectares', 'ha', 'area'],
  sqin: ['square inch', 'square inches', 'in²', 'area'], sqcm: ['square centimeter', 'square centimeters', 'cm²', 'area'],
  kmh: ['kilometer per hour', 'kilometers per hour', 'km/h', 'speed'], mph: ['mile per hour', 'miles per hour', 'mph', 'speed'],
  ms: ['meter per second', 'meters per second', 'm/s', 'speed'], knot: ['knot', 'knots', 'kn', 'speed'],
  sec: ['second', 'seconds', 's', 'time'], min: ['minute', 'minutes', 'min', 'time'], hr: ['hour', 'hours', 'h', 'time'], day: ['day', 'days', 'd', 'time'], week: ['week', 'weeks', 'wk', 'time'],
};
// The words in each page's address (cm-to-inches), as people search them
const SLUG = { m: 'meters', cm: 'cm', mm: 'mm', km: 'km', in: 'inches', ft: 'feet', yd: 'yards', mi: 'miles', kg: 'kg', g: 'grams', mg: 'mg', lb: 'lbs', oz: 'oz', st: 'stone', t: 'tonnes',
  l: 'liters', ml: 'ml', gal: 'gallons', qt: 'quarts', pt: 'pints', cup: 'cups', floz: 'fl-oz', tbsp: 'tablespoons', tsp: 'teaspoons', c: 'celsius', f: 'fahrenheit', k: 'kelvin',
  sqm: 'square-meters', sqft: 'square-feet', sqkm: 'square-km', sqmi: 'square-miles', acre: 'acres', hectare: 'hectares', sqin: 'square-inches', sqcm: 'square-cm',
  kmh: 'kmh', mph: 'mph', ms: 'meters-per-second', knot: 'knots', sec: 'seconds', min: 'minutes', hr: 'hours', day: 'days', week: 'weeks' };

// The conversions people search for most, both ways round where both are common
const PAIRS = [
  ['cm', 'in'], ['in', 'cm'], ['ft', 'm'], ['m', 'ft'], ['mm', 'in'], ['in', 'mm'], ['km', 'mi'], ['mi', 'km'], ['m', 'yd'], ['yd', 'm'],
  ['ft', 'cm'], ['cm', 'ft'], ['in', 'ft'], ['ft', 'in'], ['m', 'in'], ['in', 'm'],
  ['kg', 'lb'], ['lb', 'kg'], ['g', 'oz'], ['oz', 'g'], ['st', 'kg'], ['kg', 'st'], ['st', 'lb'], ['lb', 'st'], ['g', 'lb'], ['lb', 'g'], ['oz', 'lb'], ['lb', 'oz'], ['mg', 'g'],
  ['l', 'gal'], ['gal', 'l'], ['ml', 'floz'], ['floz', 'ml'], ['cup', 'ml'], ['ml', 'cup'], ['tbsp', 'ml'], ['tsp', 'ml'], ['ml', 'tsp'], ['ml', 'tbsp'],
  ['l', 'cup'], ['cup', 'l'], ['qt', 'l'], ['l', 'qt'], ['pt', 'ml'], ['cup', 'tbsp'], ['tbsp', 'tsp'], ['cup', 'floz'],
  ['c', 'f'], ['f', 'c'], ['c', 'k'], ['k', 'c'], ['f', 'k'], ['k', 'f'],
  ['sqft', 'sqm'], ['sqm', 'sqft'], ['acre', 'hectare'], ['hectare', 'acre'], ['acre', 'sqft'], ['sqft', 'acre'], ['sqmi', 'sqkm'], ['sqkm', 'sqmi'], ['sqin', 'sqcm'], ['acre', 'sqm'],
  ['kmh', 'mph'], ['mph', 'kmh'], ['knot', 'kmh'], ['kmh', 'knot'], ['ms', 'kmh'], ['kmh', 'ms'], ['mph', 'ms'], ['knot', 'mph'],
  ['hr', 'min'], ['min', 'hr'], ['min', 'sec'], ['day', 'hr'], ['week', 'day'], ['hr', 'sec'],
];

const slugOf = (a, b) => `${SLUG[a]}-to-${SLUG[b]}`;
const convert = (v, a, b) => U[UNITS[a][3]].convert(v, a, b);
const nice = (x) => {
  const n = Number(x);
  if (!Number.isFinite(n)) return String(x);
  if (n !== 0 && (Math.abs(n) >= 1e7 || Math.abs(n) < 1e-4)) return n.toExponential(4);
  return String(parseFloat(n.toPrecision(7)));
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
// How each unit is written in titles and links, as people search it ("CM to Inches", "Lbs to Kg", "Celsius to Fahrenheit")
const TITLE = { m: 'Meters', cm: 'CM', mm: 'MM', km: 'KM', in: 'Inches', ft: 'Feet', yd: 'Yards', mi: 'Miles', kg: 'KG', g: 'Grams', mg: 'MG', lb: 'Lbs', oz: 'Ounces', st: 'Stone', t: 'Tonnes',
  l: 'Liters', ml: 'ML', gal: 'Gallons', qt: 'Quarts', pt: 'Pints', cup: 'Cups', floz: 'Fl Oz', tbsp: 'Tablespoons', tsp: 'Teaspoons', c: 'Celsius', f: 'Fahrenheit', k: 'Kelvin',
  sqm: 'Square Meters', sqft: 'Square Feet', sqkm: 'Square KM', sqmi: 'Square Miles', acre: 'Acres', hectare: 'Hectares', sqin: 'Square Inches', sqcm: 'Square CM',
  kmh: 'KM/H', mph: 'MPH', ms: 'Meters per Second', knot: 'Knots', sec: 'Seconds', min: 'Minutes', hr: 'Hours', day: 'Days', week: 'Weeks' };
const short = (a) => TITLE[a];

// The table: everyday values for the category
const VALUES = { temperature: [-40, -20, -10, 0, 10, 20, 25, 30, 37, 40, 50, 100, 150, 180, 200, 220, 250], default: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25, 30, 40, 50, 75, 100, 250, 500, 1000] };

// How to do it by hand
function method(a, b) {
  const cat = UNITS[a][3];
  if (cat === 'temperature') {
    const f = { 'c>f': '°F = °C × 9/5 + 32', 'f>c': '°C = (°F − 32) × 5/9', 'c>k': 'K = °C + 273.15', 'k>c': '°C = K − 273.15', 'f>k': 'K = (°F − 32) × 5/9 + 273.15', 'k>f': '°F = (K − 273.15) × 9/5 + 32' }[`${a}>${b}`];
    return { formula: f, text: `Use the formula <strong>${f}</strong>. For example, ${nice(VALUES.temperature[8])} ${UNITS[a][2]} is ${nice(convert(VALUES.temperature[8], a, b))} ${UNITS[b][2]}.` };
  }
  const factor = Number(convert(1, a, b));
  const back = Number(convert(1, b, a));
  // "Divide by 2.54" when the other way round is a round number (cm → in), else "multiply by"
  const usesDivide = factor < 1 && Math.abs(back * 1000 - Math.round(back * 1000)) < 1e-6;
  const text = usesDivide
    ? `Divide the number of ${UNITS[a][1]} by <strong>${nice(back)}</strong> (or multiply by ${nice(factor)}). For example, 10 ${UNITS[a][2]} ÷ ${nice(back)} = ${nice(convert(10, a, b))} ${UNITS[b][2]}.`
    : `Multiply the number of ${UNITS[a][1]} by <strong>${nice(factor)}</strong>. For example, 10 ${UNITS[a][2]} × ${nice(factor)} = ${nice(convert(10, a, b))} ${UNITS[b][2]}.`;
  return { formula: `${UNITS[b][2]} = ${UNITS[a][2]} × ${nice(factor)}`, text };
}

const head = (title, description, canonical, jsonld) => `<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Google tag (gtag.js) - Blocked until consent -->
    <script type="text/plain" data-consent="analytics" async src="https://www.googletagmanager.com/gtag/js?id=G-6TTL9LM135"></script>
    <script type="text/plain" data-consent="analytics">
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-6TTL9LM135');
    </script>
    <!-- Google AdSense - Blocked until consent -->
    <script type="text/plain" data-consent="advertising" async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5777587918363886" crossorigin="anonymous"></script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="#047857">
    <link rel="canonical" href="${canonical}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:type" content="website">
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <link rel="stylesheet" href="/css/styles.css">
    <style>
      .pair-answer{font-size:1.35rem;margin:.5rem 0 1rem}
      .pair-table{width:100%;border-collapse:collapse;margin:.5rem 0 1.5rem}
      .pair-table th,.pair-table td{padding:.5rem .75rem;border-bottom:1px solid rgba(127,127,127,.25);text-align:left}
      .pair-links{display:flex;flex-wrap:wrap;gap:.5rem;padding:0;list-style:none}
      .pair-links a{display:inline-block;padding:.35rem .7rem;border:1px solid rgba(127,127,127,.35);border-radius:999px;text-decoration:none}
      .crumb{font-size:.9rem;margin-bottom:.75rem}
    </style>
    <script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head>`;

// Links to the sister sites (also put in the home page footer below)
const SISTERS = '<p class="sister-sites">More free tools: <a href="https://whatsmytools.org/">WhatsMyTools</a> · <a href="https://jpg2png.net/">JPG2PNG image converter</a></p>';
const footer = `
    <footer class="footer">
        <div class="container">
            <p>&copy; 2026 UnitConverter. Free online unit conversion tool.</p>
            <div class="footer-links">
                <a href="/">All converters</a>
                <a href="/blog/">Blog</a>
                <a href="/privacy-policy.html">Privacy Policy</a>
                <a href="/terms-of-service.html">Terms of Service</a>
            </div>
            ${SISTERS}
        </div>
    </footer>
    <script src="/js/converters.js"></script>
    <script src="/js/cookies.js"></script>`;

function page(a, b) {
  const [na, , sa, cat] = UNITS[a];
  const [, pb, sb] = UNITS[b];
  const slug = slugOf(a, b);
  const canonical = `${SITE}/${slug}/`;
  const one = nice(convert(1, a, b));
  const title = `${short(a)} to ${short(b)} Converter – ${cap(UNITS[a][1])} to ${cap(pb)} | Unit-Converters.org`;
  const description = cat === 'temperature'
    ? `Convert ${UNITS[a][1]} to ${pb} instantly. Formula, worked examples and a ${sa} to ${sb} chart. Free, fast and accurate.`
    : `Convert ${UNITS[a][1]} to ${pb} instantly. 1 ${na} = ${one} ${pb}. Formula, examples and a ${sa} to ${sb} chart. Free and accurate.`;
  const values = VALUES[cat] || VALUES.default;
  const rows = values.map((v) => `<tr><td>${nice(v)} ${sa}</td><td>${nice(convert(v, a, b))} ${sb}</td></tr>`).join('');
  const how = method(a, b);
  const reverse = PAIRS.some(([x, y]) => x === b && y === a) ? `<p>Going the other way? <a href="/${slugOf(b, a)}/">${short(b)} to ${short(a)}</a>.</p>` : '';
  const related = PAIRS.filter(([x, y]) => UNITS[x][3] === cat && !(x === a && y === b)).slice(0, 12)
    .map(([x, y]) => `<li><a href="/${slugOf(x, y)}/">${short(x)} to ${short(y)}</a></li>`).join('');
  const faq = cat === 'temperature'
    ? [[`How do you convert ${UNITS[a][1]} to ${pb}?`, `Use ${how.formula}.`], [`What is 0 ${sa} in ${sb}?`, `0 ${sa} = ${nice(convert(0, a, b))} ${sb}.`]]
    : [[`How many ${pb} are in a ${na}?`, `1 ${na} = ${one} ${pb}.`], [`How do you convert ${UNITS[a][1]} to ${pb}?`, how.text.replace(/<[^>]+>/g, '')]];
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebApplication', name: `${short(a)} to ${short(b)} Converter`, url: canonical, applicationCategory: 'UtilityApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
      { '@type': 'FAQPage', mainEntity: faq.map(([q, ans]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: ans } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Unit Converter', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: `${short(a)} to ${short(b)}`, item: canonical }] },
    ],
  };
  return `${head(title, description, canonical, jsonld)}
<body>
    <header class="header">
        <div class="container">
            <a href="/" class="logo" style="text-decoration:none"><span class="unit-text">Unit</span><span class="converter-text">Converter</span></a>
        </div>
    </header>
    <main class="main">
        <div class="container">
            <nav class="crumb"><a href="/">Unit Converter</a> › ${short(a)} to ${short(b)}</nav>
            <h1>${short(a)} to ${short(b)} Converter</h1>
            <p class="pair-answer">${cat === 'temperature' ? `<strong>${how.formula}</strong>` : `1 ${na} = <strong>${one} ${pb}</strong>`}</p>
            <div class="converter-card">
                <div class="converter-row">
                    <div class="input-group">
                        <label for="from">${cap(UNITS[a][1])} (${sa})</label>
                        <input type="number" id="from" value="1" step="any" inputmode="decimal">
                    </div>
                    <div class="input-group">
                        <label for="to">${cap(pb)} (${sb})</label>
                        <input type="number" id="to" step="any" inputmode="decimal">
                    </div>
                </div>
            </div>
            <h2>How to convert ${UNITS[a][1]} to ${pb}</h2>
            <p>${how.text}</p>
            ${reverse}
            <h2>${short(a)} to ${short(b)} chart</h2>
            <table class="pair-table"><thead><tr><th>${cap(UNITS[a][1])}</th><th>${cap(pb)}</th></tr></thead><tbody>${rows}</tbody></table>
            <h2>More ${cat} conversions</h2>
            <ul class="pair-links">${related}</ul>
        </div>
    </main>
    ${footer}
    <script>
      (function(){
        var c = UnitConverters['${cat}'], from = document.getElementById('from'), to = document.getElementById('to');
        function f(){ to.value = from.value === '' ? '' : c.convert(parseFloat(from.value), '${a}', '${b}'); }
        function r(){ from.value = to.value === '' ? '' : c.convert(parseFloat(to.value), '${b}', '${a}'); }
        from.addEventListener('input', f); to.addEventListener('input', r); f();
      })();
    </script>
</body>
</html>
`;
}

// The pages
let made = 0;
for (const [a, b] of PAIRS) {
  if (!UNITS[a] || !UNITS[b] || UNITS[a][3] !== UNITS[b][3]) throw new Error(`Bad pair ${a} → ${b}`);
  const dir = path.join(ROOT, slugOf(a, b));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), page(a, b));
  made++;
}

// The home page's "Popular conversions": every page, by category (between the markers, replaced each run)
const CATS = ['length', 'weight', 'volume', 'temperature', 'area', 'speed', 'time'];
const block = `<!-- popular-conversions:start -->
            <section class="popular-conversions">
                <h2>Popular conversions</h2>
                ${CATS.map((cat) => `<h3>${cap(cat)}</h3>
                <ul class="pair-links">${PAIRS.filter(([x]) => UNITS[x][3] === cat).map(([x, y]) => `<li><a href="/${slugOf(x, y)}/">${short(x)} to ${short(y)}</a></li>`).join('')}</ul>`).join('\n                ')}
            </section>
            <!-- popular-conversions:end -->`;
const indexFile = path.join(ROOT, 'index.html');
let index = fs.readFileSync(indexFile, 'utf8');
if (index.includes('<!-- popular-conversions:start -->')) {
  index = index.replace(/<!-- popular-conversions:start -->[\s\S]*?<!-- popular-conversions:end -->/, block);
} else if (/<section class="popular-conversions">[\s\S]*?<\/section>/.test(index)) {
  // The first time: in place of the old list of names (it had no links)
  index = index.replace(/<section class="popular-conversions">[\s\S]*?<\/section>/, block);
} else {
  index = index.replace(/(\s*<\/div>\s*<\/main>)/, `\n            ${block}$1`);
}
if (!index.includes('.pair-links{')) {
  index = index.replace('</head>', `    <style>.popular-conversions{margin:2rem 0}.popular-conversions h3{margin:1rem 0 .5rem}.pair-links{display:flex;flex-wrap:wrap;gap:.5rem;padding:0;list-style:none}.pair-links a{display:inline-block;padding:.35rem .7rem;border:1px solid rgba(127,127,127,.35);border-radius:999px;text-decoration:none}</style>\n</head>`);
}
fs.writeFileSync(indexFile, index);

// The sitemap
const today = new Date().toISOString().slice(0, 10);
const urls = [`${SITE}/`, ...PAIRS.map(([a, b]) => `${SITE}/${slugOf(a, b)}/`), `${SITE}/privacy-policy.html`, `${SITE}/terms-of-service.html`];
// Keep the blog's entries (scripts/build-blog.mjs writes them between two markers)
const oldSitemap = fs.existsSync(path.join(ROOT, 'sitemap.xml')) ? fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8') : '';
const blogEntries = oldSitemap.includes('<!-- blog:start -->') ? '    ' + oldSitemap.slice(oldSitemap.indexOf('<!-- blog:start -->'), oldSitemap.indexOf('<!-- blog:end -->') + 17) + '\n' : '';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${u === `${SITE}/` ? '1.0' : u.endsWith('.html') ? '0.3' : '0.8'}</priority></url>`).join('\n')}
${blogEntries}</urlset>
`);
console.log(`${made} conversion pages, the home page links and ${urls.length} sitemap entries`);
