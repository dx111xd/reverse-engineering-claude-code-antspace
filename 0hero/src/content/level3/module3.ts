import type { Module } from '../types'

/* ÚROVEŇ 3 — Kápo · Modul 3: Eskalace oprávnění (privesc) */
const PRIVESC_SETUP =
  `printf '#!/bin/sh\\n# zalohovaci skript, spousti se jako root kazdou minutu\\n' > /tmp/zaloha.sh; chmod 777 /tmp/zaloha.sh; echo "ok" > /tmp/jine.txt; chmod 644 /tmp/jine.txt`

export const l3module3: Module = {
  id: 'l3-m3',
  level: 3,
  title: 'Modul 3 · Eskalace oprávnění',
  blurb: 'Jsi uvnitř jako běžný uživatel. Jak se dostat výš — až k rootovi?',
  lessons: [
    {
      id: 'l3-m3-privesc',
      level: 3,
      moduleId: 'l3-m3',
      title: 'Eskalace oprávnění',
      subtitle: 'Modul 3 · Eskalace oprávnění',
      minutes: 11,
      schema: 'privesc',
      cards: [
        {
          heading: 'Z běžného účtu k rootovi',
          body: [
            'Průnik často začne jako obyčejný uživatel. **Eskalace oprávnění (privesc)** je hledání cesty výš — ideálně k rootovi, který může všechno.',
            'Časté cesty: **SUID** programy (běží s právy vlastníka, i když je spustí kdokoli — `find / -perm -4000`), **zapisovatelné skripty**, které spouští root, špatně nastavené `sudo`, hesla v konfigurácích.',
          ],
        },
        {
          heading: 'Zapisovatelný skript spouštěný rootem',
          body: [
            'Klasika: existuje zálohovací skript, který **root pravidelně spouští**, ale je **world-writable** (smí do něj psát kdokoli). Útočník do něj dopíše svůj příkaz — a ten se příště spustí jako root. Teď takový soubor najdeš.',
          ],
        },
      ],
      why: [
        'Získat běžný účet je půlka práce. Teprve privesc dá útočníkovi plnou kontrolu nad strojem — a ta rozhoduje o dopadu celého průniku.',
      ],
      defense: [
        'Minimalizuj SUID programy, nedávej běžným uživatelům právo zápisu do nic, co spouští root, uklízej `sudo` pravidla a nenechávej hesla v souborech. Princip nejmenších oprávnění všude.',
      ],
      exercise: {
        id: 'ex-l3-privesc',
        title: 'Najdi slabé místo pro eskalaci',
        brief: [
          'Prohledej systém a najdi soubory, do kterých smí psát kdokoli (world-writable) — přesně ty, co zneužiješ k eskalaci. Ulož nález. Použiješ `find` s testem práv.',
        ],
        commands: [
          { cmd: 'find /tmp -perm -o+w -type f 2>/dev/null', note: 'Najde soubory zapisovatelné pro všechny (-o+w).' },
          { cmd: 'find /tmp -perm -o+w -type f 2>/dev/null > ~/slabiny.txt', note: 'Ulož nálezy.' },
          { cmd: 'cat ~/slabiny.txt; ls -l /tmp/zaloha.sh', note: 'Všimni si zaloha.sh — práva 777, spouští ho root.' },
        ],
        hints: [
          '`find CESTA -perm -o+w -type f` najde soubory s právem zápisu pro „ostatní".',
          'Hledaný soubor je /tmp/zaloha.sh — zapisovatelný pro všechny.',
        ],
        setup: PRIVESC_SETUP,
        check: 'grep -q "zaloha.sh" "$HOME/slabiny.txt" 2>/dev/null',
        successMessage: 'Našel jsi world-writable skript, co spouští root — přesná cesta k eskalaci na roota.',
      },
      quiz: {
        questions: [
          {
            q: 'Co je eskalace oprávnění (privesc)?',
            choices: [
              { text: 'Cesta z běžného účtu k vyšším právům (ideálně root)', correct: true, explain: 'Přesně — získat plnou kontrolu.' },
              { text: 'Zvýšení hlasitosti', correct: false, explain: ':)' },
              { text: 'Rychlejší přihlášení', correct: false, explain: 'Ne.' },
            ],
          },
          {
            q: 'Proč je nebezpečný world-writable skript spouštěný rootem?',
            choices: [
              { text: 'Kdokoli do něj dopíše příkaz, co se pak spustí jako root', correct: true, explain: 'Ano — přímá cesta k eskalaci.' },
              { text: 'Zabírá místo', correct: false, explain: 'To není ten problém.' },
              { text: 'Je pomalý', correct: false, explain: 'Ne.' },
            ],
          },
        ],
      },
    },
  ],
}
