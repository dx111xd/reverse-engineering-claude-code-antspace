/* Malý český slovník pro zxcvbn — běžná česká hesla, jména a slova.
   Díky němu hodnotí „heslo123", „slunicko" apod. realisticky jako slabá. */
export const czechCommon: string[] = [
  // běžná hesla
  'heslo', 'heslo123', 'tajne', 'tajneheslo', 'admin', 'spravce', 'uzivatel',
  'qwertz', 'qwerty', 'asdfgh', 'yxcvbn', '123456', 'nicneni',
  // slova z typických hesel
  'motorka', 'slunicko', 'fotbal', 'hokej', 'kocicka', 'pejsek', 'pivo',
  'prazdniny', 'traktor', 'silnice', 'kolobezka', 'vlak', 'auto', 'garaz',
  'laska', 'srdce', 'miláček', 'milacek', 'kytka', 'kytička', 'rodina',
  'penize', 'prace', 'skola', 'leto', 'zima', 'jaro', 'podzim',
  // města
  'praha', 'brno', 'ostrava', 'plzen', 'olomouc', 'liberec', 'hradec',
  'pardubice', 'zlin', 'kladno', 'hodonin', 'tabor', 'decin',
  // jména (křestní)
  'tommy', 'tomas', 'tomáš', 'honza', 'jan', 'petr', 'pavel', 'martin',
  'jakub', 'lukas', 'lukáš', 'david', 'michal', 'karel', 'franta', 'frantisek',
  'milan', 'radek', 'marek', 'ondrej', 'ondřej', 'adam', 'filip', 'vojta',
  'anna', 'eva', 'jana', 'lucie', 'katka', 'kateřina', 'tereza', 'veronika',
  'lenka', 'petra', 'marie', 'hana', 'simona', 'kristyna', 'kristýna',
  'barbora', 'nikola', 'michaela', 'klara', 'klára',
  // příjmení běžná
  'novak', 'novák', 'svoboda', 'novotny', 'dvorak', 'dvořák', 'cerny', 'černý',
  'prochazka', 'procházka', 'kucera', 'kučera', 'vesely', 'veselý',
  // nadávky/slang (nízké entropie)
  'debil', 'vole', 'kokot', 'sracka', 'prdel',
]
