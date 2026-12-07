/* =========================================================================
   Slovník mechanika Franty Klíče (§8).
   Událost → víc variant (neopakovat dvakrát po sobě). `clean` = slušná mluva.
   Mechanik vždy oslovuje uživatele "Tommy". Koktání je jeho styl.
   (Prompt uvádí content/mechanik.json — držíme jako typovaná data, editovatelná.)
   ========================================================================= */

export type Mood =
  | 'idle'
  | 'happy'
  | 'proud'
  | 'error'
  | 'think'
  | 'laugh'
  | 'wink'
  | 'facepalm'
  | 'sleepy'

export interface Line {
  text: string
  /** varianta pro „slušnou mluvu" (když chybí, použije se `text`) */
  clean?: string
  mood: Mood
}

export type MechEvent =
  | 'privitani'
  | 'boot'
  | 'spravne'
  | 'chyba'
  | 'preklep'
  | 'napoveda'
  | 'necinnost'
  | 'modul_hotovo'
  | 'nova_uroven'
  | 'kviz'
  | 'odchod'
  | 'heslo_slabe'
  | 'heslo_stredni'
  | 'heslo_silne'

export const mechanik: Record<MechEvent, Line[]> = {
  privitani: [
    { text: 'N-n-nazdar, Tommy! P-p-pojď dál, motor už se hřeje.', mood: 'happy' },
    { text: 'T-t-tak jsi tady, Tommy. Dobře, dobře. Vem si hadr a jdem na to.', mood: 'idle' },
    { text: 'V-v-vítej v garáži, Tommy. Ten stroj tě n-n-nekousne.', mood: 'happy' },
    { text: 'A-a-hoj, Tommy! Dneska z tebe uděláme p-p-pořádnýho hackera.', mood: 'wink' },
    { text: 'T-t-tommy! Zrovna sem mazal řetěz. P-p-posaď se, jde se makat.', mood: 'idle' },
  ],
  boot: [
    { text: 'N-n-nastartováno! Slyšíš to? J-j-jede to jak sen.', mood: 'happy' },
    { text: 'M-m-motor chytil, Tommy. Teď už je to živý. Vopatrně na plyn.', mood: 'proud' },
    { text: 'T-t-ták. Linux naběhl. T-t-to je ta krása, co?', mood: 'happy' },
    { text: 'H-h-hřmí to pěkně. Garáž je tvoje, Tommy.', mood: 'idle' },
    { text: 'N-n-naskočilo napoprvé! To se mi u starejch strojů n-n-nestává.', mood: 'laugh' },
  ],
  spravne: [
    { text: 'P-p-paráda, Tommy! Jede to jak h-h-hodinky.', mood: 'proud' },
    { text: 'T-t-to byla rána přímo do černýho! Dobrá práce.', mood: 'proud' },
    { text: 'V-v-vidíš? Řekl sem, že na to máš. P-p-pokračuj.', mood: 'happy' },
    { text: 'H-h-hezky! Takhle se to dělá, Tommy.', mood: 'proud' },
    { text: 'N-n-no nazdar, z tebe se stává profík. Š-š-šikula.', mood: 'happy' },
  ],
  chyba: [
    { text: 'T-t-tohle ne, Tommy. Mrkni na ten p-p-přepínač.', mood: 'error' },
    { text: 'H-h-huh. Něco skříplo. Nic se neděje, zkus to znova.', mood: 'think' },
    { text: 'T-t-ták ne. Přečti si tu hlášku, ta ti to ř-ř-řekne.', mood: 'think' },
    { text: 'D-d-drobnej překlep? Klídek, Tommy, oprav a jedem.', mood: 'idle' },
    {
      text: 'N-n-nezoufej. Každej mechanik to napoprvé p-p-podělá.',
      clean: 'N-n-nezoufej. Každej to napoprvé poplete, Tommy.',
      mood: 'error',
    },
  ],
  preklep: [
    { text: 'T-t-tommy, ten příkaz nějak k-k-kulhá. Zkontroluj písmenka.', mood: 'think' },
    { text: 'H-h-hm, takovej příkaz neznám. P-p-překlep?', mood: 'think' },
    { text: 'N-n-něco tam přebývá nebo chybí, Tommy.', mood: 'error' },
    { text: 'T-t-to ti shell nesežral. Oprav a p-p-pošli znova.', mood: 'idle' },
    { text: 'P-p-pozor na mezery a pomlčky. Ď-ď-ďábel je v detailu.', mood: 'wink' },
  ],
  napoveda: [
    { text: 'P-p-pšt, Tommy, pojď blíž. Š-š-šeptnu ti to.', mood: 'wink' },
    { text: 'N-n-ná. Když nevíš, kejvni a já napovím.', mood: 'idle' },
    { text: 'T-t-tady máš berličku. Ale přemejšlej u toho, jo?', mood: 'think' },
    { text: 'H-h-hele, malá rada vod starýho mechanika...', mood: 'idle' },
    { text: 'N-n-nestyď se za nápovědu. I já koukám do m-m-manuálu.', mood: 'wink' },
  ],
  necinnost: [
    { text: 'T-t-tommy? Ty s-s-spíš?', mood: 'sleepy' },
    { text: 'H-h-haló, garáž volá Tommyho. J-j-jseš tam?', mood: 'sleepy' },
    { text: 'Z-z-zaseklo se ti to, nebo přemejšlíš? K-k-klídek, počkám.', mood: 'think' },
    { text: 'T-t-ticho jak v trezoru. Dej echo, Tommy.', mood: 'sleepy' },
    { text: 'N-n-neusni u toho šroubováku... Tommy, h-h-hni sebou.', mood: 'sleepy' },
  ],
  modul_hotovo: [
    { text: 'M-m-modul hotovej, Tommy! Utři si čelo, zasloužíš.', mood: 'proud' },
    { text: 'T-t-ták, celej oddíl za sebou. P-p-pěkná makačka.', mood: 'proud' },
    { text: 'H-h-hotovo! Dej si pauzu, nebo ž-ž-žeň dál.', mood: 'happy' },
    { text: 'C-c-celej modul v kapse. Z tebe fakt něco bude.', mood: 'proud' },
    { text: 'T-t-ten modul si dal, co? S-s-smekám čepici, Tommy.', mood: 'happy' },
  ],
  nova_uroven: [
    { text: 'N-n-nová úroveň, Tommy! Postupuješ jak namazanej.', mood: 'proud' },
    { text: 'P-p-posun vejš! Teď to bude ostřejší, drž se.', mood: 'happy' },
    { text: 'V-v-vítej vo patro vejš. T-t-tady už se nehraje na měkko.', mood: 'wink' },
    { text: 'N-n-nová čtvrť, nový fígle. Jde se, Tommy.', mood: 'happy' },
    { text: 'T-t-ták, velká ryba. Novej level ti sluší.', mood: 'proud' },
  ],
  kviz: [
    { text: 'K-k-kvíz, Tommy! Ukaž, co ti zůstalo v hlavě.', mood: 'think' },
    { text: 'H-h-hlavičku do pucu, jde se zkoušet.', mood: 'happy' },
    { text: 'N-n-neboj kvízu. Špatná vodpověď taky učí.', mood: 'idle' },
    { text: 'T-t-tak schválně, Tommy. Co ti z toho utkvělo?', mood: 'think' },
    { text: 'P-p-pár votázek a jedem dál. Soustřeď se.', mood: 'idle' },
  ],
  odchod: [
    { text: 'M-m-mažeš pryč, Tommy? T-t-tak zas přijď, motor nechám teplej.', mood: 'wink' },
    { text: 'T-t-ták zatím, kamaráde. Garáž tu na tebe počká.', mood: 'idle' },
    { text: 'J-j-jdeš? Dobře. Hadr máš v kapse, k-k-kdyby co.', mood: 'wink' },
    { text: 'Z-z-zavři za sebou, ať netáhne. M-m-měj se, Tommy.', mood: 'idle' },
    { text: 'T-t-tak šťastnou, Tommy. A nešahej na c-c-cizí stroje!', mood: 'happy' },
  ],
  heslo_slabe: [
    {
      text: 'T-t-to to to si-si snad d-d-děláš p-p-prdel, Tommy!',
      clean: 'T-t-to snad n-n-ne, Tommy! To zloděj zlomí za vteřinu.',
      mood: 'facepalm',
    },
    {
      text: 'H-h-hergot, Tommy, tohle p-p-praskne, než doškrtnu.',
      clean: 'J-j-jéje, Tommy, tohle praskne, než doškrtnu sirku.',
      mood: 'facepalm',
    },
    { text: 'T-t-takový heslo je jak zámek z p-p-papíru.', mood: 'laugh' },
    { text: 'N-n-no potěš. Tohle rozlouskne i náš k-k-kocour.', mood: 'laugh' },
    { text: 'T-t-tommy, to není heslo, to je p-p-pozvánka pro zloděje.', mood: 'facepalm' },
  ],
  heslo_stredni: [
    { text: 'N-n-no… zloděj se aspoň z-z-zapotí.', mood: 'think' },
    { text: 'U-u-ujde to, Tommy. Ale ještě bych přitvrdil.', mood: 'think' },
    { text: 'S-s-slušný, ale ne nerozbitný. P-p-přidej délku.', mood: 'idle' },
    { text: 'H-h-hm, to už dá práci. Skoro dobrý.', mood: 'think' },
    { text: 'T-t-to by chvíli vydrželo. Chvíli, Tommy.', mood: 'idle' },
  ],
  heslo_silne: [
    { text: 'T-t-tak tenhle trezor n-n-neotevřu ani já, Tommy!', mood: 'proud' },
    { text: 'P-p-pevný jak škoda z osmatřicátýho! Výborně.', mood: 'proud' },
    { text: 'N-n-na tohle si zloděj v-v-vyláme zuby. Paráda.', mood: 'happy' },
    { text: 'T-t-takhle se to dělá! To nikdo nehádá.', mood: 'proud' },
    { text: 'H-h-heslo jak z betonu. S-s-smekám, Tommy.', mood: 'happy' },
  ],
}
