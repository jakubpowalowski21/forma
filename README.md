# FORMA® — studio architektoniczne

Polskojęzyczne portfolio fikcyjnego studia. Zawiera sześć realizacji, podstrony studia, usług i procesu oraz formularz kontaktowy. Dane katalogu znajdują się w `src/data/projects.ts`. Wybór filtra jest zapisywany w parametrze `typ` adresu katalogu.

## Uruchomienie lokalne

```bash
npm ci
npm run dev
```

Otwórz [localhost:3000](http://localhost:3000). Wersję produkcyjną uruchomisz poleceniami `npm run build` i `npm start`. Formularz korzysta z endpointu Next.js i wymaga uruchomienia aplikacji na serwerze.

## Formularz kontaktowy

Utwórz plik `.env.local` na podstawie `.env.example`. Wpisz klucz API Resend, nadawcę z domeny zweryfikowanej w Resend i adres docelowy. `NEXT_PUBLIC_CONTACT_EMAIL` służy wyłącznie do wyświetlania danych kontaktowych na stronie. Po zmianie tego adresu przebuduj wersję produkcyjną.

Przed publikacją uzupełnij politykę prywatności o dane administratora i jego zasady przechowywania danych.

## Fotografie

Zdjęcia z [Pexels](https://www.pexels.com/license/) są ilustracjami fikcyjnych projektów i zespołu. Pliki znajdują się w `public/images/`. Karty projektów łączą fotografie w tematyczne sekwencje referencyjne, a podpisy galerii odsyłają do oryginałów.

- Dom w lesie — [elewacja](https://www.pexels.com/photo/7598374/), [widok boczny](https://www.pexels.com/photo/7598375/), [drewno](https://www.pexels.com/photo/7587825/), [las](https://www.pexels.com/photo/11516766/).
- Apartament 04 — [salon](https://www.pexels.com/photo/7166945/), [przedpokój](https://www.pexels.com/photo/6312073/), [strefa dzienna](https://www.pexels.com/photo/6890397/).
- Pawilon M — [elewacja i zdjęcie główne](https://www.pexels.com/photo/11312129/), [beton i szkło](https://www.pexels.com/photo/21415155/), [rytm elewacji](https://www.pexels.com/photo/3038740/), [przeszklenia](https://www.pexels.com/photo/17660884/), [detal](https://www.pexels.com/photo/7078411/).
- Villa S — [okładka](https://www.pexels.com/photo/38808615/), [wnętrze](https://www.pexels.com/photo/3747073/).
- Studio 17 — [wnętrze](https://www.pexels.com/photo/6207946/), [światło na ścianie](https://www.pexels.com/photo/19049997/), [miejsce pracy](https://www.pexels.com/photo/30609234/), [strefa dzienna](https://www.pexels.com/photo/6636309/).
- Atelier N — [okładka](https://www.pexels.com/photo/35879031/), [lada](https://www.pexels.com/photo/7565592/), [wnętrze](https://www.pexels.com/photo/29394569/).
- Studio — [pracownia](https://www.pexels.com/photo/6614823/), [rysunki](https://www.pexels.com/photo/6285159/), portrety ilustracyjne [1](https://www.pexels.com/photo/5582589/) i [2](https://www.pexels.com/photo/3760532/).
