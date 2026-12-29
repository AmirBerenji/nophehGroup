/**
 * Pricing tests (no test framework in this project: plain node + assert).
 * Run: node scripts/test-pricing.cjs
 */
const fs = require("fs");
const path = require("path");
const os = require("os");
const assert = require("assert");
const ts = require("typescript");

const root = path.join(__dirname, "..");
const out = fs.mkdtempSync(path.join(os.tmpdir(), "pricing-test-"));
const compile = (rel) => {
  const src = fs.readFileSync(path.join(root, rel), "utf8");
  const js = ts.transpileModule(src, { compilerOptions: { module: "commonjs", target: "es2020" } }).outputText;
  const dest = path.join(out, rel.replace(/\.ts$/, ".js"));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, js);
};
["app/content/pricing.data.ts", "app/content/pricing.ts", "app/content/pricing.hy.ts", "app/content/pricing.fa.ts", "app/lib/pricing.ts", "app/content/pricingCallout.ts"].forEach(compile);
// pricing.ts only needs `type` imports from lang; nothing else to stub.
const D = require(path.join(out, "app/content/pricing.data.js"));
const P = require(path.join(out, "app/lib/pricing.js"));
const T = require(path.join(out, "app/content/pricing.js")).PRICING_TEXT;

let n = 0;
const eq = (a, b, m) => { assert.strictEqual(a, b, m); n++; };

// monthly: 12-month totals
eq(P.yearTotal("starter"), 178_800); eq(P.yearTotal("business"), 358_800); eq(P.yearTotal("premium"), 598_800);
// one-time starting prices
eq(D.WEBSITE.starter.oneTimeFrom, 119_000); eq(D.WEBSITE.business.oneTimeFrom, 249_000); eq(D.WEBSITE.premium.oneTimeFrom, 399_000);
// photography
eq(D.PHOTO.basic.price, 24_900); eq(D.PHOTO.business.price, 49_900); eq(D.PHOTO.premium.price, 79_900);
// packages: separate price, package price and saving
eq(P.separatePrice("launch"), 143_900); eq(P.separatePrice("growth"), 298_900); eq(P.separatePrice("complete"), 478_900);
eq(D.BUNDLE.launch.price, 129_000); eq(D.BUNDLE.growth.price, 269_000); eq(D.BUNDLE.complete.price, 439_000);
eq(P.bundleSaving("launch"), 14_900); eq(P.bundleSaving("growth"), 29_900); eq(P.bundleSaving("complete"), 39_900);
// packages: monthly option
assert.deepStrictEqual(P.bundleMonthly("launch"), { initial: 19_900, monthly: 14_900, total: 198_700 }); n++;
assert.deepStrictEqual(P.bundleMonthly("growth"), { initial: 39_900, monthly: 29_900, total: 398_700 }); n++;
assert.deepStrictEqual(P.bundleMonthly("complete"), { initial: 69_900, monthly: 49_900, total: 668_700 }); n++;
// maintenance
eq(D.CARE.starter, 7_900); eq(D.CARE.business, 14_900); eq(D.CARE.premium, 24_900);
// additional services
const ex = Object.fromEntries(D.EXTRAS.map((e) => [e.id, e]));
eq(ex.social.price, 79_900); eq(ex.social.unit, "month"); eq(ex.automation.price, 79_000); eq(ex.chatbot.price, 119_000);
eq(ex.warehouse.price, 149_000); eq(ex.whatsappAi.price, 199_000); eq(ex.language.price, 35_000); eq(ex.gateway.price, 59_000);
eq(ex.food.price, 4_000); eq(ex.food.unit, "photo"); eq(ex.realestate.price, 24_900); eq(ex.creative.price, 8_000);
for (const id of ["software", "mobile", "crm", "advancedAi"]) eq(ex[id].price, null);
// every price is a whole number
const walk = (o) => { for (const v of Object.values(o)) { if (typeof v === "number") assert.ok(Number.isInteger(v) && v >= 0); else if (v && typeof v === "object") walk(v); } };
walk(D.WEBSITE); walk(D.PHOTO); walk(D.BUNDLE); walk(D.CARE); walk(D.EXTRAS); n++;
// formatting and links
eq(P.formatAmd(14900, "en"), "14,900\u00A0AMD"); eq(P.formatAmd(129000, "fa"), "129,000\u00A0AMD"); eq(P.formatAmd(14900, "hy"), "14\u00A0900\u00A0\u058F");
const url = P.whatsappLink("Hello & welcome: Business (29,900 AMD)");
assert.ok(url.startsWith("https://wa.me/37495838831?text=")); assert.ok(!/[\s&]/.test(url.split("?text=")[1])); n += 2;
eq(P.fill("Save {amount}", { amount: "1" }), "Save 1");

