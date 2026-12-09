import type { Module } from '../types'
import { comboSetupScript } from '../cviceni/hesla'

/* ÚROVEŇ 2 — Pravá ruka · Modul 4: Hesla a hashe (§12)
   Vše běží NAOSTRO na loopbacku: vlastní přihlašovací služba + reálné lámání
   hashe. Značkové nástroje (Medusa/Patator/John) jsou reference + SIMULACE —
   v malém prohlížečovém Linuxu nejsou, ale princip děláš doopravdy. */

const AUTH_SETUP =
  `printf '#!/bin/sh\\nread L\\ncase "$L" in tommy@test.cz:heslo123) echo "GRANTED ${'FLAG-0HERO-PWNED'}";; *) echo "DENIED";; esac\\n' > "$HOME/auth.sh"; chmod +x "$HOME/auth.sh"`

const OFFLINE_SETUP =
  `S=s0her0salt; mkpasswd -m sha512 -S "$S" heslo123 > "$HOME/shadow.txt"; printf 'slunicko7\\nfotbal2020\\nqwerty99\\nmotorka01\\nheslo123\\npivo12345\\n' > "$HOME/wordlist.txt"`

export const l2module4: Module = {
  id: 'l2-m4',
  level: 2,
  title: 'Modul 4 · Hesla a hashe',
  blurb: 'Jak se hesla ukládají, jak se lámou — online i offline — a jak se bránit.',
  lessons: [
    // ---- 1: hashe a sůl ----
    {
      id: 'l2-m4-hashe',
      level: 2,
      moduleId: 'l2-m4',
      title: 'Hashe a sůl',
      subtitle: 'Modul 4 · Hesla a hashe',
      minutes: 9,
      schema: 'hashe',
      cards: [
        {
          heading: 'Heslo se neukládá, ukládá se jeho hash',
          body: [
            'Slušný systém neuchovává heslo, ale jeho **hash** — jednosměrný otisk. Z hesla snadno spočítáš hash, ale z hashe heslo zpátky nevypočítáš. Při přihlášení systém zahashuje zadané heslo a porovná otisky.',
            'Útok proto nejde „dešifrovat", ale **hádat**: zkusíš heslo, zahashuješ, porovnáš. A to hodně rychle a hodně hesel.',
          ],
        },
        {
          heading: 'Sůl (salt) proti předpočítaným tabulkám',
          body: [
            '**Sůl** je náhodný přívažek k heslu před hashováním. Dva lidé se stejným heslem tak mají jiný hash a útočník nemůže použít předpočítané tabulky (rainbow tables). Linuxový hash hesla vypadá `$6$SŮL$OTISK` (`$6$` = SHA-512).',
          ],
        },
      ],
      why: [
        'Pochopení hashů je základ útoků na hesla. Když získáš databázi hashů (třeba z úniku), celá hra je o tom, jak rychle je zahádáš zpátky na hesla.',
      ],
      defense: [
        'Používej pomalé, solené hashe dělané na hesla (bcrypt, argon2, sha512crypt) — ne rychlé `md5`/`sha1`. Pomalý hash = míň pokusů za vteřinu = útok trvá věky.',
      ],
      exercise: {
        id: 'ex-l2-hashe',
        title: 'Vyrob si hash',
        brief: [
          'Spočítej SHA-512 hash hesla `heslo123` se solí a ulož ho. Všimni si, že se stejnou solí vyjde pokaždé stejný — na tom stojí lámání.',
        ],
        commands: [
          { cmd: 'mkpasswd -m sha512 -S sul12345 heslo123', note: 'Vyrobí $6$ hash. Zkus dvakrát — je stejný.' },
          { cmd: 'mkpasswd -m sha512 -S sul12345 heslo123 > ~/hash.txt', note: 'Ulož hash do souboru.' },
          { cmd: 'cat ~/hash.txt', note: 'Prohlédni $6$sul12345$…' },
        ],
        hints: ['`mkpasswd -m sha512 -S SŮL heslo` spočítá solený SHA-512 hash.', 'Se stejnou solí je výsledek deterministický — proto ho check pozná.'],
        check: "grep -q '^\\$6\\$sul12345\\$' \"$HOME/hash.txt\" 2>/dev/null",
        successMessage: 'Máš solený hash. Přesně tohle najdeš v /etc/shadow — a přesně tohle budeš za chvíli lámat.',
      },
      quiz: {
        questions: [
          {
            q: 'Proč je hash „jednosměrný"?',
            choices: [
              { text: 'Z hesla spočítáš hash, ale z hashe heslo zpátky ne', correct: true, explain: 'Ano — proto se útočí hádáním, ne dešifrováním.' },
              { text: 'Funguje jen jedním směrem po síti', correct: false, explain: 'Ne, jde o matematickou jednosměrnost.' },
              { text: 'Dá se snadno obrátit', correct: false, explain: 'Opak — obrátit nejde.' },
            ],
          },
          {
            q: 'K čemu je „sůl" (salt)?',
            choices: [
              { text: 'Aby stejná hesla měla různé hashe a neprošly rainbow tables', correct: true, explain: 'Přesně.' },
              { text: 'Dělá hash chutnější', correct: false, explain: ':)' },
              { text: 'Zrychluje hashování', correct: false, explain: 'Spíš naopak — a o rychlost nejde.' },
            ],
          },
        ],
      },
    },

    // ---- 2: data (combo) ----
    {
      id: 'l2-m4-data',
      level: 2,
      moduleId: 'l2-m4',
      title: 'Data útoku: combo, jména, hesla',
      subtitle: 'Modul 4 · Hesla a hashe',
      minutes: 8,
      schema: 'hashe',
      cards: [
        {
          heading: 'Seznamy, se kterými se útočí',
          body: [
            'Útok na hesla potřebuje data: **combo soubor** (dvojice `uživatel:heslo`), nebo zvlášť **seznam jmen** a **seznam hesel**. My máme připravené `combo.txt` s 15 smyšlenými dvojicemi — najdeš ho i ke stažení (`/cviceni/hesla/combo.txt`), a při otevření lekce ti ho nasypeme rovnou do `~/combo.txt`.',
            'Z comba si snadno uděláš zvlášť jména a hesla pomocí `cut` — přesně jako v reálu, když máš uniklou databázi.',
          ],
        },
      ],
      why: [
        'Kvalita seznamů rozhoduje. Reálné útoky používají seznamy z minulých úniků (miliony skutečných hesel) — proto se opakovaná a běžná hesla lámou tak snadno.',
      ],
      defense: [
        'Právě proto se nesmí používat běžná a dřív uniklá hesla. Kontrola proti seznamům úniků (a vynucení délky/náhodnosti) je účinná obrana.',
      ],
      exercise: {
        id: 'ex-l2-data',
        title: 'Rozděl combo na jména a hesla',
        brief: [
          'Z `~/combo.txt` vyrob `users.txt` (jen jména) a `passwords.txt` (jen hesla). Použiješ `cut` s oddělovačem `:`. (combo.txt ti připravíme do domova.)',
        ],
        commands: [
          { cmd: 'cat ~/combo.txt', note: 'Prohlédni dvojice uživatel:heslo.' },
          { cmd: 'cut -d: -f1 ~/combo.txt > ~/users.txt', note: 'Jen jména (pole 1).' },
          { cmd: 'cut -d: -f2 ~/combo.txt > ~/passwords.txt', note: 'Jen hesla (pole 2).' },
          { cmd: 'cat ~/passwords.txt', note: 'Hle, seznam hesel.' },
        ],
        hints: ['`cut -d: -f1` vezme jména, `-f2` hesla.', 'passwords.txt musí obsahovat heslo123 i qwerty99.'],
        setup: comboSetupScript(),
        check: 'test -s "$HOME/users.txt" && grep -q "heslo123" "$HOME/passwords.txt" && grep -q "qwerty99" "$HOME/passwords.txt"',
        successMessage: 'Máš připravená data útoku. Teď s nimi půjdeme na cvičný cíl.',
      },
      quiz: {
        questions: [
          {
            q: 'Co je „combo soubor"?',
            choices: [
              { text: 'Dvojice uživatel:heslo na každém řádku', correct: true, explain: 'Ano — hotové páry k vyzkoušení.' },
              { text: 'Kombinace kláves', correct: false, explain: 'Ne.' },
              { text: 'Zabalený archiv', correct: false, explain: 'Ne.' },
            ],
          },
        ],
      },
    },

    // ---- 3: online (Medusa / Patator) ----
    {
      id: 'l2-m4-online',
      level: 2,
      moduleId: 'l2-m4',
      title: 'Online útok: Medusa a Patator',
      subtitle: 'Modul 4 · Hesla a hashe',
      minutes: 12,
      schema: 'online-utok',
      cards: [
        {
          heading: 'Zkoušení hesel proti živé službě',
          body: [
            '**Online útok** zkouší hesla přímo proti běžící službě (třeba SSH). Je omezený rychlostí sítě a obranou serveru (limity, zamykání). **Medusa** a **Patator** jsou na to klasické nástroje.',
            'Rozdíl: `medusa -h 127.0.0.1 -M ssh -C combo.txt` zkouší **kartézský součin** (každé jméno × každé heslo). `patator` s `COMBO00:COMBO01` páruje **přesné dvojice** z comba (jméno 1 s heslem 1…). Patator je cílenější, Medusa důkladnější.',
            'V naší garáži Medusa ani Patator nejsou (jsou to velké balíky) — jejich příkazy jsou proto **SIMULACE / reference**. Ale **ten útok si uděláš doopravdy**: postavíme cvičnou přihlašovací službu na `127.0.0.1` a prolomíš ji vlastní smyčkou. Princip je úplně stejný.',
          ],
        },
      ],
      why: [
        'Online útok je nejpřímější cesta: když služba pustí dovnitř slabé heslo, jsi uvnitř. Spousta průniků začíná přesně takhle — jedno slabé heslo u jednoho účtu.',
      ],
      defense: [
        '**Rate limiting** (limit pokusů za čas), **fail2ban** (zabanuje IP po pár chybách), **zamykání účtů**, **silná/náhodná hesla** a **2FA**. Online útok se dá hodně zpomalit nebo úplně zastavit.',
      ],
      exercise: {
        id: 'ex-l2-online',
        title: 'Prolom cvičnou službu',
        brief: [
          'Nastartuj cvičnou přihlašovací službu na portu 2222 a pak ji smyčkou přes `combo.txt` prolom. Tohle je přesně to, co dělá Medusa/Patator — jen ručně a doopravdy. Spouštěj příkazy **po jednom**.',
        ],
        commands: [
          { cmd: 'nc -lk -p 2222 -e ~/auth.sh &', note: 'Cvičná přihlašovací služba (SIMULUJE SSH login na 127.0.0.1:2222).' },
          {
            cmd: 'while IFS= read -r p; do R=$(printf "%s\\n" "$p" | nc -w 2 127.0.0.1 2222); case "$R" in *GRANTED*) echo "NALEZENO: $p — $R" | tee ~/nalez.txt; break;; esac; done < ~/combo.txt',
            note: 'Projde combo, zkouší dvojice proti službě, zastaví se na úspěchu.',
          },
          { cmd: 'cat ~/nalez.txt', note: 'Nalezená dvojice + vlajka.' },
        ],
        hints: [
          'Nejdřív spusť službu (první příkaz), pak útočnou smyčku (druhý).',
          'Smyčka čte `~/combo.txt` řádek po řádku a každý pošle službě — jako brute-force nástroj.',
          'Služba pustí dovnitř dvojici tommy@test.cz:heslo123 a vrátí vlajku.',
        ],
        setup: `${comboSetupScript()}; ${AUTH_SETUP}`,
        check: 'grep -q "GRANTED" "$HOME/nalez.txt" 2>/dev/null && grep -q "heslo123" "$HOME/nalez.txt"',
        successMessage: 'Prolomeno! Našel jsi platnou dvojici a získal vlajku — reálný online brute-force proti živé službě.',
      },
      quiz: {
        questions: [
          {
            q: 'Čím se liší přístup Medusy (`-C combo`) a Patatoru (COMBO páry)?',
            choices: [
              { text: 'Medusa zkouší každé jméno × každé heslo, Patator přesné dvojice z comba', correct: true, explain: 'Ano — kartézský součin vs. párování.' },
              { text: 'Ničím', correct: false, explain: 'Liší se strategií zkoušení.' },
              { text: 'Medusa je offline, Patator online', correct: false, explain: 'Oba jsou online nástroje.' },
            ],
          },
          {
            q: 'Co nejlíp brání online útoku na hesla?',
            choices: [
              { text: 'Rate limiting, fail2ban, silná hesla a 2FA', correct: true, explain: 'Přesně — zpomalit, zabanovat, zesílit.' },
              { text: 'Rychlejší server', correct: false, explain: 'To útočníkovi spíš pomůže.' },
              { text: 'Nic nefunguje', correct: false, explain: 'Funguje — obran je spousta.' },
            ],
          },
        ],
      },
    },

    // ---- 4: offline (John the Ripper) ----
    {
      id: 'l2-m4-offline',
      level: 2,
      moduleId: 'l2-m4',
      title: 'Offline útok: John the Ripper',
      subtitle: 'Modul 4 · Hesla a hashe',
      minutes: 12,
      schema: 'offline-utok',
      cards: [
        {
          heading: 'Lámání hashe bez serveru',
          body: [
            '**Offline útok** máš, když získáš **hashe** (třeba z uniklé databáze nebo `/etc/shadow`). Žádná služba tě nebrzdí — jediný limit je tvůj výpočetní výkon. Proto je offline útok mnohem rychlejší než online.',
            '**John the Ripper** je klasika: `john --wordlist=passwords.txt /tmp/shadow.txt`. Vezme hash, zkouší hesla ze seznamu, každé zahashuje stejným způsobem a porovná. V garáži John není (SIMULACE/reference) — ale **lámání si uděláš doopravdy** vlastní smyčkou s `mkpasswd`.',
          ],
        },
        {
          heading: 'Online vs. offline — zapamatuj si rozdíl',
          body: [
            '**Online** (Medusa/Patator): útočíš na živou službu, limituje tě síť a obrana serveru. **Offline** (John): máš hashe u sebe, limituje tě jen výkon — a na GPU jsou to miliardy pokusů za vteřinu.',
          ],
        },
      ],
      why: [
        'Offline útok je důvod, proč na způsobu uložení hesla tolik záleží. Jakmile hashe uniknou, slabá a rychle hashovaná hesla padnou během chvilky.',
      ],
      defense: [
        'Pomalý solený hash (bcrypt/argon2) udělá offline lámání nepraktickým. Plus: silná náhodná hesla, aby je žádný seznam neobsahoval. A hlavně — ať hashe vůbec neuniknou.',
      ],
      exercise: {
        id: 'ex-l2-offline',
        title: 'Zlom hash offline',
        brief: [
          'Máš hash neznámého hesla (`~/shadow.txt`) a seznam kandidátů (`~/wordlist.txt`). Napiš smyčku, která hash zlomí — zkouší hesla a porovnává. Přesně tohle dělá John, jen pod kapotou.',
        ],
        commands: [
          { cmd: 'cat ~/shadow.txt', note: 'Hash, který lámeme ($6$sůl$…).' },
          {
            cmd: 'H=$(cat ~/shadow.txt); S=$(echo "$H" | cut -d\\$ -f3); while IFS= read -r w; do [ "$(mkpasswd -m sha512 -S "$S" "$w")" = "$H" ] && { echo "HESLO JE: $w" | tee ~/cracknuto.txt; break; }; done < ~/wordlist.txt',
            note: 'Vytáhne sůl z hashe, projde wordlist, porovnává — zlomí hash.',
          },
          { cmd: 'cat ~/cracknuto.txt', note: 'Nalezené heslo.' },
        ],
        hints: [
          'Sůl se dá vytáhnout z hashe (`$6$SŮL$…`, třetí pole při oddělovači `$`).',
          'Pro každé slovo spočítáš hash se stejnou solí a porovnáš s cílovým.',
          'Hledané heslo je v seznamu — je to heslo123.',
        ],
        setup: OFFLINE_SETUP,
        check: 'grep -q "heslo123" "$HOME/cracknuto.txt" 2>/dev/null',
        successMessage: 'Zlomeno! Offline a bez jakékoli služby. Všiml sis, jak je to proti online útoku bleskové?',
      },
      quiz: {
        questions: [
          {
            q: 'Hlavní rozdíl online vs. offline útoku?',
            choices: [
              { text: 'Online brzdí síť a server, offline limituje jen výkon útočníka', correct: true, explain: 'Ano — proto je offline mnohem rychlejší.' },
              { text: 'Offline je nelegální, online ne', correct: false, explain: 'Legalitu řeší souhlas, ne tohle.' },
              { text: 'Žádný rozdíl', correct: false, explain: 'Je zásadní.' },
            ],
          },
          {
            q: 'Co dělá offline lámání nepraktickým?',
            choices: [
              { text: 'Pomalý solený hash (bcrypt/argon2) + silná hesla', correct: true, explain: 'Přesně — míň pokusů/s a hesla, co nejsou v seznamech.' },
              { text: 'Rychlý hash jako MD5', correct: false, explain: 'Naopak — rychlý hash útoku pomáhá.' },
              { text: 'Nic', correct: false, explain: 'Obrana existuje.' },
            ],
          },
        ],
      },
      furtherLinks: [
        { label: 'Hack The Box', url: 'https://www.hackthebox.com', note: 'reálné cvičné stroje s hesly a hashi' },
        { label: 'TryHackMe', url: 'https://tryhackme.com', note: 'místnosti na John, Hydra a spol.' },
      ],
    },
  ],
}
