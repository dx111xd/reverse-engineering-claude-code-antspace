import type { Module } from '../types'

/* ÚROVEŇ 1 — Řidič · Modul 3: Skripty (sh) */
export const l1module3: Module = {
  id: 'l1-m3',
  level: 1,
  title: 'Modul 3 · Skripty',
  blurb: 'Napiš si vlastní malé programy — základ automatizace i útoků.',
  lessons: [
    {
      id: 'l1-m3-prvni',
      level: 1,
      moduleId: 'l1-m3',
      title: 'První skript',
      subtitle: 'Modul 3 · Skripty',
      minutes: 8,
      schema: 'bash-skript',
      cards: [
        {
          heading: 'Skript je jen soubor s příkazy',
          body: [
            'Skript je textový soubor, kde je na každém řádku jeden příkaz. První řádek `#!/bin/sh` (shebang) říká, čím ho spustit. (V garáži běží shell `sh` / busybox, ne `bash` — pro naše účely je to stejné.)',
            'Postup: napiš soubor → `chmod +x` → spusť přes `./soubor.sh` nebo `sh soubor.sh`.',
          ],
        },
      ],
      why: [
        'Co umíš napsat jako příkaz, umíš i zautomatizovat. Místo sta ručních kroků napíšeš skript — a útoky jako zkoušení hesel jsou přesně taková automatizace.',
      ],
      defense: [
        'Skripty, které spouští systém (třeba při startu), jsou lákavý cíl. Hlídej, kdo do nich smí zapisovat — zapisovatelný skript spouštěný rootem = průšvih.',
      ],
      exercise: {
        id: 'ex-l1-prvni-skript',
        title: 'Napiš skript, který něco udělá',
        brief: [
          'Vytvoř skript `~/prvni.sh`, který zapíše vzkaz do souboru, udělej ho spustitelným a spusť. Příkaz `printf` umí zapsat víc řádků (`\\n`).',
        ],
        commands: [
          { cmd: `printf '#!/bin/sh\\necho "ahoj ze skriptu" > ~/vystup.txt\\n' > ~/prvni.sh`, note: 'Zapíše dvouřádkový skript.' },
          { cmd: 'chmod +x ~/prvni.sh', note: 'Spustitelný.' },
          { cmd: 'sh ~/prvni.sh', note: 'Spusť ho.' },
          { cmd: 'cat ~/vystup.txt', note: 'Ověř, co vytvořil.' },
        ],
        hints: ['Skript musí po spuštění vytvořit ~/vystup.txt.', 'Spustíš ho buď `./prvni.sh` nebo `sh ~/prvni.sh`.'],
        check: 'test -s "$HOME/vystup.txt" && grep -q "ahoj ze skriptu" "$HOME/vystup.txt"',
        successMessage: 'Tvůj první program! Právě jsi zautomatizoval úkol — a to je celé kouzlo skriptů.',
      },
      quiz: {
        questions: [
          {
            q: 'K čemu je první řádek `#!/bin/sh`?',
            choices: [
              { text: 'Je to komentář bez významu', correct: false, explain: 'Není — je to shebang, určuje interpret.' },
              { text: 'Říká systému, čím skript spustit', correct: true, explain: 'Ano — shebang.' },
              { text: 'Smaže obrazovku', correct: false, explain: 'Ne.' },
            ],
          },
        ],
      },
    },
    {
      id: 'l1-m3-promenne',
      level: 1,
      moduleId: 'l1-m3',
      title: 'Proměnné a podmínky',
      subtitle: 'Modul 3 · Skripty',
      minutes: 8,
      schema: 'bash-skript',
      cards: [
        {
          heading: 'Proměnné',
          body: [
            'Proměnnou nastavíš `JMENO=Tommy` (bez mezer kolem `=`) a použiješ `$JMENO`. Pozor na mezery — `JMENO = Tommy` nefunguje.',
            'Vstup od uživatele: `read ODPOVED`. Argumenty skriptu: `$1`, `$2`, …',
          ],
        },
        {
          heading: 'Podmínky',
          body: [
            '`if [ "$X" = "ano" ]; then ... fi` — rozhodování. `[ ... ]` je test (pozor na mezery uvnitř). Umí porovnávat čísla (`-gt`, `-lt`), existenci souboru (`-f`, `-d`) i text (`=`).',
          ],
        },
      ],
      why: [
        'Podmínky dělají ze skriptu chytrý nástroj — reaguje na to, co najde. Útočné skripty se tak rozhodují: „našel jsem heslo? → vypiš ho a skonči".',
      ],
      defense: [
        'Nedůvěřuj vstupu. Spousta děr vzniká tím, že skript bez kontroly použije to, co mu někdo podstrčí (vstup, jméno souboru, parametr).',
      ],
      exercise: {
        id: 'ex-l1-promenne',
        title: 'Skript s proměnnou',
        brief: [
          'Napiš skript, který si do proměnné uloží jméno a pozdraví do souboru. Procvičíš přiřazení a použití proměnné.',
        ],
        commands: [
          { cmd: `printf '#!/bin/sh\\nKDO=Tommy\\necho "Nazdar, $KDO" > ~/pozdrav.txt\\n' > ~/pozdrav.sh`, note: 'Skript s proměnnou KDO.' },
          { cmd: 'sh ~/pozdrav.sh', note: 'Spusť.' },
          { cmd: 'cat ~/pozdrav.txt', note: 'Ověř výstup.' },
        ],
        hints: ['Proměnná: `KDO=Tommy` (bez mezer), použití `$KDO`.', 'Výsledný soubor má obsahovat „Nazdar, Tommy".'],
        check: 'grep -q "Nazdar, Tommy" "$HOME/pozdrav.txt" 2>/dev/null',
        successMessage: 'Proměnné zvládnuté. Tohle je stavební kámen každého užitečného skriptu.',
      },
      quiz: {
        questions: [
          {
            q: 'Jak správně nastavíš proměnnou v shellu?',
            choices: [
              { text: '`JMENO = Tommy`', correct: false, explain: 'Mezery kolem `=` to rozbijou.' },
              { text: '`JMENO=Tommy`', correct: true, explain: 'Ano — bez mezer.' },
              { text: '`set JMENO Tommy`', correct: false, explain: 'To není shell syntaxe pro proměnné.' },
            ],
          },
        ],
      },
    },
    {
      id: 'l1-m3-cykly',
      level: 1,
      moduleId: 'l1-m3',
      title: 'Cykly: zpracuj seznam',
      subtitle: 'Modul 3 · Skripty',
      minutes: 9,
      schema: 'bash-skript',
      cards: [
        {
          heading: 'Projdi všechno po řadě',
          body: [
            '`for X in a b c; do ... done` projde položky. `while read L; do ... done < soubor` čte soubor **řádek po řádku** — to je přesně to, co dělá nástroj na zkoušení hesel se seznamem.',
            'Právě cyklus nad seznamem hesel je jádro brute-force útoku. Teď si ho napíšeš nanečisto, na Úrovni 2 doopravdy.',
          ],
        },
      ],
      why: [
        'Cyklus je motor automatizace. Projet tisíc hesel, tisíc souborů nebo tisíc adres — ručně nemožné, cyklem otázka vteřin.',
      ],
      defense: [
        'Protože útočník umí zkusit tisíce hesel za vteřinu, musí obrana počítat s objemem: limity pokusů, zpomalování, zamykání účtů.',
      ],
      exercise: {
        id: 'ex-l1-cykly',
        title: 'Projdi seznam cyklem',
        brief: [
          'Vytvoř soubor se jmény a napiš skript, který každé jméno pozdraví a výsledek uloží. Použiješ `while read` — stejný princip jako čtení seznamu hesel.',
        ],
        commands: [
          { cmd: `printf 'Tommy\\nFranta\\nKarel\\n' > ~/jmena.txt`, note: 'Tři jména, každé na řádek.' },
          { cmd: `printf '#!/bin/sh\\nwhile read L; do echo "ahoj $L"; done < ~/jmena.txt > ~/vysledek.txt\\n' > ~/cyklus.sh`, note: 'Skript čte soubor řádek po řádku.' },
          { cmd: 'sh ~/cyklus.sh', note: 'Spusť.' },
          { cmd: 'cat ~/vysledek.txt', note: 'Ověř výstup.' },
        ],
        hints: ['`while read L; do ... done < soubor` čte po řádcích.', 'Výsledek má mít tři řádky začínající „ahoj".'],
        check: '[ "$(grep -c "^ahoj " "$HOME/vysledek.txt" 2>/dev/null)" = "3" ]',
        successMessage: 'Umíš cyklem projít seznam. Tohle je doslova kostra útoku na hesla — zapamatuj si to.',
      },
      quiz: {
        questions: [
          {
            q: 'Co dělá `while read L; do ... done < soubor`?',
            choices: [
              { text: 'Smaže soubor', correct: false, explain: 'Ne.' },
              { text: 'Projde soubor řádek po řádku', correct: true, explain: 'Přesně — základ zpracování seznamů.' },
              { text: 'Spustí soubor jako program', correct: false, explain: 'Ne, jen ho čte.' },
            ],
          },
          {
            q: 'Proč je cyklus důležitý pro útoky na hesla?',
            choices: [
              { text: 'Dovolí zkusit tisíce hesel automaticky', correct: true, explain: 'Ano — projede seznam za tebe.' },
              { text: 'Zrychlí internet', correct: false, explain: 'Ne.' },
              { text: 'Není důležitý', correct: false, explain: 'Je — je to jádro brute-force.' },
            ],
          },
        ],
      },
    },
  ],
}