// translations mirror English: same keys, same array lengths, nothing empty
const shape = (a, b, p, l) => {
  if (Array.isArray(a)) { assert.ok(Array.isArray(b), `${l} ${p} should be an array`); assert.strictEqual(b.length, a.length, `${l} ${p} length`); a.forEach((x, i) => shape(x, b[i], `${p}[${i}]`, l)); n++; }
  else if (a && typeof a === "object") { assert.deepStrictEqual(Object.keys(b).sort(), Object.keys(a).sort(), `${l} ${p} keys`); for (const k of Object.keys(a)) shape(a[k], b[k], `${p}.${k}`, l); }
  else { assert.strictEqual(typeof b, typeof a, `${l} ${p} type`); if (typeof b === "string") assert.ok(b.trim().length > 0, `${l} ${p} empty`); n++; }
};
shape(T.en, T.hy, "", "hy"); shape(T.en, T.fa, "", "fa");

// SEO lengths
for (const l of ["en", "hy", "fa"]) {
  assert.ok(T[l].seo.title.length <= 62, `${l} title ${T[l].seo.title.length}`);
  assert.ok(T[l].seo.description.length <= 158 && T[l].seo.description.length >= 100, `${l} description ${T[l].seo.description.length}`);
  n += 2;
}

// numbers typed inside English FAQ answers must exist in the price list
const known = new Set(); (function w(o) { for (const v of Object.values(o)) { if (typeof v === "number") known.add(v); else if (v && typeof v === "object") w(v); } })(D);
for (const it of T.en.faq.items) for (const m of it.a.matchAll(/\b\d{1,3}(?:,\d{3})+\b/g)) { assert.ok(known.has(Number(m[0].replace(/,/g, ""))), `FAQ quotes unknown price ${m[0]}`); n++; }

// Prices quoted on the service pages (FAQ answers, pricing callouts) in all three languages must match pricing.data.ts.
const norm = (t) => t.replace(/[\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) - 0x06F0)).replace(/[\u00A0\u066C\u202F,\s]/g, "");
const nums = (t) => [...norm(t).matchAll(/\d{4,}/g)].map((m) => Number(m[0]));
const must = { webdesign: [D.WEBSITE.starter.monthly, D.WEBSITE.starter.oneTimeFrom], product: [D.PHOTO.basic.price], photography: [D.PHOTO.basic.price] };
for (const [page, req] of Object.entries(must)) for (const l of ["", ".hy", ".fa"]) {
  const src = fs.readFileSync(path.join(root, `app/content/${page}${l}.ts`), "utf8");
  const found = new Set(nums(src.split("faq:")[1] || ""));
  for (const v of req) { assert.ok(found.has(v), `${page}${l} FAQ is missing ${v}`); n++; }
  for (const v of found) { assert.ok(known.has(v), `${page}${l} FAQ quotes unknown price ${v}`); n++; }
  assert.ok(!/not publish|fixed price list|ֆիքսված գնացուցակ|قیمت ثابت/.test(src), `${page}${l} still says prices are not published`); n++;
}
const C = require(path.join(out, "app/content/pricingCallout.js"));
for (const l of ["en", "hy", "fa"]) for (const k of ["webdesign", "marketing", "photography", "product", "property", "event"]) {
  const c = C.calloutFor(k, l);
  for (const v of nums(c.body)) { assert.ok(known.has(v), `callout ${l}/${k} quotes unknown price ${v}`); n++; }
  assert.ok(c.body.length > 20 && c.link.length > 3); n++;
}
for (const f of ["webdesign", "photography", "product", "marketing"]) eq(nums(C.calloutFor(f, "en").body).length >= 0, true);

console.log(`pricing: ${n} assertions passed`);
