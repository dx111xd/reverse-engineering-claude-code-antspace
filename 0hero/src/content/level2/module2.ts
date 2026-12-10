import type { Module } from '../types'

/* ÚROVEŇ 2 — Pravá ruka · Modul 2: Skenování portů */
export const l2module2: Module = {
  id: 'l2-m2',
  level: 2,
  title: 'Modul 2 · Skenování portů',
  blurb: 'Zjisti, které „dveře" jsou otevřené a co za nimi poslouchá.',
  lessons: [
    {
      id: 'l2-m2-sken',
      level: 2,
      moduleId: 'l2-m2',
      title: 'Skenování portů',
      subtitle: 'Modul 2 · Skenování portů',
      minutes: 10,
      schema: 'sken',
      cards: [
        {
          heading: 'Co je sken portů',
          body: [
            'Sken portů je systematické ťukání na dveře: zkusíš se připojit na porty a sleduješ, které odpoví. **Otevřený** port = něco tam poslouchá. **Zavřený** = nikdo. **Filtrovaný** = brání tomu firewall.',
            'Klasický nástroj je **`nmap`** — rychle proskenuje tisíce portů a odhadne i služby a verze. V naší malé garáži `nmap` není, takže si ukážeme jeho výstup jako **SIMULACI** a skutečný sken uděláme ručně přes `nc`.',
          ],
        },
        {
          heading: 'Ruční sken přes netcat',
          body: [
            'Smyčka přes porty + `nc -w 1` (krátký timeout) ti řekne, kam se dá připojit. Je to pomalejší než nmap, ale princip je stejný a tady běží doopravdy.',
          ],
        },
      ],
      why: [
        'Bez skenu nevíš, co útočit. Otevřené porty jsou seznam možných vstupů — každá služba za nimi je příležitost (i riziko pro majitele).',
      ],
      defense: [
        'Zavři nepotřebné porty, schovej služby za firewall a sleduj logy — hromadné připojování na porty za sebou je typický podpis skenu.',
      ],
      exercise: {
        id: 'ex-l2-sken',
        title: 'Proskenuj si vlastní porty',
        brief: [
          'Spusť cvičnou službu na portu 3333 a pak smyčkou proskenuj okolní porty. Uvidíš, že 3333 je otevřený, ostatní ne. Spouštěj příkazy **po jednom**.',
        ],
        commands: [
          { cmd: 'nc -lk -p 3333 -e /bin/cat &', note: 'Služba na portu 3333 (persistentní, -lk).' },
          { cmd: 'for p in 3331 3332 3333 3334 3335; do nc -w 1 127.0.0.1 $p </dev/null >/dev/null 2>&1 && echo "OTEVRENY $p"; done | tee ~/sken.txt', note: 'Projde porty, vypíše otevřené.' },
          { cmd: 'cat ~/sken.txt', note: 'Měl bys vidět OTEVRENY 3333.' },
        ],
        hints: [
          'Nejdřív spusť službu (první příkaz), pak sken (druhý).',
          '`nc -w 1 127.0.0.1 PORT </dev/null` zkusí spojení s timeoutem 1 s; úspěch = otevřený port.',
        ],
        check: 'grep -q "3333" "$HOME/sken.txt" 2>/dev/null',
        successMessage: 'Našel jsi otevřený port! Přesně tohle dělá nmap — jen tisíckrát rychleji.',
      },
      quiz: {
        questions: [
          {
            q: 'Co znamená „otevřený port"?',
            choices: [
              { text: 'Něco na něm poslouchá (běží tam služba)', correct: true, explain: 'Ano — dá se tam připojit.' },
              { text: 'Port je rozbitý', correct: false, explain: 'Ne.' },
              { text: 'Nemá to význam', correct: false, explain: 'Má — je to možný vstup.' },
            ],
          },
          {
            q: 'Proč je hromadné skenování portů v logách nápadné?',
            choices: [
              { text: 'Není, je neviditelné', correct: false, explain: 'Naopak — zanechává jasnou stopu.' },
              { text: 'Je to spousta připojení na porty v řadě za sebou', correct: true, explain: 'Přesně — typický podpis skenu.' },
              { text: 'Protože maže logy', correct: false, explain: 'Samotný sken logy nemaže.' },
            ],
          },
        ],
      },
    },
  ],
}
