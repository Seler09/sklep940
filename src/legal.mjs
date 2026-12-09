// =============================================================
//  REGULAMIN I POLITYKA PRYWATNOŚCI – SZKIC DO WERYFIKACJI
//  To nie jest porada prawna. Przed startem warto, żeby
//  przejrzał to ktoś znający prawo konsumenckie.
//  {name} {address} {email} {phone} {shop} {domain} – z config
// =============================================================

export const legal = {
  terms: {
    pl: {
      title: "Regulamin sklepu",
      sections: [
        ["§1 Sprzedawca", [
          "Sklep internetowy {shop} ({domain}) prowadzi {name}, {address}, e-mail: {email}, tel.: {phone}, w ramach działalności nierejestrowanej (art. 5 ustawy Prawo przedsiębiorców).",
        ]],
        ["§2 Produkty i ceny", [
          "Ceny podane są w złotych polskich (dla dostaw do Polski) lub w euro (dla dostaw za granicę) i są cenami końcowymi. Sprzedawca nie jest czynnym podatnikiem VAT.",
          "Koszt dostawy jest pokazywany przed złożeniem zamówienia.",
          "Część produktów wykonywana jest na zamówienie – czas realizacji podany jest przy produkcie.",
        ]],
        ["§3 Zamówienie i płatność", [
          "Umowa zostaje zawarta z chwilą opłacenia zamówienia. Płatności obsługuje zewnętrzny operator płatności (Stripe). Dostępne metody: BLIK (Polska), karty płatnicze, Apple Pay / Google Pay.",
          "Potwierdzenie zamówienia wysyłane jest na adres e-mail podany przy płatności.",
        ]],
        ["§4 Dostawa", [
          "Na terenie Polski dostawa realizowana jest wyłącznie do Paczkomatów InPost. Za granicę – firmą kurierską lub pocztą.",
          "Przy dostawach poza Unię Europejską cło i podatki importowe pokrywa odbiorca.",
        ]],
        ["§5 Prawo odstąpienia od umowy", [
          "Konsument (oraz przedsiębiorca na prawach konsumenta) może odstąpić od umowy w terminie 14 dni od otrzymania towaru, bez podawania przyczyny, wysyłając oświadczenie na adres {email}.",
          "Sprzedawca zwraca cenę towaru oraz koszt najtańszej oferowanej dostawy w ciągu 14 dni od otrzymania oświadczenia, przy czym może wstrzymać zwrot do chwili otrzymania towaru.",
          "Bezpośredni koszt odesłania towaru ponosi kupujący.",
          "Kupujący odpowiada za zmniejszenie wartości towaru wynikające z korzystania z niego w sposób wykraczający poza konieczny do stwierdzenia jego charakteru, cech i funkcjonowania (np. montaż w samochodzie, ślady użytkowania).",
          "TODO: jeśli wprowadzicie wersje personalizowane (np. kolor wg wyboru klienta), dopisać wyjątek z art. 38 ust. 1 pkt 3 ustawy o prawach konsumenta dla tych wersji.",
        ]],
        ["§6 Reklamacje", [
          "Sprzedawca odpowiada za zgodność towaru z umową na zasadach ustawy o prawach konsumenta. Reklamację można złożyć mailowo na {email}. Odpowiedź udzielana jest w ciągu 14 dni.",
        ]],
        ["§7 Montaż", [
          "Produkty należy montować zgodnie z dołączoną instrukcją. Montaż elementów elektrycznych zaleca się powierzyć osobie z odpowiednią wiedzą.",
        ]],
        ["§8 Postanowienia końcowe", [
          "Konsument może skorzystać z pozasądowych sposobów rozpatrywania reklamacji, np. przez miejskiego lub powiatowego rzecznika konsumentów.",
          "W sprawach nieuregulowanych stosuje się przepisy prawa polskiego, z zastrzeżeniem przepisów chroniących konsumenta w kraju jego zamieszkania.",
        ]],
      ],
    },
    en: {
      title: "Terms of sale",
      sections: [
        ["1. Seller", [
          "The online shop {shop} ({domain}) is run by {name}, {address}, email: {email}, phone: {phone}, as an unregistered small-scale activity under Polish law.",
        ]],
        ["2. Products and prices", [
          "Prices are shown in PLN (deliveries in Poland) or EUR (deliveries abroad) and are final prices. The seller is not VAT-registered.",
          "Shipping costs are shown before the order is placed.",
          "Some products are made to order – the lead time is shown on each product.",
        ]],
        ["3. Ordering and payment", [
          "The contract is concluded when the order is paid. Payments are processed by an external payment provider (Stripe).",
          "An order confirmation is sent to the email address given at checkout.",
        ]],
        ["4. Delivery", [
          "In Poland, delivery is to InPost parcel lockers only. Abroad, by courier or post.",
          "For deliveries outside the European Union, customs duties and import taxes are paid by the recipient.",
        ]],
        ["5. Right of withdrawal", [
          "Consumers may withdraw from the contract within 14 days of receiving the goods, without giving a reason, by sending a statement to {email}.",
          "The seller refunds the price and the cost of the cheapest standard delivery within 14 days of receiving the statement, and may withhold the refund until the goods are received back.",
          "The direct cost of returning the goods is borne by the buyer.",
          "The buyer is liable for any diminished value of the goods resulting from handling beyond what is necessary to establish their nature, characteristics and functioning (e.g. installation in a vehicle).",
        ]],
        ["6. Complaints", [
          "The seller is liable for conformity of the goods with the contract under applicable consumer law. Complaints can be sent to {email}; we reply within 14 days.",
        ]],
        ["7. Installation", [
          "Products must be installed according to the included instructions. Installation of electrical parts should be done by a competent person.",
        ]],
        ["8. Final provisions", [
          "Polish law applies, without prejudice to mandatory consumer protection rules of the consumer's country of residence.",
        ]],
      ],
    },
  },

  privacy: {
    pl: {
      title: "Polityka prywatności",
      sections: [
        ["Administrator danych", ["Administratorem danych osobowych jest {name}, {address}, e-mail: {email}."]],
        ["Jakie dane i po co", [
          "Przetwarzamy dane podane przy zamówieniu (imię i nazwisko, e-mail, telefon, adres lub kod Paczkomatu) wyłącznie w celu realizacji zamówienia, wysyłki i obsługi reklamacji (art. 6 ust. 1 lit. b RODO) oraz wypełnienia obowiązków podatkowych (art. 6 ust. 1 lit. c RODO).",
        ]],
        ["Komu przekazujemy dane", [
          "Operatorowi płatności (Stripe Payments Europe Ltd.), firmie przewozowej (InPost lub kurier zagraniczny) oraz dostawcy hostingu strony (Cloudflare).",
        ]],
        ["Jak długo", ["Przez czas wymagany przepisami podatkowymi i okres, w którym możliwe są roszczenia z tytułu umowy."]],
        ["Twoje prawa", [
          "Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz wniesienia skargi do Prezesa UODO.",
        ]],
        ["Cookies", ["Strona nie używa cookies analitycznych ani reklamowych. Operator płatności może używać własnych cookies na stronie płatności."]],
      ],
    },
    en: {
      title: "Privacy policy",
      sections: [
        ["Data controller", ["The data controller is {name}, {address}, email: {email}."]],
        ["What data and why", [
          "We process the data provided with your order (name, email, phone, address or locker code) only to fulfil the order, ship it and handle complaints (Art. 6(1)(b) GDPR) and to meet tax obligations (Art. 6(1)(c) GDPR).",
        ]],
        ["Who receives your data", [
          "The payment provider (Stripe Payments Europe Ltd.), the carrier (InPost or international courier) and the website host (Cloudflare).",
        ]],
        ["How long", ["For as long as required by tax law and the period in which contractual claims are possible."]],
        ["Your rights", [
          "You have the right to access, rectify, erase, restrict and port your data, and to lodge a complaint with the Polish data protection authority (UODO).",
        ]],
        ["Cookies", ["This site uses no analytics or advertising cookies. The payment provider may use its own cookies on its checkout page."]],
      ],
    },
  },
};
