import type { ReactNode } from 'react'
import FlowSchema, { type FlowNode } from './FlowSchema'

/* Registr velkých schémat lekcí. Klíč = `schema` v datech lekce. */
const SCHEMAS: Record<string, { nodes: FlowNode[]; caption: string }> = {
  'pentest-flow': {
    caption: 'Pentest je férová hra s pravidly: bez souhlasu to není test, ale průšvih.',
    nodes: [
      { role: 'KDO', title: 'Ty — tester', sub: 'etický útočník', kind: 'actor' },
      { role: 'ČÍM', title: 'Nástroje', sub: 'Linux + nářadí', kind: 'tool' },
      { role: 'KAM', title: 'Cvičný cíl', sub: 'jen se souhlasem', kind: 'target' },
      { role: 'VÝSLEDEK', title: 'Nález + report', sub: 'jak to opravit', kind: 'result' },
    ],
  },
  'co-je-kali': {
    caption: 'Kali = obyčejný Linux (Debian) s předpřipraveným kufříkem nástrojů.',
    nodes: [
      { role: 'ZÁKLAD', title: 'Linux (Debian)', sub: 'operační systém', kind: 'neutral' },
      { role: 'NAVRCH', title: 'Balík nástrojů', sub: 'nmap, john, …', kind: 'tool' },
      { role: 'PRO KOHO', title: 'Testeři', sub: 'bezpečnost', kind: 'actor' },
      { role: 'K ČEMU', title: 'Hledání děr', sub: 'než je najde zloděj', kind: 'result' },
    ],
  },
  'ziskat-system': {
    caption: 'Nemusíš nic mazat: vyzkoušej to ve virtuálu nebo rovnou tady v prohlížeči.',
    nodes: [
      { role: 'STÁHNEŠ', title: 'Obraz systému', sub: 'ISO / VM', kind: 'tool' },
      { role: 'KAM', title: 'Virtuál', sub: 'oddělená krabice', kind: 'neutral' },
      { role: 'NEBO', title: 'Prohlížeč', sub: 'tahle garáž', kind: 'actor' },
      { role: 'VÝSLEDEK', title: 'Bezpečná hra', sub: 'nic nerozbiješ', kind: 'result' },
    ],
  },
  'command-anatomy': {
    caption: 'Každý příkaz má stavbu: co spustit, s jakým nastavením, na čem.',
    nodes: [
      { role: 'PROMPT', title: '$', sub: 'čeká na tebe', kind: 'neutral' },
      { role: 'PŘÍKAZ', title: 'ls', sub: 'co udělat', kind: 'actor' },
      { role: 'PŘEPÍNAČ', title: '-la', sub: 'jak to udělat', kind: 'tool' },
      { role: 'CÍL', title: '/home', sub: 'na čem', kind: 'target' },
    ],
  },
  'po-instalaci': {
    caption: 'První kroky v novém systému: aktualizovat, neběhat pořád jako root, zkontrolovat nářadí.',
    nodes: [
      { role: 'NEJDŘÍV', title: 'Aktualizace', sub: 'update & upgrade', kind: 'tool' },
      { role: 'POTOM', title: 'Běžný účet', sub: 'ne pořád root', kind: 'actor' },
      { role: 'PAK', title: 'Nářadí', sub: 'co mám po ruce', kind: 'neutral' },
      { role: 'VÝSLEDEK', title: 'Čistý start', sub: 'připraveno', kind: 'result' },
    ],
  },
  'owasp': {
    caption: 'Web bere vstup od uživatele. Neošetřený vstup = díra (třeba path traversal).',
    nodes: [
      { role: 'VSTUP', title: 'Od uživatele', sub: 'jméno souboru', kind: 'actor' },
      { role: 'CHYBA', title: 'Neošetřeno', sub: '../ projde', kind: 'target' },
      { role: 'ÚTOK', title: 'Path traversal', sub: 'útěk ze složky', kind: 'tool' },
      { role: 'ZISK', title: 'Cizí soubory', sub: 'konfigy, hesla', kind: 'result' },
    ],
  },
  'injection': {
    caption: 'Vstup, který se stane příkazem. Středník oddělí a propašuje tvůj kód.',
    nodes: [
      { role: 'SLUŽBA', title: 'ping $vstup', sub: 'slepuje příkaz', kind: 'neutral' },
      { role: 'VSTUP', title: 'x; cat tajne', sub: 'propašuješ `;`', kind: 'actor' },
      { role: 'SHELL', title: 'spustí obojí', sub: 'ping i tvůj kód', kind: 'target' },
      { role: 'ZISK', title: 'Vlajka', sub: 'ovládnutí', kind: 'result' },
    ],
  },
  'privesc': {
    caption: 'Z běžného účtu nahoru: najdi, co spouští root a kam smíš psát.',
    nodes: [
      { role: 'JSI', title: 'běžný účet', sub: 'uvnitř, ale nízko', kind: 'actor' },
      { role: 'HLEDÁŠ', title: 'SUID / zápis', sub: 'find -perm', kind: 'tool' },
      { role: 'NAJDEŠ', title: 'skript roota', sub: 'world-writable', kind: 'target' },
      { role: 'VÝŠ', title: 'root', sub: 'plná kontrola', kind: 'result' },
    ],
  },
  'report': {
    caption: 'Produkt testu: co, jak vážné, jak zneužít — a hlavně jak opravit.',
    nodes: [
      { role: 'NÁLEZ', title: 'Co a kde', sub: 'popis + důkaz', kind: 'neutral' },
      { role: 'MÍRA', title: 'Závažnost', sub: 'nízká–kritická', kind: 'target' },
      { role: 'DOPAD', title: 'Co hrozí', sub: 'pro byznys', kind: 'tool' },
      { role: 'NÁPRAVA', title: 'Jak opravit', sub: 'konkrétně', kind: 'result' },
    ],
  },
  'hero-zakazka': {
    caption: 'Celý řetězec: průzkum → sken → enumerace → zneužití → report.',
    nodes: [
      { role: 'PRŮZKUM', title: 'Sken', sub: 'najdi port', kind: 'neutral' },
      { role: 'ENUM', title: 'Banner', sub: 'co běží', kind: 'tool' },
      { role: 'PRŮNIK', title: 'Exploit', sub: 'vlajka', kind: 'target' },
      { role: 'ZÁVĚR', title: 'Report', sub: 'nález + náprava', kind: 'result' },
    ],
  },
  'recon': {
    caption: 'Nejdřív sbírej informace — pasivně (neviditelně) i aktivně (ptáš se cíle).',
    nodes: [
      { role: 'PASIVNĚ', title: 'Veřejné info', sub: 'DNS, web, úniky', kind: 'neutral' },
      { role: 'AKTIVNĚ', title: 'Ptáš se cíle', sub: 'skenuješ, ťukáš', kind: 'tool' },
      { role: 'SBÍRÁŠ', title: 'Adresy, verze', sub: 'uživatelé, služby', kind: 'actor' },
      { role: 'VÝSLEDEK', title: 'Mapa cíle', sub: 'kudy dovnitř', kind: 'result' },
    ],
  },
  'sken': {
    caption: 'Ťukáš na porty: který odpoví, tam něco poslouchá. nmap to dělá hromadně.',
    nodes: [
      { role: 'TY', title: 'Skener', sub: 'nc / nmap', kind: 'actor' },
      { role: 'ZKOUŠÍŠ', title: 'Porty', sub: '1–65535', kind: 'tool' },
      { role: 'ODPOVĚĎ', title: 'Otevřený?', sub: 'poslouchá služba', kind: 'target' },
      { role: 'VÝSLEDEK', title: 'Seznam vstupů', sub: 'co útočit', kind: 'result' },
    ],
  },
  'enum': {
    caption: 'Služba se připojením často sama představí verzí — a verze prozradí díry.',
    nodes: [
      { role: 'PORT', title: 'Otevřený', sub: 'něco tam je', kind: 'neutral' },
      { role: 'PŘIPOJÍŠ', title: 'nc / curl', sub: 'přečteš banner', kind: 'actor' },
      { role: 'DOSTANEŠ', title: 'Název + verze', sub: 'SluzbaX 1.3.7', kind: 'target' },
      { role: 'VÝSLEDEK', title: 'Známé díry', sub: 'té verze', kind: 'result' },
    ],
  },
  'hashe': {
    caption: 'Heslo → jednosměrný hash (+ sůl). Útok = hádej heslo, zahashuj, porovnej.',
    nodes: [
      { role: 'HESLO', title: 'heslo123', sub: 'co chceš zjistit', kind: 'target' },
      { role: 'SŮL', title: '+ salt', sub: 'náhodný přívažek', kind: 'tool' },
      { role: 'HASH', title: '$6$…', sub: 'co je uložené', kind: 'neutral' },
      { role: 'ÚTOK', title: 'hádej a porovnej', sub: 'zpět to nejde', kind: 'actor' },
    ],
  },
  'online-utok': {
    caption: 'Zkoušíš dvojice proti živé službě. Brzdí tě síť a obrana serveru.',
    nodes: [
      { role: 'SEZNAM', title: 'combo.txt', sub: 'uživatel:heslo', kind: 'tool' },
      { role: 'NÁSTROJ', title: 'Medusa/Patator', sub: 'tady: nc smyčka', kind: 'actor' },
      { role: 'CÍL', title: 'živá služba', sub: '127.0.0.1:2222', kind: 'target' },
      { role: 'LIMIT', title: 'síť + obrana', sub: 'rate limit, 2FA', kind: 'result' },
    ],
  },
  'offline-utok': {
    caption: 'Máš hashe u sebe — žádná služba nebrzdí. Limit je jen výpočetní výkon.',
    nodes: [
      { role: 'MÁŠ', title: 'hashe', sub: 'únik / shadow', kind: 'target' },
      { role: 'NÁSTROJ', title: 'John', sub: 'tady: mkpasswd smyčka', kind: 'actor' },
      { role: 'ZKOUŠÍŠ', title: 'wordlist', sub: 'miliardy/s na GPU', kind: 'tool' },
      { role: 'LIMIT', title: 'jen výkon', sub: 'rychlé = bleskové', kind: 'result' },
    ],
  },
  'mitm': {
    caption: 'Útočník se vklíní mezi dvě strany — oběma se tváří jako ten druhý.',
    nodes: [
      { role: 'TY', title: 'Klient', sub: 'myslíš: mluvím s webem', kind: 'actor' },
      { role: 'UPROSTŘED', title: 'Útočník', sub: 'čte i mění', kind: 'target' },
      { role: 'DRUHÁ', title: 'Server', sub: 'myslí: mluví klient', kind: 'neutral' },
      { role: 'OBRANA', title: 'HTTPS/TLS', sub: 'ověř certifikát', kind: 'result' },
    ],
  },
  'fs-cesty': {
    caption: 'Strom adresářů: od kořene dolů. Zkratky ~ (domov), . (tady), .. (výš).',
    nodes: [
      { role: 'KOŘEN', title: '/', sub: 'začátek všeho', kind: 'neutral' },
      { role: 'VĚTEV', title: '/home', sub: 'domovy', kind: 'tool' },
      { role: 'TVŮJ', title: '~ = /home/user', sub: 'tvoje věci', kind: 'actor' },
      { role: 'POHYB', title: 'cd / ls / pwd', sub: 'orientace', kind: 'result' },
    ],
  },
  'fs-prava': {
    caption: 'Práva rwx pro vlastníka, skupinu a ostatní. Čísla: r=4, w=2, x=1.',
    nodes: [
      { role: 'KDO', title: 'u / g / o', sub: 'vlastník/skup./ostatní', kind: 'actor' },
      { role: 'CO', title: 'r w x', sub: 'čti/piš/spusť', kind: 'tool' },
      { role: 'NÁSTROJ', title: 'chmod', sub: 'mění práva', kind: 'neutral' },
      { role: 'CÍL', title: 'nejmíň práv', sub: 'bezpečí', kind: 'result' },
    ],
  },
  'uzivatele': {
    caption: 'Účty v /etc/passwd, hesla (hashe) v /etc/shadow. Root = uid 0.',
    nodes: [
      { role: 'ÚČTY', title: '/etc/passwd', sub: 'kdo existuje', kind: 'neutral' },
      { role: 'TY', title: 'id / whoami', sub: 'kdo jsem', kind: 'actor' },
      { role: 'MOC', title: 'sudo', sub: 'půjčení práv', kind: 'tool' },
      { role: 'POZOR', title: 'root = uid 0', sub: 'všemocný', kind: 'target' },
    ],
  },
  'procesy': {
    caption: 'Běžící program = proces s číslem PID. Pozadí přes &, ukončení přes kill.',
    nodes: [
      { role: 'BĚŽÍ', title: 'proces (PID)', sub: 'ps / top', kind: 'neutral' },
      { role: 'POZADÍ', title: '& a $!', sub: 'nech běžet', kind: 'tool' },
      { role: 'ŘÍDÍŠ', title: 'kill', sub: 'signály', kind: 'actor' },
      { role: 'CÍL', title: 'běží jako root?', sub: 'zajímavé', kind: 'target' },
    ],
  },
  'bash-skript': {
    caption: 'Skript = soubor příkazů. Shebang → spustitelný → cyklus nad seznamem.',
    nodes: [
      { role: 'SOUBOR', title: '#!/bin/sh', sub: 'shebang', kind: 'neutral' },
      { role: 'SPUSTIT', title: 'chmod +x', sub: './skript.sh', kind: 'tool' },
      { role: 'LOGIKA', title: 'if / for / while', sub: 'rozhoduj, opakuj', kind: 'actor' },
      { role: 'VÝSLEDEK', title: 'automatizace', sub: 'i útoky', kind: 'result' },
    ],
  },
  'site-loopback': {
    caption: 'IP (dům) + port (dveře). Služba poslouchá, klient se připojí — vše na 127.0.0.1.',
    nodes: [
      { role: 'ADRESA', title: '127.0.0.1', sub: 'tady u mě', kind: 'neutral' },
      { role: 'DVEŘE', title: 'port', sub: '1–65535', kind: 'tool' },
      { role: 'SLUŽBA', title: 'nc -l', sub: 'poslouchá', kind: 'target' },
      { role: 'KLIENT', title: 'nc / curl', sub: 'připojí se', kind: 'actor' },
    ],
  },
  'tool-categories': {
    caption: 'Nástroje se dají poskládat podle fáze testu — od rozhlédnutí po úklid.',
    nodes: [
      { role: 'PRŮZKUM', title: 'Mapování', sub: 'nmap, netcat', kind: 'neutral' },
      { role: 'ÚTOK', title: 'Zneužití', sub: 'web, služby', kind: 'target' },
      { role: 'HESLA', title: 'Lámání', sub: 'john, hydra', kind: 'tool' },
      { role: 'ZÁVĚR', title: 'Report', sub: 'co a jak spravit', kind: 'result' },
    ],
  },
  'ethics-scope': {
    caption: 'Bez tří věcí to není test: povolení, jasný rozsah a mez, kterou nepřekročíš.',
    nodes: [
      { role: 'POVOLENÍ', title: 'Souhlas', sub: 'písemně', kind: 'actor' },
      { role: 'ROZSAH', title: 'Co a kde', sub: 'jen dohodnuté cíle', kind: 'tool' },
      { role: 'MEZE', title: 'Pravidla', sub: 'co se nesmí', kind: 'target' },
      { role: 'VÝSTUP', title: 'Report', sub: 'nálezy + náprava', kind: 'result' },
    ],
  },
  'vlastni-lab': {
    caption: 'Vlastní laboratoř = bezpečné hřiště, kde smíš útočit, protože je tvoje.',
    nodes: [
      { role: 'TY', title: 'Útočný stroj', sub: 'Kali / garáž', kind: 'actor' },
      { role: 'SÍŤ', title: 'Oddělená', sub: 'nic ven', kind: 'neutral' },
      { role: 'CÍL', title: 'Zranitelný stroj', sub: 'Juice Shop…', kind: 'target' },
      { role: 'VÝSLEDEK', title: 'Učení beze škod', sub: 'legálně', kind: 'result' },
    ],
  },
  'software-sprava': {
    caption: 'Software se v Linuxu neinstaluje z webu — bereš ho ze správce balíčků.',
    nodes: [
      { role: 'ZDROJ', title: 'Repozitář', sub: 'ověřený sklad', kind: 'neutral' },
      { role: 'NÁSTROJ', title: 'apt / apk', sub: 'správce balíčků', kind: 'tool' },
      { role: 'AKCE', title: 'install', sub: 'přidá program', kind: 'actor' },
      { role: 'VÝSLEDEK', title: 'Hotovo', sub: 'i se závislostmi', kind: 'result' },
    ],
  },
}

export function getSchema(id: string | undefined): ReactNode | null {
  if (!id) return null
  const s = SCHEMAS[id]
  if (!s) return null
  return <FlowSchema nodes={s.nodes} caption={s.caption} />
}

export function hasSchema(id: string | undefined): boolean {
  return !!id && id in SCHEMAS
}
