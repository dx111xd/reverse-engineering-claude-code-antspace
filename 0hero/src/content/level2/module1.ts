import type { Module } from '../types'

/* ÚROVEŇ 2 — Pravá ruka · Modul 1: Průzkum (recon) */
export const l2module1: Module = {
  id: 'l2-m1',
  level: 2,
  title: 'Modul 1 · Průzkum',
  blurb: 'Než na něco sáhneš, zjisti co nejvíc. Dobrý test začíná rozhlédnutím.',
  lessons: [
    {
      id: 'l2-m1-recon',
      level: 2,
      moduleId: 'l2-m1',
      title: 'Pasivní a aktivní průzkum',
      subtitle: 'Modul 1 · Průzkum',
      minutes: 8,
      schema: 'recon',
      cards: [
        {
          heading: 'Dvě rychlosti průzkumu',
          body: [
            '**Pasivní** průzkum nešťourá přímo do cíle — sbíráš veřejné informace (DNS, web, úniky dat, sociální sítě). Cíl o tobě neví.',
            '**Aktivní** průzkum už s cílem mluví — skenuješ porty, ptáš se služeb. Je účinnější, ale je vidět (zanecháváš stopy v logách).',
          ],
        },
        {
          heading: 'Co tě zajímá',
          body: [
            'Jaké stroje a adresy existují, jaké porty a služby na nich běží, jaké verze (a tím pádem jaké známé díry), jací uživatelé, jaká je struktura. Každý střípek je kousek mapy.',
          ],
        },
      ],
      why: [
        'Čím víc víš předem, tím cílenější je útok. Spousta testů se vyhraje ve fázi průzkumu — najdeš zapomenutou službu nebo starou verzi s known-dírou a máš vystaráno.',
      ],
      defense: [
        'Nezveřejňuj zbytečnosti. Každá verze v banneru, každý interní název v DNS, každý testovací server navíc je dárek útočníkovi.',
      ],
      exercise: {
        id: 'ex-l2-recon',
        title: 'Sepiš si recon systému',
        brief: [
          'Udělej základní průzkum tohohle systému do jednoho souboru: kdo jsi, jaká je adresa a jací uživatelé existují. Tohle je kostra každého reconu.',
        ],
        commands: [
          { cmd: 'id > ~/recon.txt', note: 'Kdo jsem a jaké mám skupiny.' },
          { cmd: 'ip addr | grep inet >> ~/recon.txt', note: 'Přidej adresy (>> připisuje).' },
          { cmd: 'cut -d: -f1 /etc/passwd >> ~/recon.txt', note: 'Přidej seznam uživatelů.' },
          { cmd: 'cat ~/recon.txt', note: 'Prohlédni svůj recon.' },
        ],
        hints: ['Používej `>>` (připisuje), ne `>` (přepsal bys předchozí).', 'Soubor má obsahovat adresu 127.0.0.1 i jméno root.'],
        check: 'test -s "$HOME/recon.txt" && grep -q "127.0.0.1" "$HOME/recon.txt" && grep -q "root" "$HOME/recon.txt"',
        successMessage: 'Máš první recon report. Takhle si na začátku testu uděláš obrázek o terénu.',
      },
      quiz: {
        questions: [
          {
            q: 'Čím se liší pasivní a aktivní průzkum?',
            choices: [
              { text: 'Pasivní nešťourá do cíle, aktivní s ním přímo mluví', correct: true, explain: 'Ano — aktivní je vidět, pasivní ne.' },
              { text: 'Ničím', correct: false, explain: 'Liší se, hlavně viditelností.' },
              { text: 'Pasivní je nelegální', correct: false, explain: 'Naopak bývá méně rizikový, ale legalitu řeší souhlas, ne tohle.' },
            ],
          },
          {
            q: 'Proč je verze služby cenná informace?',
            choices: [
              { text: 'Prozradí známé zranitelnosti té verze', correct: true, explain: 'Přesně — stará verze = známé díry.' },
              { text: 'Je to jen číslo bez významu', correct: false, explain: 'Má velký význam.' },
              { text: 'Zrychlí připojení', correct: false, explain: 'Ne.' },
            ],
          },
        ],
      },
    },
  ],
}
