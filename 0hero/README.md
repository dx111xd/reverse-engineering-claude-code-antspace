# 0²HER0

Česká interaktivní učebnice pentestingu pro úplné začátečníky — se **skutečným Linuxem
v prohlížeči** (unkernel) a atmosférou gangsterky 30. let („noir garáž"). Žádná atrapa:
za terminálem běží reálné Linuxové jádro zkompilované do WebAssembly.

> **Neoficiální výukový projekt.** Bez vazby na OffSec, Kali Linux ani tvůrce jakýchkoli her.
> Zkoušej jen na vlastních systémech nebo s písemným souhlasem.

## Co umí

- **Reálný terminál** (unkernel + xterm.js) — co napíšeš, to se opravdu provede, offline, uvnitř virtuálu.
- **5 úrovní 0 → HERO**, 40 lekcí, ~33 cvičení s **automatickou kontrolou** (výstup příkazu / stav souboru).
- Každá lekce podle pevné osnovy: název → velké SVG schéma → karty → „Proč se to používá" → „Jak se bránit" → úkol v terminálu → kvíz.
- **Roadmapa** (noční mapa města, postupně se vykreslující trasa), **mechanik Franta Klíč** (titulky), **test hesla** (zxcvbn-ts + český slovník), přehrávač hudby.
- Postup v **localStorage** (export/import do JSON).

### Narovinu k realitě

- Běží odlehčený **Alpine Linux** (aarch64 pod emulací), **ne plné Kali** — základy Linuxu jsou ale stejné.
- **Síť je vypnutá.** Cvičné cíle běží na `127.0.0.1` uvnitř virtuálu. Žádné skenování cizích adres.
- Velké značkové nástroje (**nmap, Medusa, Patator, John the Ripper**) se do malého prohlížečového Linuxu nevejdou. Jejich příkazy jsou **reference + označená SIMULACE**; samotné útoky (online brute-force, offline lámání hashů, path traversal, command injection, privesc) si ale uděláš **naostro** proti vlastním cvičným službám na loopbacku.

## Stack

Vite + React + TypeScript (statický web, bez backendu) · xterm.js · unkernel (zafixovaná verze) · zxcvbn-ts · Playwright (testy).

## Vývoj

```bash
npm install
npm run dev        # vývojový server (posílá COOP/COEP hlavičky)
npm run build      # produkční build do dist/
npm run preview    # náhled buildu
npm test           # Playwright e2e testy (vyžadují Chromium 137+ s JSPI)
```

Testy: `playwright.config.ts` používá ve výchozím stavu pevnou cestu k předinstalovanému
Chromiu. Pokud máš Chromium (137+, s JSPI) jinde, nastav proměnnou `CHROMIUM_BIN` na cestu
k němu: `CHROMIUM_BIN=/cesta/k/chrome npm test`.

Pozn. k Node: Vite v tomto projektu vyžaduje **Node 20.19+ nebo 22.12+**. Balíček `unkernel`
má navíc vlastní nástroje pro **Node ≥ 24** (potřeba jen při práci s obrazy distribucí, ne pro
běžný build appky).

## Požadavky prohlížeče

Jádro vyžaduje **JSPI** (JavaScript Promise Integration): **Chrome/Edge 137+**, **Firefox 153+**,
**Safari 27+ / iOS 27**. V nepodporovaném prohlížeči se lekce dají číst, jen bez živého terminálu
(appka to sama pozná přes `checkSupport()`).

Měření: boot do shellu ~0,5 s, první načtení ~8–10 MB (jádro se komprimuje; pak z cache).

## Nasazení (hosting)

Jde o statický web — nasaď obsah `dist/` na libovolný statický hosting. **Nutné dvě HTTP hlavičky**
na všechny odpovědi (jinak se jádro nespustí ve worker/SMP režimu):

```
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Hostuj **z téhož originu** i obraz distribuce (`public/distros/alpine.erofs`) a fonty
(`public/fonts/`) — kvůli `require-corp`. Hosting musí umět **Range requesty** (běžný statický
server ano) kvůli lennému čtení obrazu.

Příklady:

- **Netlify** — soubor `public/_headers`:
  ```
  /*
    Cross-Origin-Opener-Policy: same-origin
    Cross-Origin-Embedder-Policy: require-corp
  ```
- **Vercel** — `vercel.json` s `headers` nastavením výše uvedených dvou hlaviček pro `/(.*)`.
- **nginx** — `add_header Cross-Origin-Opener-Policy same-origin; add_header Cross-Origin-Embedder-Policy require-corp;`

## Přidání obsahu

Lekce jsou **data** (TypeScript objekty) v `src/content/`. Nová lekce = přidat objekt `Lesson`
do příslušného modulu, žádný zásah do jádra appky. Model je v `src/content/types.ts`.
SVG schémata jsou v registru `src/schemas/registry.tsx` (klíč = `schema` v datech lekce).
Hlášky mechanika jsou v `src/content/mechanik.ts`.

## Přístupnost

- Kontrast veškerého čteného textu **≥ 4,5:1** (ověřeno; vínová je jen dekorativní prvek loga).
- Respektuje `prefers-reduced-motion` (mechanik, roadmapa, animace).
- Klávesová obsluha, `aria-label` u interaktivních prvků, titulky mechanika vždy viditelné.

## Licence

Jádro unkernel **GPL-2.0-or-later**, SDK **MIT**, xterm.js / zxcvbn-ts / React / Vite **MIT**,
fonty **SIL OFL 1.1**. Kompletní přehled je v aplikaci (patička → „Licence a kredity") a v
[`CREDITS.md`](./CREDITS.md). Hudba: jen skladby s ověřenou licencí (viz CREDITS.md).
