import type { Module } from '../types'

/* ÚROVEŇ 2 — Pravá ruka · Modul 3: Enumerace služeb */
export const l2module3: Module = {
  id: 'l2-m3',
  level: 2,
  title: 'Modul 3 · Enumerace služeb',
  blurb: 'Port je otevřený — a co za ním vlastně je? Zjisti službu a verzi.',
  lessons: [
    {
      id: 'l2-m3-banner',
      level: 2,
      moduleId: 'l2-m3',
      title: 'Bannery a verze služeb',
      subtitle: 'Modul 3 · Enumerace služeb',
      minutes: 9,
      schema: 'enum',
      cards: [
        {
          heading: 'Služby se často samy představí',
          body: [
            'Spousta služeb po připojení pošle **banner** — uvítací text, často i s názvem a verzí (třeba `OpenSSH 8.9` nebo `Apache/2.4.52`). Tomuhle sbírání se říká **enumerace**.',
            'Získat banner jde ručně: připojíš se přes `nc` a přečteš, co ti služba pošle. Verze je zlato — podle ní dohledáš známé zranitelnosti.',
          ],
        },
      ],
      why: [
        'Název a verze služby tě navedou rovnou na konkrétní díry. „Apache 2.4.49" + pět minut hledání = seznam známých zranitelností přesně té verze.',
      ],
      defense: [
        'Vypni nebo zkrať bannery, ať neprozrazují verzi. „Security by obscurity" sama o sobě nestačí, ale útočníkovi to zkomplikuje život.',
      ],
      exercise: {
        id: 'ex-l2-banner',
        title: 'Sejmi banner služby',
        brief: [
          'Spusť službu, která se při připojení představí verzí, a tenhle banner si přes `nc` sejmi a ulož. Přesně tohle je enumerace. Spouštěj příkazy po jednom.',
        ],
        commands: [
          { cmd: `(printf 'SluzbaX 1.3.7 — vitejte\\n' | nc -l -p 4444 &)`, note: 'Služba na portu 4444, pošle banner a zavře (jednorázová).' },
          { cmd: 'nc -w 2 127.0.0.1 4444 </dev/null > ~/banner.txt', note: 'Připoj se a ulož banner (</dev/null = nic neposíláme).' },
          { cmd: 'cat ~/banner.txt', note: 'Přečti verzi služby.' },
        ],
        hints: ['Nejdřív služba, pak `nc -w 2` klient.', 'Soubor má obsahovat text banneru s verzí 1.3.7.'],
        check: 'grep -q "1.3.7" "$HOME/banner.txt" 2>/dev/null',
        successMessage: 'Máš verzi služby! Tohle je přesně ten moment, kdy se rozhoduje o dalším kroku útoku.',
      },
      quiz: {
        questions: [
          {
            q: 'Co je „banner" služby?',
            choices: [
              { text: 'Reklama', correct: false, explain: 'Ne — je to uvítací text služby.' },
              { text: 'Uvítací text, často s názvem a verzí', correct: true, explain: 'Ano — cenný zdroj informací.' },
              { text: 'Typ útoku', correct: false, explain: 'Ne.' },
            ],
          },
          {
            q: 'Proč je verze služby pro útočníka cenná?',
            choices: [
              { text: 'Podle ní dohledá známé zranitelnosti té verze', correct: true, explain: 'Přesně.' },
              { text: 'Je to jen kosmetika', correct: false, explain: 'Má praktický dopad.' },
              { text: 'Nedá se s tím nic dělat', correct: false, explain: 'Dá — navede to na konkrétní díry.' },
            ],
          },
        ],
      },
    },
  ],
}
