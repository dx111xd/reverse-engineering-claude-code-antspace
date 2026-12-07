import type { Module } from '../types'

/* ÚROVEŇ 2 — Pravá ruka · Modul 5: Man in the Middle (princip + obrana) */
export const l2module5: Module = {
  id: 'l2-m5',
  level: 2,
  title: 'Modul 5 · Man in the Middle',
  blurb: 'Útočník uprostřed rozhovoru. Princip, rizika a obrana — jako vizuální simulace.',
  lessons: [
    {
      id: 'l2-m5-mitm',
      level: 2,
      moduleId: 'l2-m5',
      title: 'Man in the Middle',
      subtitle: 'Modul 5 · Man in the Middle',
      minutes: 8,
      schema: 'mitm',
      cards: [
        {
          heading: 'Útočník uprostřed',
          body: [
            'Při útoku **Man in the Middle (MITM)** se útočník vklíní mezi dvě strany (třeba tebe a web). Oběma se tváří jako ten druhý: ty mluvíš „s webem", web „s tebou", ale ve skutečnosti všechno teče přes útočníka. Může to **číst** i **měnit**.',
            'Typické cesty: podvržené Wi-Fi, otrávení ARP v místní síti, falešný DNS. Nejnebezpečnější to je u nešifrovaného provozu — útočník vidí všechno v čistém textu.',
          ],
        },
        {
          heading: 'Proč to tady neděláme naostro',
          body: [
            'MITM potřebuje skutečnou síť mezi dvěma stroji — tu v garáži schválně nemáme (síť je vypnutá a vše běží na jednom virtuálu). Proto je tahle lekce **princip + vizuální simulace**, ne živý útok. Zato obranu si zapamatuj pořádně.',
          ],
        },
      ],
      why: [
        'MITM je důvod, proč tolik záleží na šifrování. Na veřejné Wi-Fi bez HTTPS by kdokoliv mezi tebou a serverem viděl (a mohl měnit) tvoje data.',
      ],
      defense: [
        'Šifruj spojení (**HTTPS/TLS**, VPN) a **ověřuj certifikáty** — varování o neplatném certifikátu nikdy neklikej pryč, může to být přesně probíhající MITM. V síti pomáhá ochrana proti ARP spoofingu a důvěryhodné DNS.',
      ],
      quiz: {
        questions: [
          {
            q: 'Co je podstata útoku Man in the Middle?',
            choices: [
              { text: 'Útočník se vklíní mezi dvě strany a vidí/mění jejich komunikaci', correct: true, explain: 'Přesně — oběma se tváří jako ten druhý.' },
              { text: 'Zničí server', correct: false, explain: 'To je spíš DoS, ne MITM.' },
              { text: 'Uhodne heslo', correct: false, explain: 'To je útok na hesla, ne MITM.' },
            ],
          },
          {
            q: 'Co nejlíp chrání před MITM?',
            choices: [
              { text: 'Šifrování (HTTPS/TLS, VPN) a ověřování certifikátů', correct: true, explain: 'Ano — šifrovaný a ověřený kanál útočník nepřečte.' },
              { text: 'Rychlejší internet', correct: false, explain: 'Nesouvisí.' },
              { text: 'Klikat pryč varování o certifikátu', correct: false, explain: 'Pravý opak — to je nebezpečné.' },
            ],
          },
        ],
      },
    },
  ],
}
