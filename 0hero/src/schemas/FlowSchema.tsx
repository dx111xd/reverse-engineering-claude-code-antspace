/* Parametrizované SVG schéma: kdo → co → kam → výsledek (§4).
   Vlastní vektorová grafika v noir paletě, škáluje se přes viewBox. */

export type NodeKind = 'actor' | 'tool' | 'target' | 'result' | 'neutral'

export interface FlowNode {
  role: string // kdo / co / kam / výsledek
  title: string
  sub?: string
  kind: NodeKind
}

const FILL: Record<NodeKind, string> = {
  actor: '#211b18',
  tool: '#1a1614',
  target: '#231614',
  result: '#1a1e16',
  neutral: '#1a1614',
}
const STROKE: Record<NodeKind, string> = {
  actor: '#c8a15a',
  tool: '#9c9087',
  target: '#8e3b32',
  result: '#7f9a5a',
  neutral: '#332b26',
}
const TITLECOL: Record<NodeKind, string> = {
  actor: '#e8dfd0',
  tool: '#e8dfd0',
  target: '#e8dfd0',
  result: '#e8dfd0',
  neutral: '#e8dfd0',
}

export default function FlowSchema({
  nodes,
  caption,
}: {
  nodes: FlowNode[]
  caption?: string
}) {
  const n = nodes.length
  const W = 760
  const padX = 16
  const gap = 18
  const boxW = (W - padX * 2 - gap * (n - 1)) / n
  const boxH = 92
  const top = 34
  const H = top + boxH + 40

  return (
    <figure className="schema">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={caption ?? 'Schéma'} className="schema-svg">
        <defs>
          <marker id="arrow" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto" markerUnits="strokeWidth">
            <path d="M0,0 L7,3 L0,6 Z" fill="#c8a15a" />
          </marker>
        </defs>
        {nodes.map((node, i) => {
          const x = padX + i * (boxW + gap)
          return (
            <g key={i}>
              {/* role tag */}
              <text x={x + boxW / 2} y={top - 12} textAnchor="middle" className="schema-role">
                {node.role}
              </text>
              <rect
                x={x}
                y={top}
                width={boxW}
                height={boxH}
                rx={10}
                fill={FILL[node.kind]}
                stroke={STROKE[node.kind]}
                strokeWidth={1.5}
              />
              <text x={x + boxW / 2} y={top + 38} textAnchor="middle" className="schema-title" fill={TITLECOL[node.kind]}>
                {node.title}
              </text>
              {node.sub && (
                <text x={x + boxW / 2} y={top + 60} textAnchor="middle" className="schema-sub">
                  {wrap(node.sub)}
                </text>
              )}
              {i < n - 1 && (
                <line
                  x1={x + boxW + 2}
                  y1={top + boxH / 2}
                  x2={x + boxW + gap - 2}
                  y2={top + boxH / 2}
                  stroke="#c8a15a"
                  strokeWidth={2}
                  markerEnd="url(#arrow)"
                />
              )}
            </g>
          )
        })}
      </svg>
      {caption && <figcaption className="schema-cap">{caption}</figcaption>}
    </figure>
  )
}

// zkrátí dlouhý podtitul (SVG text se nezalamuje sám)
function wrap(s: string): string {
  return s.length > 22 ? s.slice(0, 21) + '…' : s
}
