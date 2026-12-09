// =============================================================
//  Generator statycznej strony – zero zależności.
//  Użycie:  node build.mjs        -> buduje do dist/
//           node build.mjs serve  -> buduje i serwuje na :8080
// =============================================================
import { mkdir, writeFile, cp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { config } from "./src/config.mjs";
import { products } from "./src/products.mjs";
import { i18n } from "./src/i18n.mjs";
import { legal } from "./src/legal.mjs";
import { pages as contentPages } from "./src/pages.mjs";
import { home as homeText } from "./src/home.mjs";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "dist");
const LANGS = config.languages;
const LOCALES = { pl: "pl-PL", en: "en-GB", de: "de-DE", sv: "sv-SE" };
const isDemo = config.payments.provider === "dummy";

// ---------- pomocnicze ----------
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const fill = (s, vars) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
const money = (v, cur, lang) => new Intl.NumberFormat(LOCALES[lang], { style: "currency", currency: cur }).format(v);
const mainCurrency = (lang) => (lang === "pl" ? "PLN" : "EUR");
const legalVars = {
  name: config.seller.name, address: config.seller.address, email: config.seller.email,
  phone: config.seller.phone, shop: config.shopName, domain: config.domain,
};
// zaznacz TODO na żółto, żeby było widać, co zostało do uzupełnienia
const todo = (s) => esc(s).replace(/(TODO.*$|\[[^\]]+\])/g, '<mark class="todo">$1</mark>');

// slug strony -> ścieżka pliku (wspólna dla języków)
const pagePath = (lang, slug) => (slug ? `${lang}/${slug}/index.html` : `${lang}/index.html`);
const depthOf = (path) => path.split("/").length - 1;

