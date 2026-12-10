import type { Module } from '../types'

/* =========================================================================
   ÚROVEŇ 0 — Poslíček · Modul 2: Základní nástroje
   ========================================================================= */

export const module2: Module = {
  id: 'l0-m2',
  level: 0,
  title: 'Modul 2 · Základní nástroje',
  blurb: 'Jak se v Linuxu instaluje a odstraňuje software a jaké nářadí testeři používají.',
  lessons: [
    // 1 ----------------------------------------------------------------
    {
      id: 'l0-m2-instalace-sw',
      level: 0,
      moduleId: 'l0-m2',
      title: 'Instalace softwaru',
      subtitle: 'Modul 2 · Základní nástroje',
      minutes: 7,
      schema: 'software-sprava',
      cards: [
        {
          heading: 'Software se bere ze „skladu", ne z webu',
          body: [
            'Na Windows stáhneš `.exe` a klikneš na instalaci. V Linuxu je to jinak a bezpečněji: programy bereš ze **správce balíčků**, který je tahá z ověřeného **repozitáře** (sklad software dané distribuce).',
            'Na Debianu/Kali je to `apt`, na Alpine `apk`. Příklad: `sudo apt install nmap` nebo `sudo apk add nmap`. Správce sám dohledá a doinstaluje i závislosti (další knihovny, které program potřebuje).',
          ],
        },
        {
          heading: 'Pozor — tady v garáži je síť vypnutá',
          body: [
            'Instalace stahuje balíčky ze sítě. Protože ji máme schválně vypnutou, reálně se tu nic nedoinstaluje. Příkazy si ale ukážeme a procvičíme ty, které fungují i offline — třeba výpis už nainstalovaných balíčků.',
          ],
        },
      ],
      why: [
        'Správce balíčků je i bezpečnostní prvek: software z oficiálního repozitáře je podepsaný a ověřený. Stahování instalátorů z náhodných webů je naopak oblíbený způsob, jak chytit malware.',
      ],
      defense: [
        'Instaluj jen z důvěryhodných repozitářů a drž systém aktualizovaný. Každý přidaný „cizí" zdroj balíčků je další místo, kterému musíš věřit.',
      ],
      exercise: {
        id: 'ex-instalace-sw',
        title: 'Co už mám nainstalováno?',
        brief: [
          'I bez sítě se dá zjistit, co v systému je. Vypiš nainstalované balíčky a jejich počet si ulož. Poznáš `apk info` (seznam balíčků) a znovu rouru do `wc -l`.',
        ],
        commands: [
          { cmd: 'apk info', note: 'Vypíše názvy nainstalovaných balíčků.' },
          { cmd: 'apk info | wc -l', note: 'Spočítá, kolik jich je.' },
          { cmd: 'apk info | wc -l > ~/pkgs.txt', note: 'Uloží počet do souboru.' },
        ],
        hints: [
          '`apk info` čte lokální databázi, takže funguje i bez sítě.',
          'Znovu použij rouru `|` a `wc -l`, výsledek ulož přes `>`.',
        ],
        check: 'test -s "$HOME/pkgs.txt" && grep -qE "^[0-9]+$" "$HOME/pkgs.txt"',
        successMessage: 'Dobře. Víš, co v systému máš — a to je první krok, než začneš cokoli přidávat.',
      },
      quiz: {
        questions: [
          {
            q: 'Odkud bereš v Linuxu software správně a bezpečně?',
            choices: [
              { text: 'Z náhodných webů jako .exe', correct: false, explain: '.exe je Windows a náhodné weby jsou riziko.' },
              { text: 'Ze správce balíčků (apt/apk) z ověřeného repozitáře', correct: true, explain: 'Ano — ověřené, podepsané, i se závislostmi.' },
              { text: 'Opsáním kódu z papíru', correct: false, explain: 'To myslíš vážně? :)' },
            ],
          },
          {
            q: 'Co je „závislost" u balíčku?',
            choices: [
              { text: 'Poplatek za program', correct: false, explain: 'Ne, o peníze nejde.' },
              { text: 'Další knihovna/program, který instalovaný software potřebuje k běhu', correct: true, explain: 'Přesně. Správce balíčků je doinstaluje za tebe.' },
              { text: 'Virus', correct: false, explain: 'Ne.' },
            ],
          },
        ],
      },
    },

    // 2 ----------------------------------------------------------------
    {
      id: 'l0-m2-odinstalace',
      level: 0,
      moduleId: 'l0-m2',
      title: 'Odinstalace a úklid',
      subtitle: 'Modul 2 · Základní nástroje',
      minutes: 5,
      schema: 'software-sprava',
      cards: [
        {
          heading: 'Co jde nainstalovat, jde i odebrat',
          body: [
            'Odebrání je zrcadlo instalace: `sudo apt remove nmap` nebo `sudo apk del nmap`. Správce balíčků program odstraní a umí uklidit i nepotřebné závislosti.',
            'Proč to řešit? Čím míň v systému běží, tím míň je toho, co může být děravé. Bezpečáci tomu říkají **zmenšování plochy útoku** — nemít nainstalované nic, co nepotřebuješ.',
          ],
        },
      ],
      why: [
        'Každý nainstalovaný program je potenciální vstupní brána. Nepoužívané služby a nástroje jsou zbytečné riziko — proto se nepotřebný software odebírá.',
      ],
      defense: [
        'Pravidelný úklid (odebrání nepoužívaného softwaru a vypnutí nepotřebných služeb) je jedna z nejlevnějších a nejúčinnějších obran vůbec.',
      ],
      exercise: {
        id: 'ex-odinstalace',
        title: 'Je to tu, nebo ne?',
        brief: [
          'Než něco odebíráš, ověříš, jestli to vůbec máš. Zjisti, jestli je v systému nástroj `curl`, a výsledek (cestu k němu) ulož.',
        ],
        commands: [
          { cmd: 'command -v curl', note: 'Vypíše cestu k programu, pokud existuje.' },
          { cmd: 'command -v curl > ~/curl_cesta.txt', note: 'Uloží cestu do souboru.' },
        ],
        hints: [
          '`command -v NÁZEV` najde program v systému a vypíše jeho cestu.',
          'curl v Alpine je — takže soubor nebude prázdný.',
        ],
        check: 'test -s "$HOME/curl_cesta.txt"',
        successMessage: 'Fajn. Takhle před každým zásahem ověříš, s čím vlastně pracuješ.',
      },
      quiz: {
        questions: [
          {
            q: 'Co znamená „zmenšování plochy útoku"?',
            choices: [
              { text: 'Zmenšit obrazovku', correct: false, explain: 'Ne, s displejem to nesouvisí.' },
              { text: 'Mít nainstalováno a spuštěno co nejmíň zbytečného', correct: true, explain: 'Přesně — míň softwaru = míň možných děr.' },
              { text: 'Útočit z menší vzdálenosti', correct: false, explain: 'Ne.' },
            ],
          },
        ],
      },
    },

    // 3 ----------------------------------------------------------------
    {
      id: 'l0-m2-software-v-linuxu',
      level: 0,
      moduleId: 'l0-m2',
      title: 'Jak software v Linuxu funguje',
      subtitle: 'Modul 2 · Základní nástroje',
      minutes: 6,
      schema: 'software-sprava',
      cards: [
        {
          heading: 'Program je jen soubor, který se dá spustit',
          body: [
            'Spustitelné programy bývají v `/bin`, `/usr/bin` a podobně. Systém je najde podle proměnné `PATH` — seznamu adresářů, kde se hledá. Když napíšeš `ls`, shell projde `PATH` a najde program `ls`.',
            'Zjistit, kde program je: `command -v ls` nebo `which ls`. Vypsat `PATH`: `echo $PATH`.',
          ],
        },
        {
          heading: 'Proměnné prostředí',
          body: [
            '`PATH` je jedna z mnoha **proměnných prostředí** — nastavení, které platí pro tvoje sezení. Vypsat všechny: `env`. Tyhle proměnné budou důležité i později, při testování (často v nich bývají i citlivé údaje).',
          ],
        },
      ],
      why: [
        'Pochopení `PATH` a proměnných prostředí je základ. Útočníci je zneužívají — třeba podstrčením vlastního programu dřív v `PATH`, nebo čtením tajemství uložených v proměnných.',
      ],
      defense: [
        'Nikdy nedávej do `PATH` nedůvěryhodné adresáře a neukládej hesla do proměnných prostředí, pokud to nemusíš. Kontroluj, co se spouští.',
      ],
      exercise: {
        id: 'ex-software-v-linuxu',
        title: 'Zmapuj si nářadí',
        brief: [
          'Projdi pár nástrojů a zjisti, které z nich v systému jsou. Ulož si vlastní „inventář". Použiješ cyklus a `command -v`.',
        ],
        commands: [
          { cmd: 'echo $PATH', note: 'Ukáže, kde systém hledá programy.' },
          { cmd: 'for t in sh busybox curl wget nc vi grep; do command -v $t; done', note: 'Projde seznam a vypíše cesty těch, které existují.' },
          { cmd: 'for t in sh busybox curl wget nc vi grep; do command -v $t; done > ~/inventar.txt', note: 'Uloží inventář do souboru.' },
        ],
        hints: [
          'Cyklus `for t in A B C; do ... $t ...; done` projde položky jednu po druhé.',
          'Výsledek celého cyklu ulož přes `> ~/inventar.txt`.',
        ],
        check: 'test -s "$HOME/inventar.txt" && grep -q "/" "$HOME/inventar.txt"',
        successMessage: 'Paráda — napsal jsi svůj první cyklus a máš inventář nástrojů.',
      },
      quiz: {
        questions: [
          {
            q: 'K čemu slouží proměnná `PATH`?',
            choices: [
              { text: 'Určuje heslo roota', correct: false, explain: 'Ne, s heslem nesouvisí.' },
              { text: 'Seznam adresářů, kde shell hledá spustitelné programy', correct: true, explain: 'Přesně tak.' },
              { text: 'Ukládá historii příkazů', correct: false, explain: 'To dělá jiná věc (soubor historie).' },
            ],
          },
        ],
      },
    },

    // 4 ----------------------------------------------------------------
    {
      id: 'l0-m2-nejpouzivanejsi',
      level: 0,
      moduleId: 'l0-m2',
      title: 'Nejpoužívanější software',
      subtitle: 'Modul 2 · Základní nástroje',
      minutes: 6,
      schema: 'tool-categories',
      cards: [
        {
          heading: 'Co tester potřebuje denně',
          body: [
            '**Editor textu** — `nano` (jednoduchý) nebo `vi`/`vim` (mocný, ale má svoje ovládání). Budeš v nich upravovat konfiguráky a skripty.',
            '**Prohlížeč souborů a textu** — `cat`, `less`, `head`, `tail`, `grep` (hledání v textu). `grep` je jeden z nejdůležitějších — hledá vzory v souborech i výstupech.',
            '**Stahování** — `curl` a `wget` (tahají data z webu/služeb). `nc` (netcat) — „švýcarský nůž" na síť.',
          ],
        },
      ],
      why: [
        'Tyhle nástroje použiješ v každém testu. `grep` prohledá tisíce řádků logů za vteřinu, `curl` a `nc` ti dovolí „promluvit si" přímo se službou.',
      ],
      defense: [
        'Zajímavé je, že stejné nástroje (`curl`, `nc`) používají i útočníci na vašich serverech. Sledování toho, co se na stroji spouští, pomáhá odhalit nezvané hosty.',
      ],
      exercise: {
        id: 'ex-nejpouzivanejsi',
        title: 'Najdi jehlu v kupce sena',
        brief: [
          'Soubor `/etc/passwd` obsahuje účty v systému. Pomocí `grep` z něj vytáhni řádek se svým uživatelem a ulož ho. Tohle je přesně to, co děláš při průzkumu systému.',
        ],
        commands: [
          { cmd: 'cat /etc/passwd', note: 'Vypíše všechny účty (není to tajné — hesla tam nejsou).' },
          { cmd: 'grep "$(whoami)" /etc/passwd', note: 'Najde řádek s tvým uživatelem.' },
          { cmd: 'grep "$(whoami)" /etc/passwd > ~/muj_ucet.txt', note: 'Uloží ho do souboru.' },
        ],
        hints: [
          '`grep VZOR SOUBOR` vypíše řádky obsahující vzor.',
          '`$(whoami)` doplní tvoje uživatelské jméno přímo do příkazu.',
        ],
        check: 'test -s "$HOME/muj_ucet.txt" && grep -q "$(id -un)" "$HOME/muj_ucet.txt"',
        successMessage: 'Výborně. `grep` + soubor se systémovými účty — takhle vypadá úplně základní průzkum.',
      },
      quiz: {
        questions: [
          {
            q: 'K čemu se hodí `grep`?',
            choices: [
              { text: 'Ke stahování souborů', correct: false, explain: 'To je curl/wget.' },
              { text: 'K hledání vzorů (textu) v souborech a výstupech', correct: true, explain: 'Ano — jeden z nejdůležitějších nástrojů vůbec.' },
              { text: 'K mazání adresářů', correct: false, explain: 'Ne, to je rm.' },
            ],
          },
          {
            q: 'Jsou v `/etc/passwd` uložená hesla?',
            choices: [
              { text: 'Ano, v čitelné podobě', correct: false, explain: 'Naštěstí ne — to by byla katastrofa.' },
              { text: 'Ne, hesla (jejich hashe) jsou jinde (/etc/shadow)', correct: true, explain: 'Správně. passwd má účty, shadow má hashe hesel.' },
              { text: 'Záleží na náladě', correct: false, explain: ':)' },
            ],
          },
        ],
      },
    },

    // 5 ----------------------------------------------------------------
    {
      id: 'l0-m2-top10',
      level: 0,
      moduleId: 'l0-m2',
      title: 'Top nástroje testera (přehled)',
      subtitle: 'Modul 2 · Základní nástroje',
      minutes: 8,
      schema: 'tool-categories',
      cards: [
        {
          heading: 'Nářadí podle fáze testu',
          body: [
            '**Průzkum a skenování:** `nmap` (najde živé stroje, otevřené porty a služby), `netcat` (ruční spojení se službou).',
            '**Webové testování:** `Burp Suite` a `OWASP ZAP` (proxy mezi prohlížečem a webem), `sqlmap` (hledá SQL injection), `nikto` (skener webserveru).',
            '**Hesla:** `John the Ripper` a `hashcat` (lámání hashů offline), `Hydra`, `Medusa`, `Patator` (zkoušení hesel proti službě).',
            '**Komplet:** `Metasploit` (framework na zneužití zranitelností), `Wireshark` (analýza síťového provozu).',
          ],
        },
        {
          heading: 'Reálně vs. ukázkou',
          body: [
            'Část těchhle nástrojů si tady vyzkoušíš **naostro** (nmap-styl průzkumu, netcat, lámání hesel vlastním skriptem). Velké balíky jako Metasploit nebo Burp se do malého prohlížečového Linuxu nevejdou — ty ukážeme **popisně a jako označenou SIMULACI**, ať víš, jak vypadají a k čemu jsou.',
          ],
        },
      ],
      why: [
        'Znát mapu nástrojů ti ušetří čas: víš, co na kterou práci sáhnout. Nemusíš umět všechny — stačí vědět, který k čemu je, a ten si nastudovat, až ho budeš potřebovat.',
      ],
      defense: [
        'Obránci používají ty samé nástroje na vlastní systémy — proaktivní skenování a lámání vlastních hesel odhalí slabiny dřív než útočník.',
      ],
      quiz: {
        questions: [
          {
            q: 'Který nástroj použiješ na zjištění otevřených portů a služeb?',
            choices: [
              { text: '`nmap`', correct: true, explain: 'Ano — nmap je klasika na skenování portů a služeb.' },
              { text: '`nano`', correct: false, explain: 'To je textový editor.' },
              { text: '`grep`', correct: false, explain: 'grep hledá v textu, neskenuje síť.' },
            ],
          },
          {
            q: 'Jaký je rozdíl mezi John the Ripper a Hydrou?',
            choices: [
              { text: 'Žádný, jsou totožné', correct: false, explain: 'Nejsou — fungují jinak.' },
              { text: 'John láme hashe offline, Hydra zkouší hesla proti živé službě (online)', correct: true, explain: 'Přesně — offline vs. online útok. K tomu se dostaneme na Úrovni 2.' },
              { text: 'John je na Windows, Hydra na Linux', correct: false, explain: 'Oba běží na Linuxu.' },
            ],
          },
        ],
      },
    },

    // 6 ----------------------------------------------------------------
    {
      id: 'l0-m2-detaily',
      level: 0,
      moduleId: 'l0-m2',
      title: 'Detail nástroje: nápověda a manuál',
      subtitle: 'Modul 2 · Základní nástroje',
      minutes: 6,
      schema: 'command-anatomy',
      cards: [
        {
          heading: 'Nikdy si nepamatuj všechno',
          body: [
            'Žádný tester nezná zpaměti všechny přepínače. Místo toho umí **najít si je**. Dva způsoby:',
            '`příkaz --help` — rychlý přehled přepínačů (např. `grep --help`).',
            '`man příkaz` — podrobný manuál (ne vždy je v malém systému k dispozici; pak pomůže `--help` nebo `busybox příkaz --help`).',
          ],
        },
        {
          heading: 'Čti výstup',
          body: [
            'Nejcennější dovednost není psát příkazy, ale **číst, co ti systém odpoví**. Chybová hláška obvykle přesně řekne, co je špatně — stačí ji nepřeskakovat.',
          ],
        },
      ],
      why: [
        'Schopnost rychle si dohledat použití nástroje je důležitější než paměť. Nástrojů jsou stovky a pořád přibývají — klíčové je umět se v nich zorientovat.',
      ],
      defense: [
        'Čtení logů a chybových hlášek je i obranná dovednost. Většina průniků zanechá stopy — jen je někdo musí umět přečíst.',
      ],
      exercise: {
        id: 'ex-detaily',
        title: 'Vytáhni si nápovědu',
        brief: [
          'Zjisti, jaké přepínače má `grep`, a ulož si prvních pár řádků nápovědy. Procvičíš `--help` a omezení výstupu přes `head`.',
        ],
        commands: [
          { cmd: 'grep --help', note: 'Vypíše nápovědu ke grepu.' },
          { cmd: 'grep --help 2>&1 | head -n 5', note: 'Jen prvních 5 řádků (2>&1 svede i chybový výstup do roury).' },
          { cmd: 'grep --help 2>&1 | head -n 5 > ~/napoveda.txt', note: 'Uloží je do souboru.' },
        ],
        hints: [
          '`head -n 5` nechá jen prvních pět řádků.',
          '`2>&1` přesměruje i chybový výstup — některé programy píšou nápovědu tam.',
        ],
        check: 'test -s "$HOME/napoveda.txt"',
        successMessage: 'Super. Tohle je návyk, který tě bude provázet celou cestu: neznáš → dohledáš.',
      },
      quiz: {
        questions: [
          {
            q: 'Jak nejrychleji zjistíš přepínače neznámého příkazu?',
            choices: [
              { text: 'Hádáním', correct: false, explain: 'Pomalé a nespolehlivé.' },
              { text: 'Zkusíš `příkaz --help` nebo `man příkaz`', correct: true, explain: 'Přesně — nápověda a manuál jsou první zastávka.' },
              { text: 'Restartuješ počítač', correct: false, explain: ':)' },
            ],
          },
        ],
      },
      furtherLinks: [
        { label: 'OWASP Juice Shop', url: 'https://owasp.org/www-project-juice-shop/', note: 'záměrně zranitelná webová aplikace na trénink' },
        { label: 'Hack The Box', url: 'https://www.hackthebox.com', note: 'cvičné stroje pro pokročilejší' },
      ],
    },
  ],
}
