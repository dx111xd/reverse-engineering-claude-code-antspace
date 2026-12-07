/* Vstupní data pro cvičení §12 (smyšlené seedovací hodnoty). */
export const COMBO_LINES: string[] = [
  'tommy@test.cz:heslo123',
  'franta@test.cz:qwerty99',
  'karel@test.cz:motorka01',
  'anna@test.cz:slunicko7',
  'pavel@test.cz:fotbal2020',
  'jana@test.cz:kocicka88',
  'milan@test.cz:pivo12345',
  'eva@test.cz:prazdniny9',
  'petr@test.cz:traktor55',
  'lucie@test.cz:hodonin06',
  'michal@test.cz:silnice44',
  'kristyna@test.cz:kolobezka3',
  'radek@test.cz:vlakvlak1',
  'simona@test.cz:brno2024',
  'tomas@test.cz:garaz007',
]

/** cvičný cíl: tommy s heslem heslo123 (je to jedna z dvojic v combu). */
export const TARGET_CRED = 'tommy@test.cz:heslo123'
export const TARGET_PASSWORD = 'heslo123'
export const TARGET_FLAG = 'FLAG-0HERO-PWNED'

/** shellová příprava: zapíše combo.txt do ~ (pro setup cvičení) */
export function comboSetupScript(): string {
  const body = COMBO_LINES.map((l) => l.replace(/'/g, "")).join('\\n')
  return `printf '${body}\\n' > "$HOME/combo.txt"`
}
