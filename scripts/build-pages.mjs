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

// Longer guides and extra questions for the most-searched pages (SEO step B, 17 Dec 2026).
// Every number is worked out with the site's own converter (convert), so the text always matches the calculator.
const r = (x, a, b, d = 1) => String(parseFloat(Number(convert(x, a, b)).toFixed(d)));
const ftIn = (cm) => { const t = Number(convert(cm, 'cm', 'in')); let f = Math.floor(t / 12), i = Math.round(t - f * 12); if (i === 12) { f++; i = 0; } return `${f} ft ${i} in`; };
const stLb = (kg) => { const t = Number(convert(kg, 'kg', 'lb')); let s = Math.floor(t / 14), l = Math.round(t - s * 14); if (l === 14) { s++; l = 0; } return `${s} st ${l} lb`; };
const htCm = (f, i) => (Number(convert(f, 'ft', 'cm')) + Number(convert(i, 'in', 'cm'))).toFixed(1).replace(/\.0$/, '');
const li = (rows) => `<ul>${rows.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const EXTRA = {
  'kg-to-lbs': {
    guide: `<h2>Quick way to convert kg to lbs in your head</h2>
            <p>Double the kilograms, then add 10%. For 70 kg: 70 × 2 = 140, plus 14 = 154 lbs. The exact answer is ${r(70, 'kg', 'lb')} lbs, so the shortcut is very close.</p>
            <h2>Body weight in kg, lbs and stone</h2>
            ${li([50, 60, 70, 80, 90, 100].map((k) => `${k} kg = ${r(k, 'kg', 'lb')} lbs = ${stLb(k)}`))}
            <p>In the UK and Ireland body weight is often given in stone and pounds: use the <a href="/kg-to-stone/">kg to stone converter</a>. There's more in our guide on <a href="/blog/how-to-convert-kg-to-lbs/">how to convert kg to lbs</a>.</p>`,
    faq: [['Is kg to lbs just multiply by 2.2?', `Close enough for everyday use. The exact factor is ${r(1, 'kg', 'lb', 5)}, so 2.2 gives an answer about 0.2% too low.`], ['How do I convert kg to stone and pounds?', `Convert to pounds, then divide by 14: the whole number is stone and the rest is pounds. For example, 75 kg = ${r(75, 'kg', 'lb')} lbs = ${stLb(75)}.`]],
  },
  'lbs-to-kg': {
    guide: `<h2>Quick way to convert lbs to kg in your head</h2>
            <p>Halve the pounds, then take off 10%. For 150 lbs: 150 ÷ 2 = 75, minus 7.5 = 67.5 kg. The exact answer is ${r(150, 'lb', 'kg')} kg.</p>
            <h2>Common weights in lbs and kg</h2>
            ${li([`Newborn baby, 7 lbs = ${r(7, 'lb', 'kg', 2)} kg`, `Checked suitcase limit, 50 lbs = ${r(50, 'lb', 'kg')} kg (many airlines use 23 kg)`, `Bag of flour, 5 lbs = ${r(5, 'lb', 'kg', 2)} kg`, `150 lbs = ${r(150, 'lb', 'kg')} kg`, `200 lbs = ${r(200, 'lb', 'kg')} kg`])}
            <p>For weights in pounds and ounces, convert the ounces with <a href="/oz-to-grams/">ounces to grams</a>, or turn pounds into stone with <a href="/lbs-to-stone/">lbs to stone</a>.</p>`,
    faq: [['How many lbs is 1 kg?', `1 kg = ${r(1, 'kg', 'lb', 5)} lbs, and 1 lb = ${r(1, 'lb', 'kg', 5)} kg.`], ['Is a pound exactly 0.45 kg?', `Almost. A pound is exactly 0.45359237 kg by international agreement; 0.45 is a handy rounded figure.`]],
  },
  'cm-to-inches': {
    guide: `<h2>Exactly 2.54 cm in an inch</h2>
            <p>Since 1959 an inch has been defined as exactly 2.54 cm, so dividing by 2.54 always gives the precise answer. For a rough answer in your head, multiply by 0.4: 30 cm × 0.4 = 12 inches (exactly ${r(30, 'cm', 'in', 2)}).</p>
            <h2>Everyday sizes in cm and inches</h2>
            ${li([`A4 paper: 21 × 29.7 cm = ${r(21, 'cm', 'in', 2)} × ${r(29.7, 'cm', 'in', 2)} inches`, `A 30 cm ruler = ${r(30, 'cm', 'in', 2)} inches`, `Height 170 cm = ${ftIn(170)}`, `Height 180 cm = ${ftIn(180)}`, `Waist 80 cm = ${r(80, 'cm', 'in')} inches`])}
            <p>For heights in feet and inches, use <a href="/cm-to-feet/">cm to feet</a>.</p>`,
    faq: [['How do I convert cm to feet and inches?', `Divide by 2.54 to get inches, then divide by 12: the whole number is feet and the rest is inches. 175 cm = ${r(175, 'cm', 'in')} inches = ${ftIn(175)}.`], ['Why is it exactly 2.54?', 'In 1959 the US, UK and other countries agreed to define the inch as exactly 25.4 millimetres.']],
  },
  'inches-to-cm': {
    guide: `<h2>Exactly 2.54 cm in an inch</h2>
            <p>Multiply inches by 2.54 for the exact answer. In your head, multiply by 2.5 and add a little: 10 inches is about 25 cm (exactly ${r(10, 'in', 'cm', 2)}).</p>
            <h2>Common sizes in inches and cm</h2>
            ${li([`TV and monitor sizes (measured diagonally): 24 in = ${r(24, 'in', 'cm')} cm, 32 in = ${r(32, 'in', 'cm')} cm, 55 in = ${r(55, 'in', 'cm')} cm, 65 in = ${r(65, 'in', 'cm')} cm`, `Phone screen 6.1 in = ${r(6.1, 'in', 'cm')} cm`, `Waist 32 in = ${r(32, 'in', 'cm')} cm, 34 in = ${r(34, 'in', 'cm')} cm`, `Fractions on a ruler: ½ in = ${r(0.5, 'in', 'cm', 2)} cm, ¼ in = ${r(0.25, 'in', 'cm', 3)} cm, ⅛ in = ${r(0.125, 'in', 'cm', 3)} cm`])}
            <p>Converting a height? Use <a href="/feet-to-cm/">feet to cm</a>, which handles feet and inches together.</p>`,
    faq: [['How many cm is 12 inches?', `12 inches (1 foot) = ${r(12, 'in', 'cm', 2)} cm.`], ['How big is a 55 inch TV in cm?', `55 inches = ${r(55, 'in', 'cm')} cm, measured corner to corner across the screen, not the width.`]],
  },
  'feet-to-cm': {
    guide: `<h2>How to convert height in feet and inches to cm</h2>
            <p>Multiply the feet by 30.48, multiply the inches by 2.54, and add them. For 5 ft 10 in: 5 × 30.48 = 152.4, plus 10 × 2.54 = 25.4, which gives ${htCm(5, 10)} cm.</p>
            <h2>Height chart: feet and inches to cm</h2>
            ${li([[5, 0], [5, 2], [5, 4], [5, 6], [5, 8], [5, 10], [6, 0], [6, 2], [6, 4]].map(([f, i]) => `${f} ft ${i} in = ${htCm(f, i)} cm`))}
            <p>For the other way round, use <a href="/cm-to-feet/">cm to feet</a>; for inches only, <a href="/inches-to-cm/">inches to cm</a>.</p>`,
    faq: [['How many cm is 6 feet?', `6 feet = ${r(6, 'ft', 'cm', 2)} cm.`], ['What is 5 foot 7 in cm?', `5 ft 7 in = ${htCm(5, 7)} cm.`]],
  },
  'celsius-to-fahrenheit': {
    guide: `<h2>Quick way to convert in your head</h2>
            <p>Double the Celsius and add 30. For 20 °C: 40 + 30 = 70 °F (exactly ${r(20, 'c', 'f')} °F). It's close for weather temperatures; use the formula for cooking and fevers.</p>
            <h2>Temperatures worth knowing</h2>
            ${li([`Water freezes: 0 °C = ${r(0, 'c', 'f')} °F`, `Room temperature: 20–22 °C = ${r(20, 'c', 'f')}–${r(22, 'c', 'f')} °F`, `Normal body temperature: 37 °C = ${r(37, 'c', 'f')} °F`, `Fever: 38 °C = ${r(38, 'c', 'f')} °F`, `Water boils (at sea level): 100 °C = ${r(100, 'c', 'f')} °F`])}
            <h2>Oven temperatures</h2>
            ${li([150, 160, 180, 200, 220].map((c) => `${c} °C = ${r(c, 'c', 'f', 0)} °F`))}
            <p>US recipes round these, so 180 °C usually becomes 350 °F. Fan ovens are normally set about 20 °C lower. More in our <a href="/blog/celsius-to-fahrenheit/">Celsius to Fahrenheit guide</a>.</p>`,
    faq: [['What is 180 °C in Fahrenheit?', `180 °C = ${r(180, 'c', 'f', 0)} °F. Recipes usually round it to 350 °F.`], ['Is 37 °C a fever?', `No, 37 °C (${r(37, 'c', 'f')} °F) is normal body temperature. A fever is usually 38 °C (${r(38, 'c', 'f')} °F) or higher.`]],
  },
  'ml-to-cups': {
    guide: `<h2>Which cup? US, metric and UK cups</h2>
            <p>This converter uses the <strong>US cup</strong> (${r(1, 'cup', 'ml', 3)} ml), the one in American recipes. Australia, New Zealand and Canada use a <strong>metric cup of 250 ml</strong>, and older British recipes sometimes mean a cup of about 284 ml. If a recipe comes from outside the US, check which cup it means.</p>
            <h2>Common amounts in ml and US cups</h2>
            ${li([`60 ml = ${r(60, 'ml', 'cup', 2)} cups (about ¼ cup)`, `125 ml = ${r(125, 'ml', 'cup', 2)} cups (about ½ cup)`, `250 ml = ${r(250, 'ml', 'cup', 2)} cups (just over 1 cup)`, `500 ml = ${r(500, 'ml', 'cup', 2)} cups`, `1 liter = ${r(1000, 'ml', 'cup', 2)} cups`])}
            <p>Cups measure volume, not weight, so a cup of flour and a cup of sugar weigh different amounts. For liquids, convert directly; for dry ingredients a kitchen scale is more accurate. See also <a href="/blog/how-many-cups-in-a-liter/">how many cups are in a liter</a>.</p>`,
    faq: [['How many ml is 1 cup?', `A US cup is ${r(1, 'cup', 'ml', 1)} ml. A metric cup is 250 ml.`], ['How many cups is 250 ml?', `250 ml = ${r(250, 'ml', 'cup', 2)} US cups, or exactly 1 metric cup.`]],
  },
  'stone-to-kg': {
    guide: `<h2>Stone and pounds to kg</h2>
            <p>A stone is 14 pounds, about ${r(1, 'st', 'kg', 2)} kg. To convert a weight like 11 st 4 lb, turn it all into pounds first (11 × 14 + 4 = 158 lb), then into kg: ${r(158, 'lb', 'kg')} kg.</p>
            <h2>Stone to kg chart</h2>
            ${li([8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20].map((s) => `${s} st = ${r(s, 'st', 'kg')} kg`))}
            <p>Stone is mainly used for body weight in the UK and Ireland. Doctors and gyms often use kg, so this is handy for appointments and fitness apps. More in our <a href="/blog/stone-to-kg/">stone to kg guide</a>, or convert to pounds with <a href="/stone-to-lbs/">stone to lbs</a>.</p>`,
    faq: [['How many kg is 10 stone?', `10 stone = ${r(10, 'st', 'kg')} kg.`], ['How do I convert stone and pounds to kg?', `Multiply the stone by 14, add the pounds, then multiply by ${r(1, 'lb', 'kg', 5)}. For 12 st 6 lb: 174 lb = ${r(174, 'lb', 'kg')} kg.`]],
  },
  'km-to-miles': {
    guide: `<h2>Quick way to convert km to miles</h2>
            <p>Multiply by 0.6, or remember that 8 km is about 5 miles. For 50 km: 50 × 0.6 = 30 miles (exactly ${r(50, 'km', 'mi')}).</p>
            <h2>Running distances</h2>
            ${li([`5K = ${r(5, 'km', 'mi')} miles`, `10K = ${r(10, 'km', 'mi')} miles`, `Half marathon (21.0975 km) = ${r(21.0975, 'km', 'mi')} miles`, `Marathon (42.195 km) = ${r(42.195, 'km', 'mi')} miles`])}
            <h2>Speed limits</h2>
            <p>Road signs in km/h convert the same way: 50 km/h = ${r(50, 'kmh', 'mph', 0)} mph, 100 km/h = ${r(100, 'kmh', 'mph', 0)} mph, 130 km/h = ${r(130, 'kmh', 'mph', 0)} mph. Use the <a href="/kmh-to-mph/">km/h to mph converter</a> for speeds.</p>`,
    faq: [['How many miles is 5 km?', `5 km = ${r(5, 'km', 'mi', 2)} miles.`], ['Is a kilometer longer than a mile?', `No. A mile is about 1.6 km, so a kilometer is ${r(1, 'km', 'mi', 3)} of a mile.`]],
  },
  'miles-to-km': {
    guide: `<h2>Quick way to convert miles to km</h2>
            <p>Multiply by 1.6, or remember that 5 miles is about 8 km. For 30 miles: 30 × 1.6 = 48 km (exactly ${r(30, 'mi', 'km')}).</p>
            <h2>Common distances</h2>
            ${li([`1 mile = ${r(1, 'mi', 'km', 3)} km`, `3 miles = ${r(3, 'mi', 'km')} km`, `10 miles = ${r(10, 'mi', 'km')} km`, `26.2 miles (marathon) = ${r(26.2, 'mi', 'km')} km`, `100 miles = ${r(100, 'mi', 'km')} km`])}
            <h2>Speeds</h2>
            <p>30 mph = ${r(30, 'mph', 'kmh', 0)} km/h, 60 mph = ${r(60, 'mph', 'kmh', 0)} km/h, 70 mph = ${r(70, 'mph', 'kmh', 0)} km/h. Use the <a href="/mph-to-kmh/">mph to km/h converter</a> for speeds.</p>`,
    faq: [['How many km is 1 mile?', `1 mile = ${r(1, 'mi', 'km', 4)} km (exactly 1.609344).`], ['How long does it take to walk a mile?', 'About 15 to 20 minutes at a normal walking pace.']],
  },
};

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
      .guide ul{padding-left:1.4rem;margin:.5rem 0 1rem}.guide li{margin-bottom:.35rem}.guide p{margin:.5rem 0 1rem}.guide h3{margin:1rem 0 .25rem}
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
    : [[`How many ${pb} are in ${/^([aeio]|hour)/.test(na) ? 'an' : 'a'} ${na}?`, `1 ${na} = ${one} ${pb}.`], [`How do you convert ${UNITS[a][1]} to ${pb}?`, how.text.replace(/<[^>]+>/g, '')]];
  const extra = EXTRA[slug];
  if (extra) faq.push(...extra.faq);
  // Every page shows its questions (structured data should match what's on the page); the 10 guide pages also get their guide
  const guide = `<section class="guide">
            ${extra ? extra.guide + '\n            ' : ''}<h2>Questions</h2>
            ${faq.map(([q, ans]) => `<h3>${q}</h3><p>${ans}</p>`).join('\n            ')}
            </section>`;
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
            ${guide}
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
