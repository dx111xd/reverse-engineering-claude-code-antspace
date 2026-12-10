import type { ReactNode } from 'react'

/**
 * Zvýraznění syntaxe příkazu barvami z §6:
 * příkaz, přepínače, řetězce, cesty/IP, komentáře.
 * Jednoduchý tokenizer po "slovech" — stačí na výukové příkazy.
 */
export function highlightCommand(cmd: string): ReactNode {
  const out: ReactNode[] = []
  let key = 0

  // nejdřív odděl komentář za #
  let main = cmd
  let comment = ''
  const hashIdx = findCommentStart(cmd)
  if (hashIdx >= 0) {
    main = cmd.slice(0, hashIdx)
    comment = cmd.slice(hashIdx)
  }

  // tokenizace se zachováním mezer
  const tokens = main.match(/(\s+|[^\s]+)/g) ?? []
  let isFirstWord = true
  const commandKeywords = new Set([
    'sudo', 'apt', 'apt-get', 'apk', 'cd', 'ls', 'cat', 'echo', 'mkdir', 'rm', 'cp', 'mv',
    'chmod', 'chown', 'grep', 'find', 'ps', 'kill', 'nc', 'curl', 'wget', 'ssh', 'nmap',
    'john', 'medusa', 'patator', 'useradd', 'passwd', 'chpasswd', 'openssl', 'sha512sum',
    'cut', 'head', 'tail', 'sort', 'uniq', 'wc', 'man', 'whoami', 'id', 'pwd', 'touch',
    'service', 'systemctl', 'ip', 'ping', 'dig', 'host', 'netstat', 'ss', 'tar', 'gzip',
  ])

  for (const tok of tokens) {
    if (/^\s+$/.test(tok)) {
      out.push(tok)
      continue
    }
    let cls = ''
    if (isFirstWord || commandKeywords.has(tok) || tok === '|' || tok === '&&' || tok === ';') {
      cls = tok === '|' || tok === '&&' || tok === ';' ? 'h-op' : 'h-cmd'
      if (tok !== '|' && tok !== '&&' && tok !== ';') isFirstWord = false
    } else if (/^["'].*["']$/.test(tok) || /^["']/.test(tok)) {
      cls = 'h-string'
    } else if (tok.startsWith('-')) {
      cls = 'h-flag'
    } else if (/[/]/.test(tok) || /^\d{1,3}(\.\d{1,3}){3}/.test(tok) || tok.includes('127.0.0.1')) {
      cls = 'h-path'
    } else {
      cls = 'h-arg'
    }
    out.push(
      <span key={key++} className={cls}>
        {tok}
      </span>,
    )
  }
  if (comment) {
    out.push(
      <span key={key++} className="h-comment">
        {comment}
      </span>,
    )
  }
  return out
}

/** najde začátek komentáře # mimo uvozovky */
function findCommentStart(s: string): number {
  let inS = false
  let inD = false
  for (let i = 0; i < s.length; i++) {
    const c = s[i]
    if (c === "'" && !inD) inS = !inS
    else if (c === '"' && !inS) inD = !inD
    else if (c === '#' && !inS && !inD && (i === 0 || /\s/.test(s[i - 1]))) return i
  }
  return -1
}
