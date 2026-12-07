# Kredity a licence — 0²HER0

## Hudba (`public/audio/`)
Přehrávač čte playlist z `public/audio/playlist.json`. Používej **jen skladby s ověřenou
licencí** (CC0 / volné dílo / CC BY s uvedením autora). U CC BY a u starých nahrávek ověř
práva ke **skladbě i k nahrávce** zvlášť.

Formát položky v `playlist.json`:
```json
{ "src": "/audio/nazev.mp3", "title": "Název", "author": "Autor", "license": "CC0", "source": "https://…" }
```

| Soubor | Název | Autor | Licence | Zdroj | Ověřeno |
|---|---|---|---|---|---|
| _(zatím prázdné)_ | | | | | |

> Soundtrack hry Mafia je chráněný — nestahovat ani nepřibalovat.

## Fonty (`public/fonts/`, self-hostované z Google Fonts)
| Font | Použití | Licence |
|---|---|---|
| Poiret One | nadpisy | SIL Open Font License 1.1 |
| Inter | text | SIL Open Font License 1.1 |
| JetBrains Mono | kód / terminál | SIL Open Font License 1.1 |

## Software
| Komponenta | Licence |
|---|---|
| unkernel (jádro Linuxu ve WASM) | GPL-2.0-or-later |
| unkernel SDK | MIT |
| xterm.js | MIT |
| zxcvbn-ts | MIT |
| React, Vite | MIT |

Pozn.: npm balík `unkernel` je `MIT AND GPL-2.0-only`, protože veze GPL jádro a busybox.
Při distribuci platí GPL závazky k jádru.
