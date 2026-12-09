# Sklep940 – sklep z częściami do Volvo 940/960

Statyczna strona sklepu (PL / EN / DE / SV) bez backendu i bez zależności.
Płatności są wymienne: teraz działa **udawany checkout (dummy)**, docelowo **Stripe Payment Links**.

> Nazwa `Sklep940` i domena `sklep940.example` to wartości tymczasowe – zmienia się je w `src/config.mjs`.

## Uruchomienie

Wymagany tylko Node 18+ (bez `npm install`).

```bash
node build.mjs          # buduje do dist/
node build.mjs serve    # buduje i serwuje na http://localhost:8080
```

## Struktura

```
build.mjs              generator stron (szablony HTML w środku)
src/config.mjs         nazwa, sprzedawca, płatności, strefy i ceny wysyłki
src/products.mjs       produkty: ceny PLN/EUR, dostępność, opisy w 4 językach
src/i18n.mjs           teksty interfejsu w 4 językach
src/legal.mjs          regulamin i polityka prywatności (PL, EN) – SZKIC
src/assets/payments.js moduł płatności (dummy / stripePaymentLinks)
src/assets/app.js      formularz zamówienia, checkout demo, strona sukcesu
src/assets/style.css   style
src/assets/img/        grafiki poglądowe – do podmiany na zdjęcia
```

Wszystko, co trzeba jeszcze uzupełnić, jest oznaczone `TODO` albo `[w nawiasach]`
i na stronie podświetla się na żółto.

## Jak działa zamówienie

1. Klient wybiera **Polska** (kod Paczkomatu InPost) albo **Za granicę** (kraj z listy).
2. Kraj decyduje o strefie wysyłki (`PL`, `EU`, `EUROPE`) – waluta i cena wysyłki są w `config.shipping`.
   Kraje spoza listy („Inny kraj”) dostają komunikat, żeby napisać maila.
3. Przycisk „Przejdź do płatności” tworzy obiekt `order` i wywołuje `Payments.checkout(order)`.
4. Dostawca płatności jest wybierany przez `config.payments.provider`.

## Podpięcie Stripe (Payment Links – bez backendu)

1. Brat zakłada konto Stripe (typ: *Osoba fizyczna*), podpina rachunek, włącza **BLIK** i karty.
2. W Stripe tworzy produkty i **Payment Links** – po jednym na produkt i strefę:

   | Link | Waluta | Adres wysyłki | Kraje | Stawka wysyłki |
   |---|---|---|---|---|
   | `PL` | PLN | nie zbieraj (Paczkomat) | – | InPost, np. 19,99 zł |
   | `EU` | EUR | zbieraj | kraje UE | np. 16 € |
   | `EUROPE` | EUR | zbieraj | NO, CH, IS, LI | np. 25 € |

   W każdym linku:
   - zbieraj telefon (InPost go wymaga),
   - *After payment → Redirect* na `https://DOMENA/pl/success/?order={CHECKOUT_SESSION_ID}`
     (dla linków zagranicznych `/en/success/...`).
3. Wklej adresy linków do `config.payments.stripePaymentLinks.links`.
4. Ustaw `config.payments.provider = "stripePaymentLinks"` i przebuduj.
   Pasek „Wersja testowa” zniknie sam.

Kod Paczkomatu trafia do Stripe w polu `client_reference_id`
(format `NUMER_STREFA_PACZKOMAT`) – widać go w szczegółach płatności w Dashboardzie.

**Ważne:** przy Payment Links ceny ustawia się w Stripe. Ceny w `products.mjs` i `config.mjs`
są tylko do wyświetlania – trzeba je trzymać zgodne ręcznie.

### Później, jeśli będzie trzeba

Gdy produktów przybędzie albo ceny zaczną się często zmieniać, `stripePaymentLinks` można zastąpić
providerem, który woła Cloudflare Pages Function tworzącą **Stripe Checkout Session** z cenami z kodu.
Interfejs `checkout(order)` zostaje ten sam.

## Wdrożenie

**GitHub Pages (teraz):** każdy push na `main` buduje stronę workflowem `.github/workflows/pages.yml`
i publikuje ją pod https://seler09.github.io/sklep940/ (Settings → Pages → Source: GitHub Actions).

### Cloudflare Pages (docelowo, z własną domeną)

- Build command: `node build.mjs`
- Output directory: `dist`
- Po zmianie domeny popraw `config.domain` (sitemap, hreflang).

## Przed startem

- [ ] nazwa sklepu, domena, dane sprzedawcy (`config.mjs`)
- [ ] zdjęcia produktów zamiast grafik w `src/assets/img/`
- [ ] cena zegara, materiał ramki, złącze i podświetlenie zegara (`products.mjs`)
- [ ] ceny wysyłki po zważeniu i zmierzeniu paczek (`config.mjs`)
- [ ] przejrzenie regulaminu i polityki prywatności (`legal.mjs`)
- [ ] instrukcje montażu (PDF) – podlinkować na stronach produktów
- [ ] Stripe: konto, Payment Links, przełączenie providera
