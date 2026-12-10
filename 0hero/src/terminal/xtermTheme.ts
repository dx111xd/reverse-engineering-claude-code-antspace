import type { ITheme } from '@xterm/xterm'

/* ANSI paleta terminálu z promptu §6. Kontrast ověřen vůči tmavému pozadí. */
export const noirXtermTheme: ITheme = {
  background: 'rgba(18, 16, 16, 0)', // průhledné — CSS gradient prosvítá (§6)
  foreground: '#e6dccb',
  cursor: '#d9a752',
  cursorAccent: '#120f0d',
  selectionBackground: 'rgba(142, 59, 50, 0.45)',
  selectionForeground: '#f3ece0',

  black: '#1c120d',
  red: '#e5705f', // chyby
  green: '#a9c181', // řetězce
  yellow: '#e59a4c', // varování
  blue: '#8fa8d6', // cesty
  magenta: '#c8a15a', // mosaz
  cyan: '#7fb7be', // přepínače
  white: '#e6dccb',

  brightBlack: '#8d8178', // komentáře
  brightRed: '#e5705f',
  brightGreen: '#a9c181',
  brightYellow: '#f2c879', // příkazy
  brightBlue: '#8fa8d6',
  brightMagenta: '#c8a15a',
  brightCyan: '#7fb7be',
  brightWhite: '#e8dfd0',
}
