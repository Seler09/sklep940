// =============================================================
//  PRODUKTY
//  price.PLN – cena dla Polski, price.EUR – cena dla zagranicy
//  availability: "in_stock" | "made_to_order"
// =============================================================

export const products = [
  {
    id: "tunnel-frame",
    sku: "940-TF-01",
    price: { PLN: 400, EUR: 95 },
    availability: "in_stock",
    shipDays: 3,
    image: "img/tunnel-frame.svg", // grafika (motyw niebieski)
    photoBlue: "img/tunnel-frame-blue.jpg", // TODO: zdjęcie z makiety
    photo: "img/tunnel-frame.jpg", // TODO: zdjęcie z makiety – podmienić na prawdziwe
    fits: ["Volvo 940"],
    features: {
      pl: ["Pasuje bez przeróbek", "Odporna na temperaturę", "Montaż w kilka minut"],
      en: ["Fits without modifications", "Heat-resistant material", "Installs in minutes"],
      de: ["Passt ohne Umbau", "Hitzebeständiges Material", "Montage in Minuten"],
      sv: ["Passar utan ombyggnad", "Värmetåligt material", "Monteras på några minuter"],
    },
    text: {
      pl: {
        name: "Ramka tunelu środkowego",
        short: "Ramka do tunelu środkowego Volvo 940, drukowana w 3D.",
        description: [
          "Ramka zaprojektowana od zera pod tunel środkowy Volvo 940. Pasuje w miejsce oryginalnego elementu, bez wiercenia i bez przeróbek.",
          "Drukowana w 3D z wytrzymałego tworzywa odpornego na temperaturę we wnętrzu auta latem.",
        ],
        specs: [
          ["Materiał", "TODO: np. ASA / PETG"],
          ["Kolor", "Czarny mat"],
          ["Montaż", "Na wcisk / oryginalne mocowania"],
          ["W zestawie", "Ramka, instrukcja montażu"],
        ],
      },
      en: {
        name: "Center tunnel frame",
        short: "3D-printed center tunnel frame for the Volvo 940.",
        description: [
          "A frame designed from scratch for the Volvo 940 center tunnel. Fits in place of the original part, no drilling or modifications.",
          "3D printed from a durable material that handles summer cabin temperatures.",
        ],
        specs: [
          ["Material", "TODO: e.g. ASA / PETG"],
          ["Colour", "Matte black"],
          ["Fitting", "Press-fit / original mounting points"],
          ["Included", "Frame, fitting instructions"],
        ],
      },
      de: {
        name: "Mitteltunnel-Rahmen",
        short: "3D-gedruckter Mitteltunnel-Rahmen für den Volvo 940.",
        description: [
          "Ein von Grund auf neu konstruierter Rahmen für den Mitteltunnel des Volvo 940. Ersetzt das Originalteil – ohne Bohren, ohne Umbau.",
          "3D-gedruckt aus robustem Material, das auch sommerliche Innenraumtemperaturen aushält.",
        ],
        specs: [
          ["Material", "TODO: z. B. ASA / PETG"],
          ["Farbe", "Schwarz matt"],
          ["Montage", "Klemmbar / Originalbefestigung"],
          ["Lieferumfang", "Rahmen, Montageanleitung"],
        ],
      },
      sv: {
        name: "Ram till mittkonsolen",
        short: "3D-printad ram till mittkonsolen i Volvo 940.",
        description: [
          "En ram konstruerad från grunden för mittkonsolen i Volvo 940. Ersätter originaldelen utan borrning eller ombyggnad.",
          "3D-printad i ett tåligt material som klarar sommarvärmen i kupén.",
        ],
        specs: [
          ["Material", "TODO: t.ex. ASA / PETG"],
          ["Färg", "Mattsvart"],
          ["Montering", "Snäpps fast / originalfästen"],
          ["Ingår", "Ram, monteringsanvisning"],
        ],
      },
    },
  },
  {
    id: "round-clock",
    sku: "940-RC-01",
    price: { PLN: 590, EUR: 139 }, // TODO: cena do ustalenia
    availability: "made_to_order",
    shipDays: 14,
    image: "img/round-clock.svg", // grafika (motyw niebieski)
    photoBlue: "img/round-clock-blue.jpg", // TODO: zdjęcie z makiety
    photo: "img/round-clock.jpg", // TODO: zdjęcie z makiety (zegar cyfrowy!) – podmienić na prawdziwe
    fits: ["Volvo 940", "Volvo 960"],
    features: {
      pl: ["Czytelna tarcza", "W miejsce oryginalnego zegara", "Zasilanie z instalacji 12 V"],
      en: ["Clear, readable dial", "Replaces the original clock", "Powered from the 12 V system"],
      de: ["Gut ablesbares Zifferblatt", "Ersetzt die Originaluhr", "Versorgung über 12-V-Bordnetz"],
      sv: ["Tydlig urtavla", "Ersätter originalklockan", "Matas från bilens 12 V"],
    },
    text: {
      pl: {
        name: "Okrągły zegar",
        short: "Okrągły zegar w miejsce standardowego zegara Volvo 940/960.",
        description: [
          "Elektroniczny okrągły zegar montowany w miejsce fabrycznego zegara. Obudowa drukowana w 3D, elektronika składana ręcznie, oprogramowanie własne.",
          "Wykonywany na zamówienie – czas realizacji podany niżej.",
        ],
        specs: [
          ["Zasilanie", "Instalacja auta, 12 V"],
          ["Montaż", "W miejsce oryginalnego zegara, wtyczka TODO"],
          ["Podświetlenie", "TODO"],
          ["W zestawie", "Zegar, instrukcja montażu"],
        ],
      },
      en: {
        name: "Round clock",
        short: "Round clock replacing the stock clock in the Volvo 940/960.",
        description: [
          "An electronic round clock that fits in place of the factory clock. 3D-printed housing, hand-assembled electronics, in-house firmware.",
          "Made to order – lead time shown below.",
        ],
        specs: [
          ["Power", "Vehicle 12 V supply"],
          ["Fitting", "Replaces the original clock, connector TODO"],
          ["Backlight", "TODO"],
          ["Included", "Clock, fitting instructions"],
        ],
      },
      de: {
        name: "Runde Uhr",
        short: "Runde Uhr als Ersatz für die Serienuhr im Volvo 940/960.",
        description: [
          "Elektronische runde Uhr, die an die Stelle der Werksuhr kommt. 3D-gedrucktes Gehäuse, handmontierte Elektronik, eigene Firmware.",
          "Wird auf Bestellung gefertigt – Lieferzeit siehe unten.",
        ],
        specs: [
          ["Stromversorgung", "Bordnetz 12 V"],
          ["Montage", "Anstelle der Originaluhr, Stecker TODO"],
          ["Beleuchtung", "TODO"],
          ["Lieferumfang", "Uhr, Montageanleitung"],
        ],
      },
      sv: {
        name: "Rund klocka",
        short: "Rund klocka som ersätter originalklockan i Volvo 940/960.",
        description: [
          "Elektronisk rund klocka som monteras i stället för fabriksklockan. 3D-printat hölje, handmonterad elektronik, egen mjukvara.",
          "Tillverkas på beställning – leveranstid anges nedan.",
        ],
        specs: [
          ["Ström", "Bilens 12 V"],
          ["Montering", "I stället för originalklockan, kontakt TODO"],
          ["Belysning", "TODO"],
          ["Ingår", "Klocka, monteringsanvisning"],
        ],
      },
    },
  },
];
