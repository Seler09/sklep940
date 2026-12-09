/* =============================================================
 *  MODUŁ PŁATNOŚCI
 *  Każdy dostawca ma tę samą metodę: checkout(order, ctx).
 *  Który jest używany – decyduje config.payments.provider.
 *
 *  order = {
 *    ref, productId, sku, name, lang, zone, country, locker,
 *    currency, productPrice, shippingPrice, total, createdAt
 *  }
 *  ctx = { root }  – ścieżka względna do katalogu głównego strony
 * ============================================================= */
(function () {
  "use strict";
  var cfg = window.SHOP_CONFIG;

  var providers = {
    // ---------------------------------------------------------
    // DUMMY – udawana płatność, nic nie jest pobierane.
    // Zamówienie trafia do sessionStorage, a klient na stronę
    // /{lang}/checkout-demo/, która udaje BLIK / kartę.
    // ---------------------------------------------------------
    dummy: {
      checkout: function (order, ctx) {
        window.ShopStore.set("shop.pendingOrder", JSON.stringify(order));
        location.href = ctx.root + order.lang + "/checkout-demo/index.html";
      },
    },

    // ---------------------------------------------------------
    // STRIPE PAYMENT LINKS – bez backendu.
    // Link na produkt i strefę wysyłki ustawiasz w config.mjs.
    // Ceny i wysyłka są zdefiniowane w samym Payment Linku
    // w Stripe – trzymaj je zgodne z products.mjs/config.mjs.
    // Kod Paczkomatu przekazujemy w client_reference_id,
    // więc zobaczysz go przy płatności w Stripe Dashboard.
    // ---------------------------------------------------------
    stripePaymentLinks: {
      checkout: function (order) {
        var links = cfg.payments.stripePaymentLinks.links;
        var url = links[order.productId] && links[order.productId][order.zone];
        if (!url) throw new Error("Brak linku Stripe dla " + order.productId + "/" + order.zone);
        var u = new URL(url);
        u.searchParams.set("locale", order.lang);
        // dozwolone: litery, cyfry, "-" i "_", max 200 znaków
        var ref = [order.ref, order.zone, order.locker || order.country]
          .join("_")
          .replace(/[^A-Za-z0-9_-]/g, "");
        u.searchParams.set("client_reference_id", ref);
        location.href = u.toString();
      },
    },
  };

  window.Payments = {
    providers: providers,
    checkout: function (order, ctx) {
      var p = providers[cfg.payments.provider];
      if (!p) throw new Error("Nieznany dostawca płatności: " + cfg.payments.provider);
      return p.checkout(order, ctx);
    },
  };
})();