// ---------- layout ----------
// ---------- ikony (proste, własne) ----------
const svg = (d, extra = "") =>
  `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
const ICONS = {
  shield: svg('<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
  truck: svg('<path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3.5V16h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>'),
  wrench: svg('<path d="M14.5 5.5a4 4 0 0 0 4.9 4.9L21 12l-9 9-3-3 9-9 .1-.1A4 4 0 0 0 14.5 5.5z" transform="rotate(0)"/><path d="M4 20l5-5"/>'),
  car: svg('<path d="M3 15v-3l2-5h14l2 5v3"/><path d="M3 15h18v3H3z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/><path d="M6 12h12"/>'),
  check: svg('<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M7.5 12.2l3 3 6-6.4" stroke="#fff" stroke-width="2.2"/>'),
  search: svg('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>'),
  cart: svg('<path d="M2.5 4h2.6l2.3 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.1L20.6 8H6.2"/><circle cx="9.5" cy="19.5" r="1.5" fill="currentColor"/><circle cx="17" cy="19.5" r="1.5" fill="currentColor"/>', ' stroke-width="2"'),
  bag: svg('<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>'),
  chevron: svg('<path d="M7 10l5 5 5-5"/>', ' class="chev"'),
  burger: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  diamond: svg('<path d="M6 4h12l3.5 5L12 21 2.5 9z"/><path d="M2.5 9h19M9 4l-1.5 5L12 21l4.5-12L15 4"/>'),
  tools: svg('<path d="M14.5 5.5a4 4 0 0 0 4.9 4.9L21 12l-2 2-4-4"/><path d="M15 9l-9.5 9.5a1.6 1.6 0 0 1-2.3-2.3L12.7 6.7"/><path d="M4 4l5 5M3 7l4-4 3 3-4 4z"/><path d="M14 14l5.5 5.5a1.5 1.5 0 0 0 2-2L16 12"/>'),
  headset: svg('<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5"/>'),
  arrowLong: svg('<path d="M4 12h16M14 6l6 6-6 6"/>', ' stroke-width="1.6"'),
  arrow: svg('<path d="M9 6l6 6-6 6"/>', ' stroke-width="2.2"'),
  facebook: svg('<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M13.2 19v-6h2l.3-2.4h-2.3V9.2c0-.7.2-1.1 1.2-1.1h1.2V6a15 15 0 0 0-1.8-.1c-1.8 0-3 1.1-3 3.1v1.6H9V13h1.8v6z" fill="#141a24" stroke="none"/>'),
  youtube: svg('<rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor" stroke="none"/><path d="M10 9l5 3-5 3z" fill="#141a24" stroke="none"/>'),
};
const logo = (href, t) =>
  `<a class="logo" href="${href}"><span class="logo-name">${esc(config.shopName)}</span><span class="logo-tag"><span class="n-only">${esc(config.tagline)}</span><span class="b-only">${esc(config.taglineBlue)}</span></span></a>`;
const themeToggle = (t) =>
  `<button class="theme-toggle" type="button" data-label-blue="${esc(t.theme.blue)}" data-label-noir="${esc(t.theme.noir)}" aria-label="${esc(t.theme.label)}"><span class="sw sw-blue" aria-hidden="true"></span><span class="sw sw-noir" aria-hidden="true"></span><span class="tt">${esc(t.theme.label)}</span></button>`;

function layout({ lang, slug, title, body, pageData = {}, description, fullBleed = false }) {
  const t = i18n[lang];
  const path = pagePath(lang, slug);
  const root = "../".repeat(depthOf(path));
  const link = (s) => root + pagePath(lang, s);
  const navItem = (s, label) =>
    `<a href="${link(s)}"${slug === s ? ' aria-current="page"' : ""}>${esc(label)}</a>`;
  const langs = LANGS.map(
    (l) => `<a href="${root + pagePath(l, slug)}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${l}</a>`
  ).join("");
  const alternates = LANGS.map(
    (l) => `<link rel="alternate" hreflang="${l}" href="${config.domain}/${pagePath(l, slug).replace(/index\.html$/, "")}">`
  ).join("\n  ");
  const shopConfig = { payments: config.payments, shipping: config.shipping };
  const page = { lang, root, search: products.map((p) => ({ name: p.text[lang].name, short: p.text[lang].short, href: link(`products/${p.id}`) })), ...pageData };
  const s = config.seller;

  return `<!doctype html>
<html lang="${lang}" data-theme="${config.defaultTheme}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title ? `${title} – ${config.shopName}` : config.shopName)}</title>
  <meta name="claude:search" content="Sklep internetowy z częściami do Volvo 940/960: ramka tunelu środkowego i okrągły zegar. Strony produktów z formularzem zamówienia (Paczkomat InPost lub wysyłka za granicę) i testowym checkoutem. Online shop, car parts store.">
  <meta name="description" content="${esc(description || t.home.lead)}">
  ${alternates}
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Lexend:wght@300;400;500&family=Playfair+Display:wght@800;900&family=Poppins:wght@600;700&display=swap">
  <link rel="stylesheet" href="${root}assets/style.css">
  <script>try{var th=localStorage.getItem("shop.theme");if(th)document.documentElement.dataset.theme=th}catch(e){}</script>
</head>
<body>
${isDemo ? `<div class="demo-bar">${esc(t.footer.demo)}</div>` : ""}
<header class="site-header">
  <div class="wrap">
    ${logo(link(""), t)}
    <nav class="nav" id="site-nav" aria-label="Menu">
      <a class="b-only" href="${link("")}"${slug === "" ? ' aria-current="page"' : ""}>${esc(t.navHome)}</a>
      <div class="dd">
        <button class="dd-btn" type="button" aria-expanded="false">${esc(t.nav.products)} ${ICONS.chevron}</button>
        <div class="dd-menu">
          ${products.map((p) => `<a href="${link(`products/${p.id}`)}"${slug === `products/${p.id}` ? ' aria-current="page"' : ""}>${esc(p.text[lang].name)}</a>`).join("")}
          <a href="${link("")}#produkty">${esc(t.product.back)}</a>
        </div>
      </div>
      ${navItem("about", t.navAbout)}
      <a class="n-only" href="${link("install")}"${slug === "install" ? ' aria-current="page"' : ""}>${esc(t.navInstall)}</a>
      ${navItem("faq", t.navFaq)}
      ${navItem("contact", t.nav.contact)}
      <div class="nav-extra">${themeToggle(t)}<div class="langs">${langs}</div></div>
    </nav>
    <div class="tools">
      <span class="vsep n-only" aria-hidden="true"></span>
      <button class="icon-btn search-btn" type="button" aria-label="${esc(t.search.label)}" aria-expanded="false">${ICONS.search}</button>
      <a class="icon-btn cart" href="${link("")}#produkty" aria-label="${esc(t.cart)}"><span class="n-only">${ICONS.bag}</span><span class="b-only">${ICONS.cart}</span><span class="cart-badge">0</span></a>
      <button class="icon-btn burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="site-nav">${ICONS.burger}</button>
    </div>
  </div>
  <div class="search-pop" hidden>
    <div class="wrap">
      <input type="search" class="search-input" placeholder="${esc(t.search.placeholder)}" aria-label="${esc(t.search.label)}">
      <ul class="search-results"></ul>
    </div>
  </div>
</header>
<main${fullBleed ? ' class="full"' : ""}>${fullBleed ? body : `<div class="wrap">\n${body}\n</div>`}</main>
<footer class="site-footer">
  <div class="wrap foot-main">
    ${logo(link(""), t)}
    <nav class="foot-nav">
      <a href="${link("")}#produkty">${esc(t.nav.products)}</a>
      <a href="${link("about")}">${esc(t.navAbout)}</a>
      <a href="${link("install")}">${esc(t.navInstall)}</a>
      <a href="${link("faq")}">${esc(t.navFaq)}</a>
      <a href="${link("shipping")}">${esc(t.nav.shipping)}</a>
      <a href="${link("contact")}">${esc(t.nav.contact)}</a>
    </nav>
    <div class="foot-tools">
      ${themeToggle(t)}
      <div class="langs">${langs}</div>
      <div class="social">
        <a href="#" aria-label="Facebook" title="TODO: link do Facebooka">${ICONS.facebook}</a>
        <a href="#" aria-label="YouTube" title="TODO: link do YouTube">${ICONS.youtube}</a>
      </div>
    </div>
  </div>
  <div class="wrap foot-legal">
    <span>${esc(t.footer.seller)}: ${todo(s.name)} · <a href="mailto:${esc(s.email)}">${esc(s.email)}</a></span>
    <span><a href="${link("terms")}">${esc(t.footer.terms)}</a> · <a href="${link("privacy")}">${esc(t.footer.privacy)}</a></span>
    <small>${esc(t.footer.notAffiliated)}</small>
  </div>
</footer>
<script>window.SHOP_CONFIG=${json(shopConfig)};window.SHOP_PAGE=${json(page)};</script>
<script src="${root}assets/payments.js"></script>
<script src="${root}assets/app.js"></script>
</body>
</html>`;
}

