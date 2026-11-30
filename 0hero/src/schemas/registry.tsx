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
