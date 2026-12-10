import type { Module } from '../types'

/* =========================================================================
   ÚROVEŇ 0 — Poslíček · Modul 3: Etika a zákon
   § 230 ověřen: zákon č. 40/2009 Sb., trestní zákoník — Neoprávněný přístup
   k počítačovému systému a nosiči informací. Obsah je orientační, ne právní rada.
   ========================================================================= */

export const module3: Module = {
  id: 'l0-m3',
  level: 0,
  title: 'Modul 3 · Etika a zákon',
  blurb: 'Čára mezi testerem a zločincem: souhlas, rozsah, zákon a vlastní bezpečná laboratoř.',
  lessons: [
    // 1 ----------------------------------------------------------------
    {
      id: 'l0-m3-souhlas-rozsah',
      level: 0,
      moduleId: 'l0-m3',
      title: 'Souhlas a rozsah testu',
      subtitle: 'Modul 3 · Etika a zákon',
      minutes: 8,
      schema: 'ethics-scope',
      cards: [
        {
          heading: 'Jediný rozdíl mezi testerem a zlodějem je povolení',
          body: [
            'Technicky děláš to samé, co útočník. Co z toho dělá legální práci, je **písemný souhlas majitele** a jasně daný **rozsah** — co přesně smíš testovat, kde a jak.',
            'Bez souhlasu to není test, ale trestný čin. Žádné „chtěl jsem jen pomoct" to nezachrání.',
          ],
        },
        {
          heading: 'Co má obsahovat zadání testu',
          body: [
            '**Cíle** — které konkrétní stroje/adresy/aplikace (a které NE).',
            '**Čas** — kdy smíš testovat (třeba jen v noci, mimo provoz).',
            '**Meze** — co se nesmí: žádné mazání dat, žádné DoS (shazování služeb), žádné sahání na reálné zákazníky.',
            '**Kontakt** — komu hned zavoláš, když narazíš na něco vážného nebo něco omylem rozbiješ.',
          ],
        },
      ],
      why: [
        'Jasný rozsah chrání obě strany: tebe před obviněním, že jsi šel za hranici, a zákazníka před nečekanými škodami. Profesionální test vždy stojí na papíru, ne na důvěře.',
      ],
      defense: [
        'I jako firma: než někoho pustíš testovat, dej mu jasný rozsah a smlouvu. A ověř si, že „tester", který ti píše, že našel díru, nejedná bez pověření.',
      ],
      exercise: {
        id: 'ex-souhlas-rozsah',
        title: 'Sepiš si pravidla zakázky',
        brief: [
          'Dobrý zvyk od první minuty: než na něco sáhneš, zapiš si rozsah. Vytvoř soubor `~/scope.txt` se třemi řádky — cíl, souhlas a meze. (Je to cvičná, smyšlená zakázka na naši garáž.)',
        ],
        commands: [
          { cmd: 'echo "CIL=127.0.0.1" > ~/scope.txt', note: 'První řádek: co testuju.' },
          { cmd: 'echo "SOUHLAS=ano" >> ~/scope.txt', note: 'Druhý řádek (>> připisuje, nepřepisuje).' },
          { cmd: 'echo "MEZE=nic-nemazat" >> ~/scope.txt', note: 'Třetí řádek: co se nesmí.' },
          { cmd: 'cat ~/scope.txt', note: 'Zkontroluj, co máš.' },
        ],
        hints: [
          'Pozor na rozdíl: `>` vytvoří/přepíše soubor, `>>` připisuje na konec.',
          'Soubor musí obsahovat řádky s CIL a SOUHLAS.',
        ],
        check: 'grep -q "CIL=" "$HOME/scope.txt" && grep -qi "SOUHLAS=ano" "$HOME/scope.txt"',
        successMessage: 'Přesně tak se to dělá. Rozsah na papíře (nebo v souboru) je první věc každého slušného testu.',
      },
      quiz: {
        questions: [
          {
            q: 'Co dělá z penetračního testu legální činnost?',
            choices: [
              { text: 'Že jsi hodný člověk', correct: false, explain: 'Dobrý úmysl bohužel nestačí.' },
              { text: 'Písemný souhlas majitele a jasně daný rozsah', correct: true, explain: 'Přesně — povolení a rozsah jsou základ.' },
              { text: 'Že to nikdo nezjistí', correct: false, explain: 'To je naopak přitěžující okolnost.' },
            ],
          },
          {
            q: 'Co znamená „rozsah" (scope) testu?',
            choices: [
              { text: 'Jak velký máš monitor', correct: false, explain: ':)' },
              { text: 'Přesné vymezení, co, kde a jak smíš testovat (a co ne)', correct: true, explain: 'Ano — hranice, které nesmíš překročit.' },
              { text: 'Počet nalezených chyb', correct: false, explain: 'Ne, to je výsledek, ne rozsah.' },
            ],
          },
        ],
      },
    },

    // 2 ----------------------------------------------------------------
    {
      id: 'l0-m3-zakon',
      level: 0,
      moduleId: 'l0-m3',
      title: 'Zákon: § 230 trestního zákoníku',
      subtitle: 'Modul 3 · Etika a zákon',
      minutes: 8,
      schema: 'ethics-scope',
      cards: [
        {
          heading: 'Co říká zákon (ČR)',
          body: [
            'V Česku řeší neoprávněný přístup k počítačům hlavně **§ 230 zákona č. 40/2009 Sb. (trestní zákoník)** — „Neoprávněný přístup k počítačovému systému a nosiči informací".',
            'Zjednodušeně: kdo **překoná bezpečnostní opatření** a získá tím **neoprávněný** přístup k počítačovému systému nebo jeho části, může dostat **až dva roky vězení**, zákaz činnosti nebo propadnutí věci. Tresty rostou, když získaná data zneužije, změní, smaže, způsobí škodu nebo tím získá prospěch.',
          ],
        },
        {
          heading: 'Navazující paragrafy',
          body: [
            '**§ 231** — opatřování a držení přístupových zařízení a hesel (třeba shromažďování cizích hesel). **§ 232** — poškození záznamu v počítačovém systému z nedbalosti.',
            'Klíčové slovo je pořád **„neoprávněně"**. Se souhlasem a v rozsahu = legální test. Bez souhlasu = trestný čin, i když jsi nic nerozbil.',
          ],
        },
        {
          heading: 'Malý disclaimer',
          body: [
            'Tohle je zjednodušené shrnutí pro orientaci, **ne právní rada**. Úplné a aktuální znění najdeš ve Sbírce zákonů (např. na webu `zakonyprolidi.cz`). Zákony se mění — u vážných věcí se poraď s právníkem.',
          ],
        },
      ],
      why: [
        'Není to strašení — je to tvoje ochrana. Když víš, kde je čára, můžeš u ní sebevědomě pracovat a nepřekročit ji. Spousta „jen jsem to zkoušel" skončila u soudu.',
      ],
      defense: [
        'Z pohledu firmy: logy a bezpečnostní opatření nejsou jen technická věc — jsou i důkazem „překonání ochrany" podle zákona. Dobře nastavené logování pomáhá případ dotáhnout.',
      ],
      quiz: {
        questions: [
          {
            q: 'Který paragraf v ČR řeší neoprávněný přístup k počítačovému systému?',
            choices: [
              { text: '§ 230 trestního zákoníku (40/2009 Sb.)', correct: true, explain: 'Správně — „Neoprávněný přístup k počítačovému systému a nosiči informací".' },
              { text: '§ 1 autorského zákona', correct: false, explain: 'To je o autorských dílech, ne o přístupu k systémům.' },
              { text: 'Žádný, počítače zákon neřeší', correct: false, explain: 'Opak je pravdou — řeší je výslovně.' },
            ],
          },
          {
            q: 'Dopustíš se trestného činu, i když jen „nakoukneš" bez povolení a nic nerozbiješ?',
            choices: [
              { text: 'Ne, dokud nic nepoškodím, je to v pohodě', correct: false, explain: 'Omyl — samotný neoprávněný přístup po překonání ochrany je trestný.' },
              { text: 'Ano, samotný neoprávněný přístup je trestný', correct: true, explain: 'Přesně. Klíčové slovo je „neoprávněně", ne „škoda".' },
              { text: 'Záleží, jestli mě chytí', correct: false, explain: 'Trestnost nezávisí na tom, jestli tě chytí.' },
            ],
          },
        ],
      },
    },

    // 3 ----------------------------------------------------------------
    {
      id: 'l0-m3-vlastni-lab',
      level: 0,
      moduleId: 'l0-m3',
      title: 'Vlastní laboratoř',
      subtitle: 'Modul 3 · Etika a zákon',
      minutes: 7,
      schema: 'vlastni-lab',
      cards: [
        {
          heading: 'Kde trénovat, aby to bylo legální i bezpečné',
          body: [
            'Chceš útočit beze strachu? Postav si **vlastní laboratoř** — všechno je tvoje, takže máš souhlas sám od sebe a nic cizího neohrozíš.',
            'Typická sestava: jeden **útočný stroj** (Kali — nebo tahle garáž), jeden nebo víc **cvičných cílů** se záměrně slabými místy, a **oddělená síť**, ze které nic neuteče ven.',
          ],
        },
        {
          heading: 'Hotové zranitelné cíle',
          body: [
            'Nemusíš si slabiny vymýšlet — existují připravené „oběti" na trénink: **OWASP Juice Shop** a **DVWA** (zranitelné weby), **Metasploitable** (celý zranitelný server). A hotové výukové platformy: **TryHackMe**, **Hack The Box**.',
            'Tady v garáži jsme ti laboratoř postavili rovnou do prohlížeče: cvičné cíle poběží na `127.0.0.1` uvnitř virtuálu, bezpečně a offline.',
          ],
        },
      ],
      why: [
        'Ve vlastní laboratoři můžeš dělat chyby, rozbíjet věci a učit se bez rizika. To je nejrychlejší způsob, jak se zlepšit — a jediný legální způsob, jak trénovat útoky.',
      ],
      defense: [
        'Oddělená síť je klíč. I ve cvičné laboratoři chceš mít jistotu, že se tvůj útok nedostane omylem na internet nebo do domácí sítě.',
      ],
      exercise: {
        id: 'ex-vlastni-lab',
        title: 'Naplánuj si laboratoř',
        brief: [
          'Zapiš si jednoduchý plán vlastní laboratoře do `~/lab.txt`: útočník, cíl a síť. Pak ověř, že tahle garáž je opravdu oddělená — podíváme se, jestli má ven nějakou cestu.',
        ],
        commands: [
          { cmd: 'printf "UTOCNIK=garaz\\nCIL=127.0.0.1\\nSIT=oddelena\\n" > ~/lab.txt', note: 'Zapíše plán na tři řádky najednou.' },
          { cmd: 'cat ~/lab.txt', note: 'Zkontroluj plán.' },
          { cmd: 'ip route 2>/dev/null; echo "---"; ip addr 2>/dev/null | grep inet', note: 'Ukáže síťové rozhraní — uvidíš jen loopback, ven cesta nevede.' },
        ],
        hints: [
          '`printf` umí víc řádků pomocí `\\n`.',
          'Soubor ~/lab.txt musí mít řádky UTOCNIK, CIL a SIT.',
        ],
        check: 'grep -q "UTOCNIK=" "$HOME/lab.txt" && grep -q "CIL=" "$HOME/lab.txt" && grep -q "SIT=" "$HOME/lab.txt"',
        successMessage: 'Máš plán laboratoře. A všiml sis? Síť je vypnutá — tahle garáž je opravdu oddělené, bezpečné hřiště.',
      },
      quiz: {
        questions: [
          {
            q: 'Proč je vlastní laboratoř legální místo na trénink útoků?',
            choices: [
              { text: 'Protože útoky jsou vždycky legální', correct: false, explain: 'Nejsou — záleží na povolení.' },
              { text: 'Protože je tvoje, takže máš souhlas a nic cizího neohrozíš', correct: true, explain: 'Přesně tak — vlastní systém + oddělená síť.' },
              { text: 'Protože ji nikdo nevidí', correct: false, explain: 'O viditelnost nejde, jde o povolení a izolaci.' },
            ],
          },
          {
            q: 'Co je OWASP Juice Shop?',
            choices: [
              { text: 'Obchod s nápoji', correct: false, explain: 'Jméno mate — je to software, ne obchod.' },
              { text: 'Záměrně zranitelná webová aplikace na trénink', correct: true, explain: 'Ano — bezpečný terč na procvičení webových zranitelností.' },
              { text: 'Antivirus', correct: false, explain: 'Ne.' },
            ],
          },
        ],
      },
      furtherLinks: [
        { label: 'OWASP Juice Shop', url: 'https://owasp.org/www-project-juice-shop/', note: 'zranitelný web na trénink (OWASP Top 10)' },
        { label: 'TryHackMe', url: 'https://tryhackme.com', note: 'vedené výukové místnosti' },
        { label: 'Hack The Box', url: 'https://www.hackthebox.com', note: 'cvičné stroje' },
        { label: 'Metasploitable / DVWA', url: 'https://github.com/rapid7/metasploitable3', note: 'záměrně zranitelné stroje do vlastní laboratoře' },
      ],
    },
  ],
}
