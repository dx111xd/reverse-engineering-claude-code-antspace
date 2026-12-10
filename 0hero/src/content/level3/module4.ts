import type { Module } from '../types'

/* ÚROVEŇ 3 — Kápo · Modul 4: Hlášení z testu (reporting) */
export const l3module4: Module = {
  id: 'l3-m4',
  level: 3,
  title: 'Modul 4 · Hlášení z testu',
  blurb: 'Nález bez srozumitelného reportu je k ničemu. Nauč se psát hlášení.',
  lessons: [
    {
      id: 'l3-m4-report',
      level: 3,
      moduleId: 'l3-m4',
      title: 'Report: za co ti platí',
      subtitle: 'Modul 4 · Hlášení z testu',
      minutes: 9,
      schema: 'report',
      cards: [
        {
          heading: 'Report je produkt testu',
          body: [
            'Zákazník si nekupuje „hacknutí", ale **srozumitelné hlášení**: co jsi našel, jak je to vážné a jak to opravit. Dobrý report přečte i netechnický šéf a technik podle něj díru zalepí.',
            'Každý nález má mít: **co to je** (popis), **závažnost** (nízká/střední/vysoká/kritická), **jak to zneužít** (důkaz), **dopad** a hlavně **nápravu** (jak opravit).',
          ],
        },
        {
          heading: 'Buď konkrétní a férový',
          body: [
            'Žádné strašení ani nafukování. Konkrétní nález, konkrétní důkaz, konkrétní náprava. A pozitivní tón — pomáháš to zlepšit, ne shazovat.',
          ],
        },
      ],
      why: [
        'Celá hodnota testu je v reportu. Sebelepší nález je bezcenný, když ho zákazník nepochopí nebo neví, co s ním. Psaní reportů je dovednost, co odděluje profíka od skript-kiddie.',
      ],
      defense: [
        'Z pohledu firmy: ber report jako seznam úkolů. Priorita podle závažnosti, náprava podle doporučení, a pak nech přetestovat, že je díra opravdu zalepená.',
      ],
      exercise: {
        id: 'ex-l3-report',
        title: 'Napiš nález do reportu',
        brief: [
          'Seber, co ses naučil, a zapiš jeden nález do reportu `~/report.txt` — popis, závažnost a nápravu. Tohle je formát, který odevzdáš zákazníkovi.',
        ],
        commands: [
          { cmd: `printf 'NALEZ: slabe heslo u uctu tommy (prolomeno ze seznamu)\\n' > ~/report.txt`, note: 'Co jsi našel.' },
          { cmd: `printf 'ZAVAZNOST: vysoka\\n' >> ~/report.txt`, note: 'Jak je to vážné (>> připisuje).' },
          { cmd: `printf 'NAPRAVA: vynutit silna nahodna hesla + 2FA + rate limiting\\n' >> ~/report.txt`, note: 'Jak to opravit.' },
          { cmd: 'cat ~/report.txt', note: 'Tvůj první report.' },
        ],
        hints: [
          'Používej `>>` (připisuje), ať nepřepíšeš předchozí řádky.',
          'Report musí obsahovat řádky NALEZ, ZAVAZNOST i NAPRAVA.',
        ],
        check: 'grep -q "NALEZ" "$HOME/report.txt" && grep -q "ZAVAZNOST" "$HOME/report.txt" && grep -q "NAPRAVA" "$HOME/report.txt"',
        successMessage: 'Máš strukturovaný nález. Přesně tohle odevzdáš zákazníkovi — a za tohle ti platí.',
      },
      quiz: {
        questions: [
          {
            q: 'Co musí obsahovat dobrý nález v reportu?',
            choices: [
              { text: 'Popis, závažnost, důkaz/dopad a hlavně nápravu', correct: true, explain: 'Přesně — hlavně jak to opravit.' },
              { text: 'Jen že je to rozbité', correct: false, explain: 'Málo — chybí náprava a kontext.' },
              { text: 'Co nejvíc odborných zkratek', correct: false, explain: 'Report má být srozumitelný, ne ukecaný.' },
            ],
          },
          {
            q: 'Proč je report nejdůležitější část testu?',
            choices: [
              { text: 'Je to produkt, podle kterého zákazník díry opraví', correct: true, explain: 'Ano — bez reportu je nález k ničemu.' },
              { text: 'Není důležitý', correct: false, explain: 'Je nejdůležitější.' },
              { text: 'Jen kvůli fakturaci', correct: false, explain: 'Hlavně kvůli nápravě.' },
            ],
          },
        ],
      },
      furtherLinks: [
        { label: 'OWASP Top 10', url: 'https://owasp.org/www-project-top-ten/', note: 'oficiální seznam nejčastějších webových děr' },
        { label: 'OWASP Juice Shop', url: 'https://owasp.org/www-project-juice-shop/', note: 'procvič si celý OWASP Top 10 naostro' },
      ],
    },
  ],
}
