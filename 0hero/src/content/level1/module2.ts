import type { Module } from '../types'

/* ÚROVEŇ 1 — Řidič · Modul 2: Uživatelé a procesy */
export const l1module2: Module = {
  id: 'l1-m2',
  level: 1,
  title: 'Modul 2 · Uživatelé a procesy',
  blurb: 'Kdo je v systému přihlášený a co v něm běží.',
  lessons: [
    {
      id: 'l1-m2-uzivatele',
      level: 1,
      moduleId: 'l1-m2',
      title: 'Uživatelé a účty',
      subtitle: 'Modul 2 · Uživatelé a procesy',
      minutes: 7,
      schema: 'uzivatele',
      cards: [
        {
          heading: 'Účty v systému',
          body: [
            'Seznam účtů je v `/etc/passwd` — každý řádek je jeden účet: `jmeno:x:uid:gid:popis:domov:shell`. Není to tajné, hesla tam nejsou (ta jsou jako hashe v `/etc/shadow`, čitelné jen rootem).',
            '`whoami` řekne tvoje jméno, `id` navíc číslo (uid) a skupiny. Root má uid 0 — všemocný účet.',
          ],
        },
        {
          heading: 'Půjčení práv: sudo',
          body: [
            '`sudo příkaz` spustí jeden příkaz s právy roota (pokud na to máš povolení). Je to bezpečnější než být přihlášený jako root pořád. V garáži má uživatel `user` sudo bez hesla.',
          ],
        },
      ],
      why: [
        'Při průzkumu systému je `/etc/passwd` první zastávka: vidíš, jací uživatelé existují, kdo má shell (tj. může se přihlásit) a kde mají domovy — kde hledat zajímavé soubory.',
      ],
      defense: [
        'Ruš nepoužívané účty, dávej shell jen těm, kdo ho potřebují, a hlídej, kdo smí `sudo`. Každý účet navíc je další možný vstup.',
      ],
      exercise: {
        id: 'ex-l1-uzivatele',
        title: 'Vytáhni seznam uživatelů',
        brief: [
          'Z `/etc/passwd` vytáhni jen uživatelská jména (první sloupec) a ulož je. Použiješ `cut` s oddělovačem `:`. Tohle je přesně první krok průzkumu.',
        ],
        commands: [
          { cmd: 'cat /etc/passwd', note: 'Celý seznam účtů.' },
          { cmd: 'cut -d: -f1 /etc/passwd', note: 'Jen jména (sloupec 1, oddělovač :).' },
          { cmd: 'cut -d: -f1 /etc/passwd > ~/uzivatele.txt', note: 'Ulož je.' },
        ],
        hints: ['`cut -d: -f1` vezme první pole odděleně dvojtečkou.', 'Soubor ~/uzivatele.txt musí obsahovat jméno root.'],
        check: 'test -s "$HOME/uzivatele.txt" && grep -q "^root$" "$HOME/uzivatele.txt"',
        successMessage: 'Máš seznam účtů — základní enumerace systému. Tohle budeš dělat v každém testu.',
      },
      quiz: {
        questions: [
          {
            q: 'Kde jsou v systému hesla (jejich hashe)?',
            choices: [
              { text: 'V /etc/passwd, čitelné pro všechny', correct: false, explain: 'Tam hesla nejsou — jen účty.' },
              { text: 'V /etc/shadow, čitelné jen rootem', correct: true, explain: 'Správně, proto je passwd veřejný a shadow ne.' },
              { text: 'Nikde se neukládají', correct: false, explain: 'Ukládají — jako hashe v shadow.' },
            ],
          },
          {
            q: 'Jaké uid má root?',
            choices: [
              { text: '1000', correct: false, explain: 'To bývá první běžný uživatel.' },
              { text: '0', correct: true, explain: 'Root = uid 0, všemocný účet.' },
              { text: '777', correct: false, explain: 'To je číslo práv, ne uid.' },
            ],
          },
        ],
      },
    },
    {
      id: 'l1-m2-procesy',
      level: 1,
      moduleId: 'l1-m2',
      title: 'Procesy: co běží',
      subtitle: 'Modul 2 · Uživatelé a procesy',
      minutes: 7,
      schema: 'procesy',
      cards: [
        {
          heading: 'Každý program je proces',
          body: [
            'Běžící program = proces s číslem **PID**. `ps` vypíše procesy, `ps aux` (nebo `ps -ef`) všechny i s uživatelem a příkazem. `top` ukazuje živě, co žere výkon.',
            'Každý proces má rodiče (PPID). Všechno vychází z procesu číslo 1 (init).',
          ],
        },
      ],
      why: [
        'Co běží, to se dá napadnout. Při testu hledáš služby a démony (běžící na pozadí), zvlášť ty, co běží jako root — ty jsou nejzajímavější cíl.',
      ],
      defense: [
        'Vypni služby, které nepotřebuješ. Čím míň procesů naslouchá, tím menší plocha útoku. Sleduj, jestli neběží něco, co tam nemá být.',
      ],
      exercise: {
        id: 'ex-l1-procesy',
        title: 'Spočítej běžící procesy',
        brief: [
          'Vypiš procesy a spočítej, kolik jich běží. Uložíš si i celý výpis. Použiješ `ps` a `wc -l`.',
        ],
        commands: [
          { cmd: 'ps aux', note: 'Všechny procesy s detaily (nebo zkus `ps -ef`).' },
          { cmd: 'ps aux > ~/procesy.txt', note: 'Ulož výpis.' },
          { cmd: 'wc -l ~/procesy.txt', note: 'Kolik řádků = procesů.' },
        ],
        hints: ['`ps aux` nebo `ps -ef` vypíše všechno.', 'Stačí, aby soubor ~/procesy.txt nebyl prázdný.'],
        check: 'test -s "$HOME/procesy.txt"',
        successMessage: 'Vidíš, co v systému běží. To je mapa možných cílů.',
      },
      quiz: {
        questions: [
          {
            q: 'Co je PID?',
            choices: [
              { text: 'Heslo procesu', correct: false, explain: 'Ne, to je číslo procesu.' },
              { text: 'Číslo (identifikátor) běžícího procesu', correct: true, explain: 'Ano — Process ID.' },
              { text: 'Typ souboru', correct: false, explain: 'Ne.' },
            ],
          },
          {
            q: 'Proč jsou při testu zajímavé procesy běžící jako root?',
            choices: [
              { text: 'Jsou barevné', correct: false, explain: ':)' },
              { text: 'Když je zneužiješ, získáš práva roota', correct: true, explain: 'Přesně — proto se po nich pátrá.' },
              { text: 'Běží rychleji', correct: false, explain: 'S tím to nesouvisí.' },
            ],
          },
        ],
      },
    },
    {
      id: 'l1-m2-rizeni',
      level: 1,
      moduleId: 'l1-m2',
      title: 'Řízení procesů: pozadí a signály',
      subtitle: 'Modul 2 · Uživatelé a procesy',
      minutes: 8,
      schema: 'procesy',
      cards: [
        {
          heading: 'Běh na pozadí',
          body: [
            'Příkaz zakončený `&` běží na pozadí a terminál ti zůstane volný: `sleep 100 &`. Shell ti vypíše jeho PID, který si zapamatuje i proměnná `$!`.',
            '`jobs` ukáže úlohy na pozadí, `kill PID` proces ukončí. `kill -9 PID` ho zabije natvrdo. Signály jsou způsob, jak procesům „něco říct".',
          ],
        },
      ],
      why: [
        'Běh na pozadí budeš potřebovat pořád — třeba když si rozjedeš cvičnou službu a zároveň na ni útočíš z téhož terminálu. Přesně to nás čeká na vyšší úrovni.',
      ],
      defense: [
        'Procesy na pozadí (démoni) jsou častý úkryt pro škodlivý kód. Pravidelná kontrola, co běží a pod jakým účtem, pomáhá odhalit vetřelce.',
      ],
      exercise: {
        id: 'ex-l1-rizeni',
        title: 'Spusť úlohu na pozadí',
        brief: [
          'Spusť `sleep` na pozadí a jeho PID (z proměnné `$!`) si ulož do souboru. Naučíš se `&` a `$!` — budou klíčové na Úrovni 2.',
        ],
        commands: [
          { cmd: 'sleep 300 &', note: 'Spustí sleep na pozadí, vypíše PID.' },
          { cmd: 'echo $! > ~/pid.txt', note: '$! je PID posledního procesu na pozadí.' },
          { cmd: 'cat ~/pid.txt', note: 'Zkontroluj uložené PID.' },
        ],
        hints: ['Příkaz s `&` běží na pozadí.', '`$!` drží PID posledního procesu spuštěného na pozadí. Ulož ho přes `>`.'],
        check: 'test -s "$HOME/pid.txt" && grep -qE "^[0-9]+$" "$HOME/pid.txt"',
        successMessage: 'Umíš pustit věc na pozadí a znáš její PID. Přesně tohle použiješ u brute-force útoku.',
      },
      quiz: {
        questions: [
          {
            q: 'Co dělá `&` na konci příkazu?',
            choices: [
              { text: 'Spustí příkaz na pozadí', correct: true, explain: 'Ano — terminál ti zůstane volný.' },
              { text: 'Smaže výstup', correct: false, explain: 'Ne.' },
              { text: 'Zopakuje příkaz', correct: false, explain: 'Ne.' },
            ],
          },
          {
            q: 'Čím ukončíš proces podle jeho PID?',
            choices: [
              { text: '`stop PID`', correct: false, explain: 'Takový příkaz běžně není.' },
              { text: '`kill PID`', correct: true, explain: 'Ano, `kill` pošle procesu signál k ukončení.' },
              { text: '`rm PID`', correct: false, explain: 'rm maže soubory, ne procesy.' },
            ],
          },
        ],
      },
    },
  ],
}
