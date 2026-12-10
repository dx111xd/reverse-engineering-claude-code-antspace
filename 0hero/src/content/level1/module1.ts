import type { Module } from '../types'

/* ÚROVEŇ 1 — Řidič · Modul 1: Souborový systém a práva */
export const l1module1: Module = {
  id: 'l1-m1',
  level: 1,
  title: 'Modul 1 · Souborový systém a práva',
  blurb: 'Pohyb po stromu adresářů a kdo smí co se souborem dělat.',
  lessons: [
    {
      id: 'l1-m1-cesty',
      level: 1,
      moduleId: 'l1-m1',
      title: 'Cesty a pohyb po systému',
      subtitle: 'Modul 1 · Souborový systém a práva',
      minutes: 7,
      schema: 'fs-cesty',
      cards: [
        {
          heading: 'Absolutní vs. relativní cesta',
          body: [
            'Absolutní cesta začíná v kořeni: `/home/user/garaz`. Relativní vychází z místa, kde právě jsi: `garaz/nalez.txt`.',
            'Zkratky: `~` je tvůj domov, `.` je „tady", `..` je „o patro výš". `cd ..` tě vrátí nahoru, `cd ~` domů, `cd -` na předchozí místo.',
          ],
        },
        {
          heading: 'Orientace',
          body: [
            '`pwd` ti řekne, kde jsi. `ls` co je tady, `ls -la` i skryté a s detaily. `cd` tě přesune. Tyhle čtyři příkazy budeš mačkat tisíckrát.',
          ],
        },
      ],
      why: [
        'Při testu se budeš pohybovat v cizím systému poslepu. Jistota v cestách a pohybu je základ — jinak se ztratíš a přehlédneš to důležité.',
      ],
      defense: [
        'Struktura adresářů a práva k nim rozhodují, kam se kdo dostane. Dobře navržený systém drží citlivá data mimo dosah běžných účtů.',
      ],
      exercise: {
        id: 'ex-l1-cesty',
        title: 'Postav si strukturu složek',
        brief: [
          'Vytvoř vnořenou strukturu `~/zakazka/cile` najednou a ověř, kde jsi. Poznáš `mkdir -p` (vytvoří i rodičovské složky) a `cd`.',
        ],
        commands: [
          { cmd: 'mkdir -p ~/zakazka/cile', note: '-p vytvoří celou cestu naráz.' },
          { cmd: 'cd ~/zakazka/cile', note: 'Přejdi dovnitř.' },
          { cmd: 'pwd', note: 'Ověř, kde jsi.' },
        ],
        hints: ['`mkdir -p a/b/c` vytvoří všechny úrovně.', 'Výsledek ověřuje existence adresáře ~/zakazka/cile.'],
        check: 'test -d "$HOME/zakazka/cile"',
        successMessage: 'Máš vnořenou strukturu. Takhle si organizuješ práci při každé zakázce.',
      },
      quiz: {
        questions: [
          {
            q: 'Co znamená `..` v cestě?',
            choices: [
              { text: 'Tady, aktuální složka', correct: false, explain: 'To je `.` (jedna tečka).' },
              { text: 'O úroveň výš (rodičovská složka)', correct: true, explain: 'Ano — `cd ..` tě vezme nahoru.' },
              { text: 'Domovský adresář', correct: false, explain: 'To je `~`.' },
            ],
          },
          {
            q: 'Čím se liší absolutní a relativní cesta?',
            choices: [
              { text: 'Absolutní začíná `/`, relativní z místa, kde jsi', correct: true, explain: 'Přesně.' },
              { text: 'Ničím, jsou stejné', correct: false, explain: 'Liší se výchozím bodem.' },
              { text: 'Relativní je rychlejší', correct: false, explain: 'O rychlost nejde.' },
            ],
          },
        ],
      },
    },
    {
      id: 'l1-m1-prava',
      level: 1,
      moduleId: 'l1-m1',
      title: 'Práva: rwx a chmod',
      subtitle: 'Modul 1 · Souborový systém a práva',
      minutes: 9,
      schema: 'fs-prava',
      cards: [
        {
          heading: 'Kdo smí číst, psát a spouštět',
          body: [
            'Každý soubor má práva pro tři skupiny: **vlastníka (u)**, **skupinu (g)** a **ostatní (o)**. A tři druhy: **r** (čtení), **w** (zápis), **x** (spuštění).',
            '`ls -l` to ukáže jako `-rwxr-x---`. První znak je typ (`-` soubor, `d` adresář), pak tři trojice rwx pro u/g/o.',
          ],
        },
        {
          heading: 'Čísla místo písmen',
          body: [
            'Práva se často píšou čísly: r=4, w=2, x=1. Sečteš je: `rwx`=7, `rw-`=6, `r--`=4. `chmod 600 soubor` = vlastník čte a píše, ostatní nic. `chmod 755` = vlastník vše, ostatní čtou a spouští.',
          ],
        },
      ],
      why: [
        'Špatně nastavená práva jsou klasická díra. Soubor s heslem čitelný pro všechny, nebo zapisovatelný skript, který spouští root — to jsou cesty, jak se dostat výš.',
      ],
      defense: [
        'Dávej souborům co nejmíň práv (princip nejmenších oprávnění). Citlivé soubory `chmod 600`, ať je čte jen vlastník.',
      ],
      exercise: {
        id: 'ex-l1-prava',
        title: 'Zamkni tajný soubor',
        brief: [
          'Vytvoř soubor `~/tajne.txt` a nastav mu práva tak, aby ho četl a měnil jen vlastník (`600`). Pak ověř `ls -l` a `stat`.',
        ],
        commands: [
          { cmd: 'echo "tajny klic 007" > ~/tajne.txt', note: 'Vytvoř soubor.' },
          { cmd: 'chmod 600 ~/tajne.txt', note: 'Jen vlastník čte a píše.' },
          { cmd: 'ls -l ~/tajne.txt', note: 'Zkontroluj práva (rw-------).' },
        ],
        hints: ['`chmod 600` = rw------- (vlastník čte/píše, ostatní nic).', '`stat -c %a soubor` vypíše práva jako číslo.'],
        check: '[ "$(stat -c %a "$HOME/tajne.txt" 2>/dev/null)" = "600" ]',
        successMessage: 'Zamčeno. 600 je přesně to, co chceš u citlivých souborů.',
      },
      quiz: {
        questions: [
          {
            q: 'Co znamená `chmod 600 soubor`?',
            choices: [
              { text: 'Vlastník čte a píše, ostatní nic', correct: true, explain: 'Ano: 6 = rw pro vlastníka, 0 pro skupinu i ostatní.' },
              { text: 'Všichni můžou všechno', correct: false, explain: 'To by bylo 777.' },
              { text: 'Smaže soubor', correct: false, explain: 'chmod mění práva, nemaže.' },
            ],
          },
          {
            q: 'V `-rwxr-x---` co smí „ostatní" (poslední trojice)?',
            choices: [
              { text: 'Číst a spouštět', correct: false, explain: 'To je skupina (r-x).' },
              { text: 'Nic (---)', correct: true, explain: 'Správně — poslední trojice je `---`.' },
              { text: 'Všechno', correct: false, explain: 'Ne, `---` znamená žádná práva.' },
            ],
          },
        ],
      },
    },
    {
      id: 'l1-m1-spustitelny',
      level: 1,
      moduleId: 'l1-m1',
      title: 'Spustitelný bit',
      subtitle: 'Modul 1 · Souborový systém a práva',
      minutes: 6,
      schema: 'fs-prava',
      cards: [
        {
          heading: 'Proč soubor „nejde spustit"',
          body: [
            'Aby se soubor dal spustit jako program, musí mít nastavený **x** (execute). Nový soubor ho obvykle nemá. `chmod +x soubor` ho přidá.',
            'Spouštíš ho pak jako `./soubor` (tečka-lomítko = „tady v téhle složce"). Bez `./` by shell hledal program v `PATH` a tvůj soubor by nenašel.',
          ],
        },
      ],
      why: [
        'Tenhle detail tě bude pálit u každého vlastního skriptu. A u testů: zápis + execute na nesprávném souboru je častá cesta k eskalaci práv.',
      ],
      defense: [
        'Nedávej `x` tam, kde není potřeba, a hlídej, kdo smí do spustitelných souborů zapisovat — hlavně těch, co běží s vyššími právy.',
      ],
      exercise: {
        id: 'ex-l1-spustitelny',
        title: 'Udělej ze souboru program',
        brief: [
          'Vytvoř soubor `~/jed.sh`, přidej mu spustitelný bit a ověř, že ho opravdu má.',
        ],
        commands: [
          { cmd: 'echo "echo jede" > ~/jed.sh', note: 'Obsah souboru.' },
          { cmd: 'chmod +x ~/jed.sh', note: 'Přidej spustitelný bit.' },
          { cmd: 'ls -l ~/jed.sh', note: 'Všimni si x v právech.' },
        ],
        hints: ['`chmod +x soubor` přidá právo spouštět.', 'Test projde, když má soubor nastavený execute bit (`test -x`).'],
        check: 'test -x "$HOME/jed.sh"',
        successMessage: 'Teď je z něj program. Spustil bys ho přes ./jed.sh.',
      },
      quiz: {
        questions: [
          {
            q: 'Proč se vlastní skript spouští jako `./skript.sh`?',
            choices: [
              { text: 'Tečka-lomítko říká „tady v téhle složce"', correct: true, explain: 'Ano — jinak shell hledá jen v PATH.' },
              { text: 'Je to rychlejší', correct: false, explain: 'O rychlost nejde.' },
              { text: 'Nemá to význam', correct: false, explain: 'Má — určuje, kde program hledat.' },
            ],
          },
        ],
      },
    },
  ],
}
