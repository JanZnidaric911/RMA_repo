# Center ponovne uporabe (CPU) – React aplikacija

Šolski projekt pri predmetu RMA. Spletna stran predstavi [Center ponovne uporabe](https://www.cpu-reuse.com/), slovensko socialno podjetje, ki zbira še uporabne izdelke, jih obnovi in ponovno proda.

Prvotna statična stran (HTML, CSS, JavaScript) je v vaji 6 preoblikovana v React aplikacijo, ustvarjeno z [Vite](https://vite.dev/).

## Strani

| Pot | Komponenta | Vsebina |
|---|---|---|
| `/` | `src/pages/Predstavitev.jsx` | predstavitev, pozdrav z uro |
| `/dejavnost` | `src/pages/Dejavnost.jsx` | kako deluje center, Repair Café, kartice terminov |
| `/informacije` | `src/pages/Informacije.jsx` | tabela centrov in delovnega časa, kalkulator prihranka |
| `/kontakt` | `src/pages/Kontakt.jsx` | kontaktni podatki in obrazec |

## Zgradba projekta

- `src/components/` – `Glava`, `Noga`, `Postavitev`, `Pozdrav`, `TerminKartica`, `Kalkulator`
- `src/pages/` – ena komponenta za vsako stran
- `src/podatki/termini.js` – polje terminov popravljalnice
- `src/css/` – skupni slog `style.css` in slog za vsako stran
- `src/assets/slike/` – fotografije (Wikimedia Commons, CC BY-SA 4.0) in dekorativno ločilo
- `proces.md` – potek dela pri vseh vajah

## Zagon

Potreben je [Node.js](https://nodejs.org/).

```bash
npm install
npm run dev
```

Aplikacija teče na naslovu, ki ga izpiše ukaz (privzeto <http://localhost:5173>).

Drugi ukazi: `npm run build` (produkcijska različica v mapi `dist`), `npm run preview` (ogled te različice), `npm run lint` (preverjanje kode).
