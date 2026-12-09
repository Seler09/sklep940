// =============================================================
//  KONFIGURACJA SKLEPU
//  Wszystko oznaczone TODO to wartości tymczasowe (dummy).
// =============================================================

export const config = {
  // TODO: nazwa i domena sklepu – do wymyślenia
  // UWAGA: „Volvo” w nazwie to znak towarowy Volvo – przed startem lepiej wymyślić własną nazwę.
  shopName: "Volvo Classic",
  tagline: "OEM+ Upgrades",         // motyw grafitowy
  taglineBlue: "Upgrade your classic", // motyw niebieski
  domain: "https://seler09.github.io/sklep940",

  // TODO: dane sprzedawcy (wymagane w regulaminie i przez Stripe)
  seller: {
    name: "[Imię i nazwisko]",
    address: "[ulica, kod, miasto]",
    email: "kontakt@sklep940.example",
    phone: "[+48 000 000 000]",
    form: "działalność nierejestrowana", // art. 5 Prawa przedsiębiorców
  },

  languages: ["pl", "en", "de", "sv"],

  // Motyw domyślny: "blue" (granat + niebieski) albo "noir" (grafit).
  // Klient może przełączyć przyciskiem w nagłówku – wybór jest zapamiętywany.
  defaultTheme: "noir",
  defaultLanguage: "pl",

  // ---------------------------------------------------------
  //  PŁATNOŚCI
  //  provider: "dummy"              -> udawany checkout (teraz)
  //            "stripePaymentLinks" -> przekierowanie do Stripe
  // ---------------------------------------------------------
  payments: {
    provider: "dummy",
    stripePaymentLinks: {
      // TODO: wkleić linki z Stripe Dashboard -> Payment Links.
      // Osobny link na produkt i strefę wysyłki (patrz README).
      links: {
        "tunnel-frame": { PL: "", EU: "", EUROPE: "" },
        "round-clock": { PL: "", EU: "", EUROPE: "" },
      },
    },
  },

  // ---------------------------------------------------------
  //  WYSYŁKA – TODO: ceny do ustalenia po zważeniu paczek
  // ---------------------------------------------------------
  shipping: {
    PL: {
      currency: "PLN",
      price: 19.99,
      carrier: "InPost Paczkomat",
      requiresLocker: true,
      countries: ["PL"],
    },
    EU: {
      currency: "EUR",
      price: 16,
      carrier: "DHL / Poczta Polska",
      countries: [
        "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE",
        "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PT", "RO",
        "SK", "SI", "ES", "SE",
      ],
    },
    EUROPE: {
      currency: "EUR",
      price: 25,
      carrier: "DHL",
      customsNote: true, // cło i podatki płaci odbiorca
      countries: ["NO", "CH", "IS", "LI"],
    },
    // Reszta świata (UK, USA, ...) – tylko na zapytanie mailem
  },
};
