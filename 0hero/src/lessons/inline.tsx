import { Fragment, type ReactNode } from 'react'

/**
 * Jednoduchý inline renderer: **tučné**, `kód`, a odkazy [text](url).
 * Pro texty lekcí — ne plný markdown.
 */
export function renderInline(text: string): ReactNode {
  // rozděl na tokeny: **bold**, `code`, [text](url)
  const parts: ReactNode[] = []
  const re = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g
  let last = 0
  let m: RegExpExecArray | null
  let key = 0
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(<Fragment key={key++}>{text.slice(last, m.index)}</Fragment>)
    const tok = m[0]
    if (tok.startsWith('**')) {
      parts.push(<strong key={key++}>{tok.slice(2, -2)}</strong>)
    } else if (tok.startsWith('`')) {
      parts.push(
        <code key={key++} className="inl-code">
          {tok.slice(1, -1)}
        </code>,
      )
    } else {
      const lm = /\[([^\]]+)\]\(([^)]+)\)/.exec(tok)!
      parts.push(
        <a key={key++} href={lm[2]} target="_blank" rel="noopener noreferrer">
          {lm[1]}
        </a>,
      )
    }
    last = m.index + tok.length
  }
  if (last < text.length) parts.push(<Fragment key={key++}>{text.slice(last)}</Fragment>)
  return parts
}

/** Odstavce z pole řetězců. */
export function Paragraphs({ items, className }: { items: string[]; className?: string }) {
  return (
    <>
      {items.map((p, i) => (
        <p key={i} className={className}>
          {renderInline(p)}
        </p>
      ))}
    </>
  )
}
