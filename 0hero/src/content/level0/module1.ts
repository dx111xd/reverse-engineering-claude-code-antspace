import type { Module } from '../types'

/* =========================================================================
   ÚROVEŇ 0 — Poslíček · Modul 1: Začínáme
   Texty vlastními slovy. Struktura vychází z osnovy (§1/§3).
   Cvičení jsou reálná — běží v Alpine (busybox) uvnitř garáže, offline.
   ========================================================================= */

export const module1: Module = {
  id: 'l0-m1',
  level: 0,
  title: 'Modul 1 · Začínáme',
  blurb: 'Co je tahle hra zač, co je Kali, jak si pořídit systém a první příkazy.',
  lessons: [
    // ---------------------------------------------------------------- 1
    {
      id: 'l0-m1-uvod',
      level: 0,
      moduleId: 'l0-m1',
      title: 'Úvod: vítej v garáži',
      subtitle: 'Modul 1 · Začínáme',
      minutes: 6,
      schema: 'pentest-flow',
      cards: [
        {
          heading: 'O čem to celé je',
          body: [
            'Pentesting (penetrační testování) je **legální a placené** hledání děr v systémech — ale se svolením majitele. Děláš přesně to, co by udělal zloděj, jenže na férovku: najdeš slabinu, nahlásíš ji a pomůžeš ji zalepit dřív, než ji zneužije někdo zlý.',
            'Tahle učebnice tě provede od úplné nuly (`Poslíček`) až po úroveň `HERO`, kdy sám otestuješ cvičný stroj od průzkumu po report.',
          ],
        },
        {
          heading: 'Proč je to tu „naostro"',
          body: [
            'Vpravo (na mobilu nahoře) máš **terminál se skutečným Linuxem** přímo v prohlížeči. Není to video ani atrapa — co napíšeš, to se opravdu provede.',
            'Síť je schválně **vypnutá**. Všechny cvičné cíle běží bezpečně uvnitř téhle garáže na adrese `127.0.0.1` (to je „tady u mě doma"). Nikdy netrénujeme na cizím.',
          ],
        },
      ],
      why: [
        'Firmy platí testery za to, aby našli slabiny dřív než útočníci. Je to normální řemeslo — jako když si necháš prověřit zámky u dveří, než tě někdo vykrade.',
      ],
      defense: [
        'Nejlepší obrana začíná tím, že myslíš jako útočník. Čím líp rozumíš tomu, jak se věci lámou, tím líp je umíš postavit tak, aby držely.',
      ],
      exercise: {
        id: 'ex-uvod',
        title: 'První zápis do garáže',
        brief: [
          'Nastartuj motor a napiš do svého domovského adresáře krátký vzkaz. Naučíš se dvě věci: `echo` (vypiš text) a `>` (ulož výstup do souboru).',
        ],
        commands: [
          { cmd: 'echo "Tady Tommy, garáž jede." > ~/ahoj.txt', note: 'Zapíše text do souboru ahoj.txt v domovském adresáři (~).' },
          { cmd: 'cat ~/ahoj.txt', note: 'Vypíše obsah souboru zpátky na obrazovku.' },
        ],
        hints: [
          'Znak `~` je zkratka pro tvůj domovský adresář (/home/user).',
          'Šipka `>` přesměruje výstup příkazu do souboru. Když soubor neexistuje, vytvoří se.',
        ],
        check: 'test -s "$HOME/ahoj.txt"',
        successMessage: 'Paráda — soubor je na světě. Právě jsi poprvé něco uložil v reálném Linuxu.',
      },
      quiz: {
        questions: [
          {
            q: 'Co je u pentestingu to nejdůležitější, aby šlo o legální činnost?',
            choices: [
              { text: 'Mít rychlý počítač', correct: false, explain: 'Výkon se hodí, ale legalitu neřeší.' },
              { text: 'Písemný souhlas majitele a jasně daný rozsah', correct: true, explain: 'Přesně tak. Bez svolení a rozsahu je to trestný čin, ne test.' },
              { text: 'Použít co nejvíc nástrojů', correct: false, explain: 'Počet nástrojů s legalitou nesouvisí.' },
            ],
          },
          {
            q: 'Proč cvičíme na `127.0.0.1`?',
            choices: [
              { text: 'Je to nejrychlejší adresa na internetu', correct: false, explain: '127.0.0.1 není na internetu — je to tvůj vlastní počítač.' },
              { text: 'Protože je to „tady u mě", takže neohrožujeme nikoho cizího', correct: true, explain: 'Správně. Loopback zůstává uvnitř tvého systému.' },
              { text: 'Protože je zadarmo', correct: false, explain: 'O peníze tu nejde.' },
            ],
          },
        ],
      },
    },

    // ---------------------------------------------------------------- 2
    {
      id: 'l0-m1-co-je-kali',
      level: 0,
      moduleId: 'l0-m1',
      title: 'Co je Kali Linux',
      subtitle: 'Modul 1 · Začínáme',
      minutes: 7,
      schema: 'co-je-kali',
      cards: [
        {
          heading: 'Kali = Linux + kufřík nástrojů',
          body: [
            'Kali Linux je **distribuce Linuxu** (postavená na Debianu) s předinstalovaným balíkem nástrojů pro bezpečnostní testování. Není to žádná magie — je to obyčejný operační systém, do kterého někdo dopředu naskládal to správné nářadí.',
            'Tady v garáži běží kvůli velikosti a rychlosti odlehčený Linux (Alpine) se skutečným jádrem. **Není to plné Kali** — některé velké nástroje si ukážeme jinak a vždy to poctivě označíme. Základy Linuxu jsou ale úplně stejné.',
          ],
        },
        {
          heading: 'Co je „distribuce"',
          body: [
            'Linux je jádro systému. „Distribuce" je jádro + program navrch + předvybraný software, zabalené dohromady. Debian, Ubuntu, Alpine i Kali jsou všechno distribuce Linuxu — liší se tím, co mají přibalené a jak.',
          ],
        },
      ],
      why: [
        'Mít nástroje pohromadě šetří čas. Místo aby sis sám sháněl a nastavoval padesát programů, dostaneš je připravené a odladěné, aby spolu fungovaly.',
      ],
      defense: [
        'Ty samé nástroje, co používá útočník, používá i obránce — na kontrolu vlastních systémů. Rozdíl je v povolení a v úmyslu.',
      ],
      exercise: {
        id: 'ex-co-je-kali',
        title: 'Co to tu vlastně běží?',
        brief: [
          'Zjisti, jaký systém a architektura běží uvnitř garáže, a ulož architekturu do souboru. Poznáš příkaz `uname` a soubor `/etc/os-release`.',
        ],
        commands: [
          { cmd: 'uname -a', note: 'Vypíše jádro, verzi a architekturu.' },
          { cmd: 'cat /etc/os-release', note: 'Ukáže, o jakou distribuci jde.' },
          { cmd: 'uname -m > ~/arch.txt', note: 'Uloží samotnou architekturu (např. aarch64) do souboru.' },
        ],
        hints: [
          '`uname -m` vypíše jen architekturu stroje.',
          'Nezapomeň na `>` pro uložení do ~/arch.txt.',
        ],
        check: 'test -s "$HOME/arch.txt"',
        successMessage: 'Výborně. Víš, na jakém železe (resp. emulovaném železe) jedeš.',
      },
      quiz: {
        questions: [
          {
            q: 'Na čem je Kali Linux postavené?',
            choices: [
              { text: 'Na Windows', correct: false, explain: 'Kali je Linux, ne Windows.' },
              { text: 'Na Debianu (což je Linux)', correct: true, explain: 'Ano, Kali vychází z Debianu.' },
              { text: 'Je to úplně samostatný systém od nuly', correct: false, explain: 'Ne — staví na Debianu a přidává nástroje.' },
            ],
          },
          {
            q: 'Co znamená „distribuce Linuxu"?',
            choices: [
              { text: 'Placená verze Linuxu', correct: false, explain: 'Většina distribucí je zdarma; o cenu nejde.' },
              { text: 'Jádro + software zabalené do hotového systému', correct: true, explain: 'Přesně. Distribuce je připravený balík.' },
              { text: 'Antivirus pro Linux', correct: false, explain: 'To s distribucí nesouvisí.' },
            ],
          },
        ],
      },
    },

    // ---------------------------------------------------------------- 3
    {
      id: 'l0-m1-stazeni',
      level: 0,
      moduleId: 'l0-m1',
      title: 'Jak si pořídit systém',
      subtitle: 'Modul 1 · Začínáme',
      minutes: 5,
      schema: 'ziskat-system',
      cards: [
        {
          heading: 'Nemusíš nic mazat ani riskovat',
          body: [
            'Pro trénink nechceš sahat na svůj hlavní systém. Běžné cesty, jak si pořídit Linux na hraní:',
            '**Virtuál (VM)** — systém běží v okně jako „počítač v počítači". Nejčastější volba, nic si nerozbiješ.',
            '**Live USB** — nastartuješ systém z flashky, bez instalace. Po vypnutí je vše pryč.',
            '**Prohlížeč** — přesně tahle garáž. Nic neinstaluješ, běží to hned.',
          ],
        },
        {
          heading: 'Kde se to bere',
          body: [
            'Oficiální systémy se stahují **jen z oficiálních stránek projektu** a ověřují se kontrolním součtem (hash), aby ses ujistil, že ti někdo nepodstrčil upravený obraz. Stahování odjinud je klasická cesta, jak si pustit do systému něco, co tam nechceš.',
          ],
        },
      ],
      why: [
        'Oddělené prostředí (virtuál, live, prohlížeč) znamená, že můžeš bezpečně experimentovat. Když něco rozbiješ, zahodíš to a začneš znovu — tvůj skutečný systém se nic nedozví.',
      ],
      defense: [
        'Vždy ověřuj původ a hash staženého obrazu. Podvržený instalační soubor je jeden z nejstarších triků, jak dostat malware na cizí stroj.',
      ],
      quiz: {
        questions: [
          {
            q: 'Proč je dobré trénovat ve virtuálu nebo v prohlížeči, ne na hlavním systému?',
            choices: [
              { text: 'Je to rychlejší', correct: false, explain: 'Ne nutně — jde hlavně o bezpečí.' },
              { text: 'Když něco rozbiješ, tvůj skutečný systém to neohrozí', correct: true, explain: 'Přesně. Oddělené prostředí je bezpečné hřiště.' },
              { text: 'Virtuál má lepší grafiku', correct: false, explain: 'S tím to nesouvisí.' },
            ],
          },
          {
            q: 'Co bys měl udělat po stažení oficiálního obrazu systému?',
            choices: [
              { text: 'Hned ho smazat', correct: false, explain: 'To nedává smysl.' },
              { text: 'Ověřit kontrolní součet (hash), že obraz nikdo neupravil', correct: true, explain: 'Ano — hash potvrdí, že máš pravý, nepozměněný obraz.' },
              { text: 'Nahrát ho na sociální síť', correct: false, explain: 'To s bezpečností nesouvisí.' },
            ],
          },
        ],
      },
    },

    // ---------------------------------------------------------------- 4
    {
      id: 'l0-m1-instalace',
      level: 0,
      moduleId: 'l0-m1',
      title: 'Instalace a první rozhlédnutí',
      subtitle: 'Modul 1 · Začínáme',
      minutes: 7,
      schema: 'ziskat-system',
      cards: [
        {
          heading: 'Instalace v kostce',
          body: [
            'Při klasické instalaci do virtuálu projdeš průvodcem: jazyk, klávesnice, disk, uživatel a heslo. U nás v garáži nic instalovat nemusíš — systém je připravený a startuje tlačítkem.',
            'Místo klikání si radši zvykneme na to, jak se v hotovém Linuxu rozhlédnout.',
          ],
        },
        {
          heading: 'V Linuxu je (skoro) všechno soubor',
          body: [
            'Systém je strom adresářů začínající v kořeni `/`. Pár míst, která uvidíš pořád: `/etc` (nastavení), `/home` (domovy uživatelů), `/bin` a `/usr/bin` (programy), `/tmp` (dočasné soubory).',
          ],
        },
      ],
      why: [
        'Než začneš něco testovat, musíš se v systému umět pohybovat a vědět, kde co leží. Je to jako naučit se rozložení dílny, než sáhneš po nářadí.',
      ],
      defense: [
        'Dobře nastavená práva k adresářům jako `/etc` jsou základ obrany — rozhodují o tom, kdo smí měnit nastavení systému.',
      ],
      exercise: {
        id: 'ex-instalace',
        title: 'Rozhlédni se po systému',
        brief: [
          'Podívej se do kořene systému a zjisti, kolik položek je v adresáři `/etc` (tam bydlí nastavení). Výsledek ulož. Potkáš příkaz `ls`, rouru `|` a `wc -l` (spočítej řádky).',
        ],
        commands: [
          { cmd: 'ls /', note: 'Vypíše obsah kořenového adresáře.' },
          { cmd: 'ls /etc | wc -l', note: 'Spočítá položky v /etc (ls dá seznam, wc -l spočítá řádky).' },
          { cmd: 'ls /etc | wc -l > ~/etc_count.txt', note: 'Uloží počet do souboru.' },
        ],
        hints: [
          'Roura `|` pošle výstup levého příkazu jako vstup pravého.',
          '`wc -l` spočítá počet řádků.',
        ],
        check: 'test -s "$HOME/etc_count.txt" && grep -qE "^[0-9]+$" "$HOME/etc_count.txt"',
        successMessage: 'Super — právě jsi poprvé spojil dva příkazy rourou a uložil výsledek.',
      },
      quiz: {
        questions: [
          {
            q: 'Čím začíná strom adresářů v Linuxu?',
            choices: [
              { text: 'Písmenem C:', correct: false, explain: 'To je Windows. Linux používá kořen `/`.' },
              { text: 'Kořenem `/`', correct: true, explain: 'Správně — vše visí pod `/`.' },
              { text: 'Složkou Plocha', correct: false, explain: 'Ne, kořen je `/`.' },
            ],
          },
          {
            q: 'Co dělá roura `|` v příkazu `ls /etc | wc -l`?',
            choices: [
              { text: 'Smaže adresář /etc', correct: false, explain: 'Rozhodně ne — nic nemaže.' },
              { text: 'Pošle výstup `ls` jako vstup do `wc -l`', correct: true, explain: 'Ano, roura spojuje příkazy za sebe.' },
              { text: 'Spustí dva příkazy nezávisle', correct: false, explain: 'Ne — propojí je, výstup jednoho jde do druhého.' },
            ],
          },
        ],
      },
    },

    // ---------------------------------------------------------------- 5
    {
      id: 'l0-m1-prikazy',
      level: 0,
      moduleId: 'l0-m1',
      title: 'Nejdůležitější příkazy',
      subtitle: 'Modul 1 · Začínáme',
      minutes: 9,
      schema: 'command-anatomy',
      cards: [
        {
          heading: 'Stavba příkazu',
          body: [
            'Příkaz má obvykle tvar: **příkaz** + **přepínače** + **cíl**. Třeba `ls -la /etc`: `ls` je co udělat (vypiš), `-la` je jak (dlouze a včetně skrytých), `/etc` je na čem.',
            'Přepínače začínají pomlčkou (`-l`) nebo dvěma (`--all`). Dají se spojovat: `-la` je totéž co `-l -a`.',
          ],
        },
        {
          heading: 'Nářadí, co použiješ pořád',
          body: [
            '`pwd` — kde jsem. `ls` — co je tady. `cd` — přejdi jinam. `cat` — vypiš soubor. `mkdir` — vytvoř složku. `touch` — vytvoř prázdný soubor. `rm` — smaž (opatrně!). `cp`/`mv` — kopíruj/přesuň.',
            'Nápověda ke každému příkazu: zkus `ls --help`. Když si nevíš rady s čímkoli, pomoc je vždy na dosah.',
          ],
        },
      ],
      why: [
        'Terminál je pracovní stůl testera. Klikání myší je pomalé a nedá se zautomatizovat — příkazy jo. Až budeš chtít udělat totéž na stovce souborů, oceníš, že to umíš napsat.',
      ],
      defense: [
        'Pozor na `rm`. Smazané soubory se v terminálu nevrací do koše. Než něco mažeš, vždy se podívej, co mažeš (`ls`), hlavně se `*` (hvězdičkou).',
      ],
      exercise: {
        id: 'ex-prikazy',
        title: 'Zařiď si koutek v garáži',
        brief: [
          'Vytvoř si v domovském adresáři složku `garaz` a v ní prázdný soubor `nalez.txt`. Procvičíš `mkdir`, `cd` a `touch`.',
        ],
        commands: [
          { cmd: 'mkdir ~/garaz', note: 'Vytvoří složku garaz v domově.' },
          { cmd: 'cd ~/garaz', note: 'Přejde do ní.' },
          { cmd: 'touch nalez.txt', note: 'Vytvoří prázdný soubor.' },
          { cmd: 'ls -la ~/garaz', note: 'Zkontroluje, co v ní je.' },
        ],
        hints: [
          '`mkdir` vytvoří adresář, `touch` prázdný soubor.',
          'Soubor musí být uvnitř ~/garaz, ne jinde.',
        ],
        check: 'test -d "$HOME/garaz" && test -f "$HOME/garaz/nalez.txt"',
        successMessage: 'Máš svůj koutek. Tohle je přesně to, co budeš dělat pořád — vytvářet a organizovat soubory.',
      },
      quiz: {
        questions: [
          {
            q: 'V příkazu `ls -la /etc` je `-la`:',
            choices: [
              { text: 'Název souboru', correct: false, explain: 'Ne, to je přepínač.' },
              { text: 'Přepínače (jak příkaz pracuje)', correct: true, explain: 'Ano — `-l` dlouhý výpis, `-a` i skryté.' },
              { text: 'Adresa na internetu', correct: false, explain: 'Ne.' },
            ],
          },
          {
            q: 'Který příkaz vytvoří novou složku?',
            choices: [
              { text: '`touch`', correct: false, explain: '`touch` vytvoří prázdný *soubor*, ne složku.' },
              { text: '`mkdir`', correct: true, explain: 'Správně, `mkdir` = make directory.' },
              { text: '`cat`', correct: false, explain: '`cat` vypisuje obsah souboru.' },
            ],
          },
          {
            q: 'Proč být opatrný u `rm`?',
            choices: [
              { text: 'Je pomalý', correct: false, explain: 'Rychlost není problém.' },
              { text: 'Smazané soubory nejdou snadno vrátit (není koš)', correct: true, explain: 'Přesně — v terminálu `rm` maže natvrdo.' },
              { text: 'Potřebuje internet', correct: false, explain: 'Ne, `rm` funguje offline.' },
            ],
          },
        ],
      },
    },

    // ---------------------------------------------------------------- 6
    {
      id: 'l0-m1-po-instalaci',
      level: 0,
      moduleId: 'l0-m1',
      title: 'Co udělat po instalaci',
      subtitle: 'Modul 1 · Začínáme',
      minutes: 7,
      schema: 'po-instalaci',
      cards: [
        {
          heading: 'První tři kroky v novém systému',
          body: [
            '**1) Aktualizuj.** Nejdřív stáhneš seznam balíčků a nové verze. Na Debianu/Kali: `sudo apt update && sudo apt upgrade`. Na Alpine: `sudo apk update && sudo apk upgrade`. (Tady v garáži je síť vypnutá, takže se reálně nic nestáhne — ale příkaz si ukážeme.)',
            '**2) Neběhej pořád jako root.** Root je všemocný účet. Pro běžnou práci používej normálního uživatele a mocné věci spouštěj přes `sudo` jen když je potřeba.',
            '**3) Rozhlédni se po nářadí.** Zjisti, co máš po ruce a co si případně doinstaluješ.',
          ],
        },
        {
          heading: 'Root vs. běžný uživatel',
          body: [
            '`root` (uživatel číslo 0) může úplně všechno — i rozbít systém jediným překlepem. Běžný uživatel má omezení, která tě chrání před vlastní chybou i před útočníkem. `sudo` je způsob, jak na chvíli „půjčit" rootovská práva na jeden příkaz.',
          ],
        },
      ],
      why: [
        'Čerstvě nainstalovaný systém bývá nejzranitelnější — ještě nemá záplaty. Aktualizace je úplně první věc, kterou dělá i útočník *proti* tobě: hledá neaktualizované, děravé systémy.',
      ],
      defense: [
        'Pravidelné aktualizace zavřou většinu známých děr. Běh pod běžným uživatelem (ne rootem) výrazně zmenší škody, když se něco pokazí nebo když tě někdo napálí.',
      ],
      exercise: {
        id: 'ex-po-instalaci',
        title: 'Kdo vlastně jsi?',
        brief: [
          'Ověř si, pod jakým účtem jsi přihlášený a jestli (ne)jsi root. Použiješ `id` a `whoami`. Pro splnění ulož svoje uživatelské jméno do souboru.',
        ],
        commands: [
          { cmd: 'whoami', note: 'Vypíše tvoje uživatelské jméno.' },
          { cmd: 'id', note: 'Ukáže uživatele, jeho číslo (uid) a skupiny.' },
          { cmd: 'whoami > ~/kdo.txt', note: 'Uloží jméno do souboru.' },
        ],
        hints: [
          'Root má uid 0. Běžný uživatel má uid 1000 a výš.',
          'Ulož výstup `whoami` do ~/kdo.txt pomocí `>`.',
        ],
        check: 'test -s "$HOME/kdo.txt" && [ "$(id -u)" != "0" ]',
        successMessage: 'Dobře. Jsi běžný uživatel (ne root) — přesně jak to má být pro bezpečnou práci.',
      },
      quiz: {
        questions: [
          {
            q: 'Co bys měl udělat jako úplně první věc v čerstvě nainstalovaném systému?',
            choices: [
              { text: 'Nainstalovat hry', correct: false, explain: 'To fakt počká.' },
              { text: 'Aktualizovat systém (update + upgrade)', correct: true, explain: 'Ano — čerstvý systém nemá záplaty a je nejzranitelnější.' },
              { text: 'Smazat /etc', correct: false, explain: 'Tím bys rozbil nastavení systému. Nikdy.' },
            ],
          },
          {
            q: 'Proč nepracovat pořád jako root?',
            choices: [
              { text: 'Root je pomalý', correct: false, explain: 'Rychlost s tím nesouvisí.' },
              { text: 'Jediný překlep nebo útok může rovnou rozbít celý systém', correct: true, explain: 'Přesně — běžný uživatel tě chrání před velkými škodami.' },
              { text: 'Root neumí spouštět programy', correct: false, explain: 'Umí všechno — v tom je právě ten problém.' },
            ],
          },
        ],
      },
      furtherLinks: [
        { label: 'TryHackMe', url: 'https://tryhackme.com', note: 'interaktivní výukové místnosti pro začátečníky' },
        { label: 'OverTheWire: Bandit', url: 'https://overthewire.org/wargames/bandit/', note: 'skvělý trénink základů terminálu' },
      ],
    },
  ],
}
