import type { Module } from '../types'

/* ÚROVEŇ 1 — Řidič · Modul 4: Sítě (základy) */
export const l1module4: Module = {
  id: 'l1-m4',
  level: 1,
  title: 'Modul 4 · Sítě',
  blurb: 'IP adresy, porty, DNS a první spojení služby se službou.',
  lessons: [
    {
      id: 'l1-m4-ip-porty',
      level: 1,
      moduleId: 'l1-m4',
      title: 'IP adresy a porty',
      subtitle: 'Modul 4 · Sítě',
      minutes: 7,
      schema: 'site-loopback',
      cards: [
        {
          heading: 'Adresa a dveře',
          body: [
            '**IP adresa** je jako adresa domu (`127.0.0.1` je „tady u mě" — loopback). **Port** je jako konkrétní dveře v tom domě (číslo 1–65535). Služba poslouchá na nějakém portu: web na 80/443, SSH na 22.',
            '„Spojit se se službou" znamená: jdi na tu IP, zaťukej na ten port. Když tam něco poslouchá, odpoví.',
          ],
        },
        {
          heading: 'Co má systém za rozhraní',
          body: [
            '`ip addr` (nebo `ifconfig`) ukáže síťová rozhraní a adresy. V naší garáži uvidíš hlavně `lo` s adresou `127.0.0.1` — síť ven je vypnutá, všechno se děje tady doma.',
          ],
        },
      ],
      why: [
        'Celý průzkum a skenování na Úrovni 2 stojí na tomhle: najít adresy, najít otevřené porty (dveře), zjistit, co za nimi poslouchá.',
      ],
      defense: [
        'Čím míň otevřených portů, tím líp. Zavři služby, co nepotřebuješ, a ty potřebné schovej za firewall — ať „dveře" vidí jen ten, kdo má.',
      ],
      exercise: {
        id: 'ex-l1-ip',
        title: 'Najdi svoji adresu',
        brief: [
          'Vypiš síťová rozhraní a ulož řádky s adresami. Uvidíš loopback `127.0.0.1` — náš cvičný svět.',
        ],
        commands: [
          { cmd: 'ip addr', note: 'Rozhraní a adresy (nebo `ifconfig`).' },
          { cmd: 'ip addr | grep inet > ~/sit.txt', note: 'Ulož jen řádky s adresami.' },
          { cmd: 'cat ~/sit.txt', note: 'Ověř — hledej 127.0.0.1.' },
        ],
        hints: ['`ip addr` vypíše rozhraní, `grep inet` vybere řádky s adresami.', 'Soubor má obsahovat 127.0.0.1.'],
        check: 'grep -q "127.0.0.1" "$HOME/sit.txt" 2>/dev/null',
        successMessage: 'Našel jsi loopback. To je adresa, na které poběží všechny naše cvičné cíle.',
      },
      quiz: {
        questions: [
          {
            q: 'Co je port?',
            choices: [
              { text: 'Jiné slovo pro IP adresu', correct: false, explain: 'Ne — IP je dům, port jsou konkrétní dveře.' },
              { text: 'Číslo „dveří" služby na daném stroji (1–65535)', correct: true, explain: 'Přesně.' },
              { text: 'Typ kabelu', correct: false, explain: 'Ne.' },
            ],
          },
          {
            q: 'Co znamená adresa 127.0.0.1?',
            choices: [
              { text: 'Nějaký server na internetu', correct: false, explain: 'Ne — je to tvůj vlastní stroj.' },
              { text: 'Loopback — „tady u mě", tenhle stroj', correct: true, explain: 'Ano, localhost.' },
              { text: 'Adresa routeru', correct: false, explain: 'Ne.' },
            ],
          },
        ],
      },
    },
    {
      id: 'l1-m4-dns',
      level: 1,
      moduleId: 'l1-m4',
      title: 'DNS: jména místo čísel',
      subtitle: 'Modul 4 · Sítě',
      minutes: 6,
      schema: 'site-loopback',
      cards: [
        {
          heading: 'Telefonní seznam internetu',
          body: [
            'Lidé si pamatují jména (`seznam.cz`), počítače potřebují IP. **DNS** je převod jmen na adresy — jako telefonní seznam. Nástroj `nslookup jmeno` se zeptá DNS serveru.',
            'Než se jde na DNS, systém se podívá do souboru `/etc/hosts` — lokální „ruční" seznam. Tam je třeba `127.0.0.1 localhost`. (V garáži je síť vypnutá, takže DNS ven nefunguje — ale `/etc/hosts` ano.)',
          ],
        },
      ],
      why: [
        'Při průzkumu cíle je DNS zlatý důl: subdomény, názvy serverů, mailové servery — to všechno prozradí, jak velká a členitá infrastruktura je.',
      ],
      defense: [
        'Nezveřejňuj v DNS víc, než musíš. Interní názvy a testovací servery v DNS jsou pro útočníka mapa pokladu.',
      ],
      exercise: {
        id: 'ex-l1-dns',
        title: 'Podívej se do místního seznamu',
        brief: [
          'Prohlédni `/etc/hosts` a vytáhni řádek s loopbackem. To je lokální DNS — převod jména `localhost` na `127.0.0.1`.',
        ],
        commands: [
          { cmd: 'cat /etc/hosts', note: 'Lokální seznam jmen a adres.' },
          { cmd: 'grep localhost /etc/hosts > ~/dns.txt', note: 'Vytáhni řádek s localhost.' },
          { cmd: 'cat ~/dns.txt', note: 'Ověř — má tam být 127.0.0.1.' },
        ],
        hints: ['`/etc/hosts` je lokální převod jmen na adresy.', 'Řádek s localhost obsahuje 127.0.0.1.'],
        check: 'test -s "$HOME/dns.txt" && grep -q "127.0.0.1" "$HOME/dns.txt"',
        successMessage: 'Vidíš, jak se jméno „localhost" mapuje na 127.0.0.1. To je DNS v malém.',
      },
      quiz: {
        questions: [
          {
            q: 'K čemu slouží DNS?',
            choices: [
              { text: 'Převádí jména (seznam.cz) na IP adresy', correct: true, explain: 'Ano — telefonní seznam internetu.' },
              { text: 'Šifruje soubory', correct: false, explain: 'Ne.' },
              { text: 'Maže historii', correct: false, explain: 'Ne.' },
            ],
          },
        ],
      },
    },
    {
      id: 'l1-m4-sluzba',
      level: 1,
      moduleId: 'l1-m4',
      title: 'První spojení: klient a server',
      subtitle: 'Modul 4 · Sítě',
      minutes: 9,
      schema: 'site-loopback',
      cards: [
        {
          heading: 'netcat — švýcarský nůž na síť',
          body: [
            '`nc` (netcat) umí dvě role: **poslouchat** na portu (server) a **připojit se** na port (klient). `nc -l -p 7777` čeká na spojení, `nc 127.0.0.1 7777` se připojí.',
            'Teď si postavíš malou službu na loopbacku a spojíš se s ní — přesně tenhle princip (naslouchající služba + klient) je základ všeho, co přijde na Úrovni 2.',
          ],
        },
      ],
      why: [
        'Ruční spojení se službou přes `nc` je nejčistší způsob, jak zjistit, co za portem poslouchá a jak to reaguje. Žádná magie — mluvíš se službou přímo.',
      ],
      defense: [
        'Služby by měly prozrazovat co nejmíň (žádné ukecané „bannery" s verzí). A měly by poslouchat jen tam, kde mají — ne na všech rozhraních.',
      ],
      exercise: {
        id: 'ex-l1-sluzba',
        title: 'Postav službu a spoj se s ní',
        brief: [
          'Spusť na pozadí jednoduchou „službu", která při připojení pošle vlajku, a pak se k ní připoj druhým `nc`. Příkazy spouštěj **jeden po druhém** (ne naráz).',
        ],
        commands: [
          { cmd: '(echo "FLAG-0HERO-SIT" | nc -l -p 7777 &)', note: 'Služba na portu 7777 (pošle vlajku a skončí).' },
          { cmd: 'nc -w 2 127.0.0.1 7777 > ~/odpoved.txt', note: 'Připoj se jako klient (-w 2 = počkej max 2 s) a ulož odpověď.' },
          { cmd: 'cat ~/odpoved.txt', note: 'Měl bys vidět FLAG-0HERO-SIT.' },
        ],
        hints: [
          'Nejdřív spusť naslouchající službu (první příkaz), až pak se připoj (druhý).',
          'Když to nevyjde napoprvé, služba možná skončila — spusť ji znovu a hned se připoj.',
        ],
        check: 'grep -q "FLAG-0HERO-SIT" "$HOME/odpoved.txt" 2>/dev/null',
        successMessage: 'Právě jsi mluvil přímo se službou přes 127.0.0.1. Tohle je brána do průzkumu a enumerace.',
      },
      quiz: {
        questions: [
          {
            q: 'Jaké dvě role umí `nc` (netcat)?',
            choices: [
              { text: 'Jen stahovat soubory', correct: false, explain: 'To je spíš curl/wget.' },
              { text: 'Poslouchat na portu (server) i se připojit (klient)', correct: true, explain: 'Přesně — proto „švýcarský nůž".' },
              { text: 'Mazat a kopírovat', correct: false, explain: 'Ne.' },
            ],
          },
        ],
      },
      furtherLinks: [
        { label: 'OverTheWire: Bandit', url: 'https://overthewire.org/wargames/bandit/', note: 'procvičí přesně tyhle základy terminálu a sítí' },
      ],
    },
  ],
}
