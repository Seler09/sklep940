// =============================================================
//  STRONY TREŚCIOWE: O nas, Montaż, FAQ (PL i EN; DE/SV pokazują EN)
//  TODO – „O nas” i „Montaż” to szkice do uzupełnienia przez brata.
// =============================================================

export const pages = {
  about: {
    pl: {
      title: "O nas",
      sections: [
        ["Kim jesteśmy", ["TODO: kilka zdań od brata – kim jest, jakie Volvo ma, od kiedy jeździ 940."]],
        ["Skąd pomysł", ["TODO: dlaczego zaprojektował ramkę i zegar – czego brakowało w oryginale."]],
        ["Jak powstają produkty", [
          "Każdy element jest projektowany od zera i sprawdzany na prawdziwym aucie. Części drukujemy w 3D, elektronikę składamy ręcznie, a oprogramowanie zegara piszemy sami.",
          "Robimy małe serie i na zamówienie – dzięki temu możemy szybko poprawiać projekt na podstawie uwag klientów.",
        ]],
      ],
    },
    en: {
      title: "About us",
      sections: [
        ["Who we are", ["TODO: a few words about the maker, his Volvo and how long he has driven a 940."]],
        ["Why we started", ["TODO: why he designed the frame and the clock – what the original was missing."]],
        ["How the products are made", [
          "Every part is designed from scratch and test-fitted on a real car. Parts are 3D printed, the electronics are hand-assembled and the clock firmware is our own.",
          "We make small batches and build to order, so we can quickly improve the design based on customer feedback.",
        ]],
      ],
    },
  },

  install: {
    pl: {
      title: "Montaż",
      sections: [
        ["Ramka tunelu środkowego", [
          "1. TODO: zdjąć oryginalną ramkę (gdzie są zaczepy).",
          "2. TODO: przełożyć przełączniki do nowej ramki.",
          "3. TODO: wcisnąć ramkę na miejsce.",
        ]],
        ["Zegar", [
          "1. Odłącz akumulator przed montażem.",
          "2. TODO: wyjąć oryginalny zegar (jak dostać się do zegara w 940/960).",
          "3. TODO: podłączyć wtyczkę – opis złącza i przewodów.",
          "4. TODO: ustawienie godziny.",
        ]],
        ["Pomoc", ["Jeśli coś nie pasuje albo nie działa – napisz, pomożemy. Instrukcja PDF jest dołączona do każdej paczki."]],
      ],
    },
    en: {
      title: "Fitting",
      sections: [
        ["Center tunnel frame", [
          "1. TODO: remove the original frame (where the clips are).",
          "2. TODO: move the switches to the new frame.",
          "3. TODO: press the frame into place.",
        ]],
        ["Clock", [
          "1. Disconnect the battery before fitting.",
          "2. TODO: remove the original clock (how to reach it in the 940/960).",
          "3. TODO: connect the plug – connector and wiring.",
          "4. TODO: setting the time.",
        ]],
        ["Help", ["If something doesn't fit or work – write to us and we'll help. A PDF guide is included in every parcel."]],
      ],
    },
  },

  faq: {
    pl: {
      title: "FAQ",
      sections: [
        ["Czy pasuje do mojego auta?", ["Ramka pasuje do Volvo 940, zegar do 940 i 960. Jeśli masz wątpliwości co do rocznika lub wersji – napisz, zanim zamówisz."]],
        ["Jak szybko wysyłacie?", ["Ramkę zwykle w ciągu kilku dni roboczych. Zegar robimy na zamówienie – czas realizacji jest podany przy produkcie."]],
        ["Jak mogę zapłacić?", ["W Polsce BLIK-iem lub kartą, za granicą kartą oraz Apple Pay / Google Pay. Płatności obsługuje Stripe."]],
        ["Wysyłacie za granicę?", ["Tak – do UE, Norwegii, Szwajcarii i Islandii. Do innych krajów na zapytanie. Poza UE cło płaci odbiorca."]],
        ["Czy mogę zwrócić produkt?", ["Tak, w ciągu 14 dni od otrzymania. Koszt odesłania pokrywa kupujący, a produkt zamontowany lub noszący ślady użytkowania może mieć pomniejszony zwrot."]],
        ["Czy montaż jest trudny?", ["Nie – bez wiercenia i przeróbek. Instrukcję znajdziesz w zakładce Montaż i w paczce."]],
      ],
    },
    en: {
      title: "FAQ",
      sections: [
        ["Will it fit my car?", ["The frame fits the Volvo 940, the clock fits the 940 and 960. Not sure about your model year or version? Write to us before ordering."]],
        ["How fast do you ship?", ["The frame usually ships within a few business days. The clock is made to order – the lead time is shown on the product page."]],
        ["How can I pay?", ["By card, Apple Pay or Google Pay (BLIK in Poland). Payments are processed by Stripe."]],
        ["Do you ship abroad?", ["Yes – to the EU, Norway, Switzerland and Iceland. Other countries on request. Outside the EU, duties are paid by the recipient."]],
        ["Can I return a product?", ["Yes, within 14 days of receipt. Return shipping is paid by the buyer, and the refund may be reduced if the product was installed or shows wear."]],
        ["Is fitting difficult?", ["No – no drilling or modifications. See the Fitting page and the guide in the parcel."]],
      ],
    },
  },
};
