/* =============================================================
 *  LOGIKA STRONY: formularz zamówienia, checkout demo, sukces
 *  Dane strony: window.SHOP_PAGE = { lang, root, t, product? }
 * ============================================================= */
(function () {
  "use strict";
  var cfg = window.SHOP_CONFIG;
  var page = window.SHOP_PAGE;
  var LOCALES = { pl: "pl-PL", en: "en-GB", de: "de-DE", sv: "sv-SE" };
  var locale = LOCALES[page.lang] || "en-GB";

  function money(value, currency) {
    return new Intl.NumberFormat(locale, { style: "currency", currency: currency }).format(value);
  }
  function $(sel, el) { return (el || document).querySelector(sel); }
  // sessionStorage z zapasem na window.name (gdy przeglądarka blokuje storage)
  var store = {
    get: function (k) {
      try { return sessionStorage.getItem(k); } catch (e) {
        try { return JSON.parse(window.name || "{}")[k] || null; } catch (e2) { return null; }
      }
    },
    set: function (k, v) {
      try { sessionStorage.setItem(k, v); } catch (e) {
        var o = {}; try { o = JSON.parse(window.name || "{}"); } catch (e2) {}
        o[k] = v; window.name = JSON.stringify(o);
      }
    },
    remove: function (k) {
      try { sessionStorage.removeItem(k); } catch (e) {
        var o = {}; try { o = JSON.parse(window.name || "{}"); } catch (e2) {}
        delete o[k]; window.name = JSON.stringify(o);
      }
    },
  };
  window.ShopStore = store;
  function zoneOf(country) {
    for (var z in cfg.shipping) {
      if (cfg.shipping[z].countries.indexOf(country) !== -1) return z;
    }
    return null;
  }
  function newRef() {
    var d = new Date();
    var ymd = d.getFullYear().toString().slice(2) +
      String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
    return "Z" + ymd + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  }

  // -----------------------------------------------------------
  //  Strona produktu – formularz zamówienia
  // -----------------------------------------------------------
  function initBuyForm() {
    var form = $("#buy-form");
    if (!form) return;
    var t = page.t;
    var product = page.product;
    var countrySel = $("#country", form);
    var regionNames = new Intl.DisplayNames([locale], { type: "region" });

    // lista krajów: strefy EU + EUROPE, posortowane wg nazwy w języku strony
    var codes = [];
    ["EU", "EUROPE"].forEach(function (z) { codes = codes.concat(cfg.shipping[z].countries); });
    codes
      .map(function (c) { return { code: c, name: regionNames.of(c) }; })
      .sort(function (a, b) { return a.name.localeCompare(b.name, locale); })
      .forEach(function (c) {
        var o = document.createElement("option");
        o.value = c.code; o.textContent = c.name;
        countrySel.appendChild(o);
      });
    var other = document.createElement("option");
    other.value = "OTHER"; other.textContent = t.otherCountry;
    countrySel.appendChild(other);

    function state() {
      var region = form.region.value; // "PL" | "ABROAD"
      var country = region === "PL" ? "PL" : countrySel.value;
      var zone = region === "PL" ? "PL" : zoneOf(country);
      return { region: region, country: country, zone: zone };
    }

    function render() {
      var s = state();
      $("#row-locker").hidden = s.region !== "PL";
      $("#row-country").hidden = s.region === "PL";
      $("#note-customs").hidden = !(s.zone && cfg.shipping[s.zone].customsNote);
      $("#note-world").hidden = s.country !== "OTHER";
      $("#form-error").textContent = "";

      var sum = $("#summary");
      var btn = $("#buy-btn");
      if (!s.zone) {
        sum.hidden = true;
        btn.disabled = s.country === "OTHER";
        return;
      }
      var ship = cfg.shipping[s.zone];
      var price = product.price[ship.currency];
      $("#sum-product").textContent = money(price, ship.currency);
      $("#sum-shipping").textContent = money(ship.price, ship.currency) + " · " + ship.carrier;
      $("#sum-total").textContent = money(price + ship.price, ship.currency);
      sum.hidden = false;
      btn.disabled = false;
    }

    form.addEventListener("change", render);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var s = state();
      var err = $("#form-error");
      var locker = "";
      if (s.region === "PL") {
        locker = form.locker.value.trim().toUpperCase();
        if (!/^[A-Z]{3}[0-9]{2,3}[A-Z0-9]{0,4}$/.test(locker)) { err.textContent = t.errLocker; form.locker.focus(); return; }
      } else if (!s.zone) {
        err.textContent = t.errCountry; return;
      }
      var ship = cfg.shipping[s.zone];
      var price = product.price[ship.currency];
      var order = {
        ref: newRef(),
        productId: product.id,
        sku: product.sku,
        name: product.name,
        lang: page.lang,
        zone: s.zone,
        country: s.country,
        locker: locker,
        currency: ship.currency,
        productPrice: price,
        shippingPrice: ship.price,
        total: price + ship.price,
        createdAt: new Date().toISOString(),
      };
      try {
        window.Payments.checkout(order, { root: page.root });
      } catch (ex) {
        console.error(ex);
        err.textContent = t.errPayment;
      }
    });

    if (page.lang !== "pl") form.region.value = "ABROAD";
    render();
  }

  // -----------------------------------------------------------
  //  Checkout demo – udaje stronę płatności
  // -----------------------------------------------------------
  function initDemoCheckout() {
    var box = $("#demo-checkout");
    if (!box) return;
    var t = page.t;
    var raw = store.get("shop.pendingOrder");
    if (!raw) { box.innerHTML = "<p>" + t.empty + "</p>"; return; }
    var o = JSON.parse(raw);
    var regionNames = new Intl.DisplayNames([locale], { type: "region" });

    $("#demo-lines").innerHTML =
      "<tr><td>" + o.name + "</td><td>" + money(o.productPrice, o.currency) + "</td></tr>" +
      "<tr><td>" + (o.locker ? "InPost · " + o.locker : regionNames.of(o.country)) + "</td><td>" +
      money(o.shippingPrice, o.currency) + "</td></tr>" +
      "<tr class=\"total\"><td></td><td>" + money(o.total, o.currency) + "</td></tr>";

    // BLIK tylko dla płatności w PLN
    var blikOpt = $("#m-blik");
    if (o.currency !== "PLN") { blikOpt.closest("label").hidden = true; $("#m-card").checked = true; }

    function renderMethod() {
      var blik = $("#m-blik").checked;
      $("#row-blik").hidden = !blik;
    }
    box.addEventListener("change", renderMethod);
    renderMethod();

    $("#demo-pay").addEventListener("click", function () {
      var btn = this;
      if ($("#m-blik").checked && !/^\d{6}$/.test($("#blik-code").value)) { $("#blik-code").focus(); return; }
      btn.disabled = true;
      btn.textContent = "…";
      setTimeout(function () {
        store.remove("shop.pendingOrder");
        store.set("shop.lastOrder", JSON.stringify(o));
        location.href = "../success/index.html?order=" + encodeURIComponent(o.ref);
      }, 900);
    });
    $("#demo-cancel").addEventListener("click", function () {
      store.remove("shop.pendingOrder");
      location.href = "../cancel/index.html";
    });
  }

  // -----------------------------------------------------------
  //  Strona sukcesu – numer zamówienia z ?order=
  // -----------------------------------------------------------
  function initSuccess() {
    var el = $("#order-no");
    if (!el) return;
    var ref = new URLSearchParams(location.search).get("order");
    el.textContent = ref || "—";
  }

  // -----------------------------------------------------------
  //  Przełącznik motywu (blue / noir), zapamiętany w localStorage
  // -----------------------------------------------------------
  function initThemeToggle() {
    var btns = document.querySelectorAll(".theme-toggle");
    if (!btns.length) return;
    var html = document.documentElement;
    function label() {
      var next = html.dataset.theme === "noir" ? "blue" : "noir";
      btns.forEach(function (b) {
        b.title = b.getAttribute("data-label-" + next);
        b.setAttribute("aria-pressed", html.dataset.theme === "noir" ? "true" : "false");
      });
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        html.dataset.theme = html.dataset.theme === "noir" ? "blue" : "noir";
        try { localStorage.setItem("shop.theme", html.dataset.theme); } catch (e) {}
        label();
      });
    });
    label();
  }

  // -----------------------------------------------------------
  //  Nagłówek: menu Produkty, menu mobilne, wyszukiwarka
  // -----------------------------------------------------------
  function initHeader() {
    var header = $(".site-header");
    if (!header) return;
    var dd = $(".dd", header), ddBtn = $(".dd-btn", header);
    var burger = $(".burger", header), nav = $("#site-nav");
    var sBtn = $(".search-btn", header), pop = $(".search-pop", header);
    var input = $(".search-input", header), list = $(".search-results", header);

    function closeDd() { dd.classList.remove("open"); ddBtn.setAttribute("aria-expanded", "false"); }
    ddBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !dd.classList.contains("open");
      dd.classList.toggle("open", open);
      ddBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    burger.addEventListener("click", function () {
      var open = !nav.classList.contains("open");
      nav.style.setProperty("--hdr", Math.round(header.getBoundingClientRect().bottom) + "px");
      nav.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && nav.classList.contains("open")) burger.click();
    });

    function render() {
      var q = input.value.trim().toLowerCase();
      var items = (page.search || []).filter(function (p) {
        return !q || (p.name + " " + p.short).toLowerCase().indexOf(q) !== -1;
      });
      list.innerHTML = "";
      if (!items.length) {
        var li = document.createElement("li"); li.className = "none";
        li.textContent = page.lang === "pl" ? "Brak wyników" : "No results";
        list.appendChild(li); return;
      }
      items.forEach(function (p) {
        var li = document.createElement("li"), a = document.createElement("a");
        a.href = p.href; a.textContent = p.name;
        var sm = document.createElement("small"); sm.textContent = p.short;
        a.appendChild(sm); li.appendChild(a); list.appendChild(li);
      });
    }
    sBtn.addEventListener("click", function () {
      var open = pop.hidden;
      pop.hidden = !open;
      sBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) { render(); input.focus(); }
    });
    input.addEventListener("input", render);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { var a = $("a", list); if (a) location.href = a.href; }
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".dd")) closeDd();
      if (!pop.hidden && !e.target.closest(".search-pop") && !e.target.closest(".search-btn")) { pop.hidden = true; sBtn.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      closeDd();
      if (!pop.hidden) { pop.hidden = true; sBtn.focus(); }
      if (nav.classList.contains("open")) burger.click();
    });
  }

  initHeader();
  initThemeToggle();
  initBuyForm();
  initDemoCheckout();
  initSuccess();
})();