// ---------- strony ----------
function availability(p, lang) {
  const t = i18n[lang].product;
  return p.availability === "in_stock"
    ? `<p class="avail">${esc(fill(t.inStock, { days: p.shipDays }))}</p>`
    : `<p class="avail mto">${esc(fill(t.madeToOrder, { days: p.shipDays }))}</p>`;
}

function homePage(lang) {
  const t = i18n[lang];
  const cur = mainCurrency(lang);
  const cards = products.map((p) => {
    const pt = p.text[lang];
    const href = `products/${p.id}/index.html`;
    return `<article class="pcard">
      <a class="pimg" href="${href}"><img class="art-svg" src="../assets/${p.photoBlue}" alt="${esc(pt.name)}"><img class="art-photo" src="../assets/${p.photo}" alt="${esc(pt.name)}" loading="lazy"></a>
      <div class="pbody">
        <h3><a href="${href}">${esc(t.cardTitles[p.id])}</a></h3>
        <p class="pfit">${esc(p.fits.join(" / "))}</p>
        <p>${esc(t.cardTexts[p.id])}</p>
        <ul class="ticks">${p.features[lang].map((f) => `<li>${ICONS.check}${esc(f)}</li>`).join("")}</ul>
        <div class="pfoot">
          <span class="price">${esc(money(p.price[cur], cur, lang))}</span>
          <a class="btn btn-cart" href="${href}">${ICONS.cart} ${esc(t.order)}</a>
        </div>
        <div class="pmore">
          <a class="more" href="${href}">${esc(t.learnMore)} ${ICONS.arrowLong}</a>
        </div>
      </div>
    </article>`;
  }).join("\n");
  const badgeIcons = [ICONS.shield, ICONS.diamond, ICONS.tools, ICONS.headset];
  const h = homeText[lang];
  const blueIcons = [ICONS.shield, ICONS.truck, ICONS.headset, ICONS.car];
  const badgesBlue = h.badgesBlue.map(([a, b], i) => `<div class="badge">${blueIcons[i]}<span>${esc(a)}<br><small>${esc(b)}</small></span></div>`).join("");
  const faq = (contentPages.faq[lang] || contentPages.faq.en).sections.slice(0, 5);
  const details = products.map((p, i) => {
    const pt = p.text[lang];
    const href = `products/${p.id}/index.html`;
    return `<article class="detail${i % 2 ? " flip" : ""}">
      <a class="detail-img" href="${href}"><img class="art-svg" src="../assets/${p.photoBlue}" alt="${esc(pt.name)}" loading="lazy"><img class="art-photo" src="../assets/${p.photo}" alt="${esc(pt.name)}" loading="lazy"></a>
      <div class="detail-body">
        <p class="kicker">${esc(p.fits.join(" / "))}</p>
        <h3>${esc(pt.name)}</h3>
        ${pt.description.map((d) => `<p>${esc(d)}</p>`).join("")}
        <ul class="ticks">${p.features[lang].map((f) => `<li>${ICONS.check}${esc(f)}</li>`).join("")}</ul>
        <div class="detail-foot">
          <span class="price">${esc(money(p.price[cur], cur, lang))}</span>
          <a class="btn" href="${href}">${esc(h.seeProduct)} <span class="ar-s">${ICONS.arrow}</span><span class="ar-l">${ICONS.arrowLong}</span></a>
        </div>
      </div>
    </article>`;
  }).join("\n");
  const badges = t.badges.map(([a, b], i) => `<div class="badge">${badgeIcons[i]}<span>${esc(a)}${b ? `<br><small>${esc(b)}</small>` : ""}</span></div>`).join("");

  return layout({
    lang, slug: "", title: "", fullBleed: true,
    body: `
<section class="hero">
  <div class="wrap hero-in">
    <p class="kicker">Volvo 940 / 960</p>
    <h1><span class="n-only">${esc(t.hero.title)}</span><span class="b-only">${esc(h.heroBlue.title)}</span></h1>
    <p class="lead"><span class="n-only">${esc(t.hero.lead)}</span><span class="b-only">${esc(h.heroBlue.lead)}</span></p>
    <a class="btn btn-lg" href="#produkty">${esc(t.home.cta)} <span class="ar-s">${ICONS.arrow}</span><span class="ar-l">${ICONS.arrowLong}</span></a>
  </div>
</section>
<section id="produkty" class="wrap products">
  <h2 class="sr-only">${esc(t.home.productsTitle)}</h2>
  ${cards}
</section>
<section class="badges n-only"><div class="wrap badges-in">${badges}</div></section>
<section class="badges b-only"><div class="wrap badges-in">${badgesBlue}</div></section>

<section class="sec how b-only">
  <div class="wrap">
    <p class="kicker">${esc(h.howKicker)}</p>
    <h2>${esc(h.howTitle)}</h2>
    <ol class="steps">${h.how.map(([a, b], i) => `<li><span class="num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(a)}</h3><p>${esc(b)}</p></li>`).join("")}</ol>
  </div>
</section>

<section class="sec details b-only">
  <div class="wrap">
    <p class="kicker">${esc(h.detailsKicker)}</p>
    ${details}
  </div>
</section>

<section class="story">
  <div class="wrap story-in">
    <p class="kicker">${esc(config.shopName)}</p>
    <h2>${esc(t.story.title)}</h2>
    <p>${esc(t.story.text)}</p>
    <a class="btn btn-line" href="about/index.html">${esc(t.story.cta)} ${ICONS.arrowLong}</a>
  </div>
</section>

<section class="sec faq-sec b-only">
  <div class="wrap faq-in">
    <div>
      <p class="kicker">${esc(h.faqKicker)}</p>
      <h2>${esc(h.faqTitle)}</h2>
      <a class="more" href="faq/index.html">${esc(h.faqMore)} ${ICONS.arrowLong}</a>
    </div>
    <div class="faq-list">${faq.map(([q, a]) => `<details><summary>${esc(q)}${ICONS.chevron}</summary><p>${esc(a.join(" "))}</p></details>`).join("")}</div>
  </div>
</section>

<section class="cta-band b-only">
  <div class="wrap cta-in">
    <div><h2>${esc(h.ctaTitle)}</h2><p>${esc(h.ctaText)}</p></div>
    <a class="btn btn-lg" href="contact/index.html">${esc(h.ctaBtn)} <span class="ar-s">${ICONS.arrow}</span><span class="ar-l">${ICONS.arrowLong}</span></a>
  </div>
</section>`,
  });
}

function productPage(lang, p) {
  const t = i18n[lang].product;
  const pt = p.text[lang];
  const cur = mainCurrency(lang);
  const alt = cur === "PLN" ? "EUR" : "PLN";
  const specs = pt.specs.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${todo(v)}</td></tr>`).join("");
  const desc = pt.description.map((d) => `<p>${esc(d)}</p>`).join("");

  return layout({
    lang, slug: `products/${p.id}`, title: pt.name, description: pt.short,
    pageData: {
      t,
      product: { id: p.id, sku: p.sku, name: pt.name, price: p.price },
    },
    body: `
<p class="crumb"><a href="../../index.html">← ${esc(t.back)}</a></p>
<article class="product">
  <div class="img"><img class="art-svg" src="../../../assets/${p.photoBlue}" alt="${esc(pt.name)}"><img class="art-photo" src="../../../assets/${p.photo}" alt="${esc(pt.name)}"></div>
  <div>
    <span class="fits">${esc(t.fits)}: ${esc(p.fits.join(" · "))}</span>
    <h1 style="font-size:clamp(30px,4vw,44px)">${esc(pt.name)}</h1>
    <div class="big-price">${esc(money(p.price[cur], cur, lang))}</div>
    <div class="alt-price">${esc(money(p.price[alt], alt, lang))}</div>
    ${availability(p, lang)}
    ${desc}
    <h3 style="margin-top:24px">${esc(t.specs)}</h3>
    <table class="specs">${specs}<tr><th>SKU</th><td>${esc(p.sku)}</td></tr></table>

    <form class="buy" id="buy-form" novalidate>
      <h2>${esc(t.buyTitle)}</h2>
      <fieldset>
        <legend>${esc(t.shipTo)}</legend>
        <div class="seg">
          <label><input type="radio" name="region" value="PL" checked>${esc(t.poland)}</label>
          <label><input type="radio" name="region" value="ABROAD">${esc(t.abroad)}</label>
        </div>
      </fieldset>
      <div class="row" id="row-locker">
        <label class="label" for="locker">${esc(t.locker)}</label>
        <input type="text" id="locker" name="locker" autocomplete="off" autocapitalize="characters" maxlength="10" placeholder="WRO01M">
        <div class="hint">${esc(t.lockerHint)} · <a href="https://inpost.pl/znajdz-paczkomat" target="_blank" rel="noopener">${esc(t.lockerMap)}</a></div>
      </div>
      <div class="row" id="row-country" hidden>
        <label class="label" for="country">${esc(t.country)}</label>
        <select id="country" name="country"><option value="">${esc(t.chooseCountry)}</option></select>
      </div>
      <p class="note" id="note-customs" hidden>${esc(t.customs)}</p>
      <p class="note" id="note-world" hidden>${esc(t.worldwide)} <a href="../../contact/index.html">${esc(config.seller.email)}</a></p>
      <table class="summary" id="summary" hidden>
        <tr><td>${esc(t.productPrice)}</td><td id="sum-product"></td></tr>
        <tr><td>${esc(t.shippingPrice)}</td><td id="sum-shipping"></td></tr>
        <tr class="total"><td>${esc(t.total)}</td><td id="sum-total"></td></tr>
      </table>
      <p class="error" id="form-error" role="alert"></p>
      <button class="btn" id="buy-btn" type="submit">${esc(t.buy)}</button>
    </form>
  </div>
</article>`,
  });
}

function shippingPage(lang) {
  const sp = i18n[lang].shippingPage;
  const s = config.shipping;
  const rates = `<table class="specs" style="max-width:520px">
    <tr><th>InPost Paczkomat (PL)</th><td>${esc(money(s.PL.price, s.PL.currency, lang))}</td></tr>
    <tr><th>EU</th><td>${esc(money(s.EU.price, s.EU.currency, lang))}</td></tr>
    <tr><th>NO · CH · IS · LI</th><td>${esc(money(s.EUROPE.price, s.EUROPE.currency, lang))}</td></tr>
  </table>`;
  return layout({
    lang, slug: "shipping", title: sp.title,
    body: `<div class="prose"><h1>${esc(sp.title)}</h1>${rates}
      ${sp.sections.map(([h, p]) => `<h2>${esc(h)}</h2><p>${esc(p)}</p>`).join("")}</div>`,
  });
}

function contactPage(lang) {
  const c = i18n[lang].contact;
  const s = config.seller;
  return layout({
    lang, slug: "contact", title: c.title,
    body: `<div class="prose"><h1>${esc(c.title)}</h1><p>${esc(c.text)}</p>
      <table class="specs" style="max-width:520px">
        <tr><th>${esc(c.email)}</th><td><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></td></tr>
        <tr><th>${esc(c.phone)}</th><td>${todo(s.phone)}</td></tr>
      </table></div>`,
  });
}

function legalPage(lang, kind, slug, src = legal) {
  const doc = src[kind][lang] || src[kind].en;
  const fallback = !src[kind][lang] && i18n[lang].legalFallback;
  return layout({
    lang, slug, title: doc.title,
    body: `<div class="prose">
      ${fallback ? `<p class="note">${esc(fallback)}</p>` : ""}
      <h1>${esc(doc.title)}</h1>
      ${doc.sections.map(([h, ps]) => `<h2>${esc(h)}</h2>${ps.map((p) => `<p>${todo(fill(p, legalVars))}</p>`).join("")}`).join("")}
    </div>`,
  });
}

function demoCheckoutPage(lang) {
  const d = i18n[lang].demo;
  return layout({
    lang, slug: "checkout-demo", title: d.title,
    pageData: { t: d },
    body: `<div class="checkout" id="demo-checkout">
      <span class="badge-demo">DEMO</span>
      <h1 style="font-size:30px">${esc(d.title)}</h1>
      <p class="note">${esc(d.notice)}</p>
      <h3>${esc(d.summary)}</h3>
      <table class="summary" id="demo-lines"></table>
      <fieldset>
        <legend>${esc(d.method)}</legend>
        <div class="seg">
          <label><input type="radio" name="method" id="m-blik" value="blik" checked>${esc(d.blik)}</label>
          <label><input type="radio" name="method" id="m-card" value="card">${esc(d.card)}</label>
        </div>
      </fieldset>
      <div class="row" id="row-blik">
        <label class="label" for="blik-code">${esc(d.blikCode)}</label>
        <input type="text" id="blik-code" inputmode="numeric" maxlength="6" placeholder="123456">
      </div>
      <div class="actions">
        <button class="btn ghost" id="demo-cancel" type="button">${esc(d.cancel)}</button>
        <button class="btn" id="demo-pay" type="button">${esc(d.pay)}</button>
      </div>
    </div>`,
  });
}

const check = `<svg class="mark" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#2f6b3a"/><path d="M19 33l9 9 17-19" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const cross = `<svg class="mark" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#4a5058"/><path d="M22 22l20 20M42 22L22 42" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>`;

function successPage(lang) {
  const s = i18n[lang].success;
  return layout({
    lang, slug: "success", title: s.title,
    body: `<div class="status">${check}<h1 style="font-size:34px">${esc(s.title)}</h1>
      <p>${esc(s.text)}</p><div class="order-no" id="order-no"></div><p>${esc(s.next)}</p>
      <a class="btn ghost" href="../index.html">${esc(i18n[lang].product.back)}</a></div>`,
  });
}

function cancelPage(lang) {
  const c = i18n[lang].cancel;
  return layout({
    lang, slug: "cancel", title: c.title,
    body: `<div class="status">${cross}<h1 style="font-size:34px">${esc(c.title)}</h1><p>${esc(c.text)}</p>
      <a class="btn" href="../index.html">${esc(i18n[lang].product.back)}</a></div>`,
  });
}

// strona główna: wybór języka wg przeglądarki
const rootIndex = `<!doctype html>
<html><head><meta charset="utf-8"><title>${esc(config.shopName)}</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>
  var langs = ${json(LANGS)};
  var pref = (navigator.languages || [navigator.language || ""]).map(function (l) { return l.slice(0, 2).toLowerCase(); });
  var lang = pref.find(function (l) { return langs.indexOf(l) !== -1; }) || ${json(config.defaultLanguage)};
  location.replace(lang + "/index.html");
</script></head>
<body>${LANGS.map((l) => `<a href="${l}/index.html">${i18n[l].langName}</a>`).join(" · ")}</body></html>`;

// ---------- build ----------
async function write(path, content) {
  const full = join(OUT, path);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, content);
}

async function build() {
  await rm(OUT, { recursive: true, force: true });
  await cp(join(ROOT, "src/assets"), join(OUT, "assets"), { recursive: true });

  const urls = [];
  for (const lang of LANGS) {
    const pages = [
      ["", homePage(lang)],
      ["shipping", shippingPage(lang)],
      ["contact", contactPage(lang)],
      ["terms", legalPage(lang, "terms", "terms")],
      ["privacy", legalPage(lang, "privacy", "privacy")],
      ["about", legalPage(lang, "about", "about", contentPages)],
      ["install", legalPage(lang, "install", "install", contentPages)],
      ["faq", legalPage(lang, "faq", "faq", contentPages)],
      ["checkout-demo", demoCheckoutPage(lang)],
      ["success", successPage(lang)],
      ["cancel", cancelPage(lang)],
      ...products.map((p) => [`products/${p.id}`, productPage(lang, p)]),
    ];
    for (const [slug, html] of pages) {
      await write(pagePath(lang, slug), html);
      if (!["checkout-demo", "success", "cancel"].includes(slug))
        urls.push(`${config.domain}/${pagePath(lang, slug).replace(/index\.html$/, "")}`);
    }
  }
  await write("index.html", rootIndex);
  await write("404.html", rootIndex);
  await write("robots.txt", `User-agent: *\nDisallow: /*/checkout-demo/\nSitemap: ${config.domain}/sitemap.xml\n`);
  await write("sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n") + `\n</urlset>\n`);
  // Cloudflare Pages: nagłówki bezpieczeństwa
  await write(".nojekyll", "");
  await write("_headers", `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: DENY\n`);

  console.log(`Zbudowano ${urls.length} stron + checkout/sukces/anulowanie -> dist/ (płatności: ${config.payments.provider})`);
}

// ---------- prosty serwer do podglądu ----------
const MIME = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".xml": "application/xml", ".txt": "text/plain" };
function serve(port = 8080) {
  createServer(async (req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p.endsWith("/")) p += "index.html";
    const file = join(OUT, p);
    try {
      if ((await stat(file)).isDirectory()) throw 0;
      res.writeHead(200, { "Content-Type": MIME[extname(file)] || "application/octet-stream" });
      res.end(await readFile(file));
    } catch {
      res.writeHead(404, { "Content-Type": MIME[".html"] });
      res.end(await readFile(join(OUT, "404.html")));
    }
  }).listen(port, () => console.log(`Podgląd: http://localhost:${port}`));
}

await build();
if (process.argv[2] === "serve") serve();
