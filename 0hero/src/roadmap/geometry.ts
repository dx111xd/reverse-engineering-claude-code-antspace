/* Pomocná geometrie pro roadmapu. */

export interface Pt {
  x: number
  y: number
}

/** Rozmístí n zastávek hadovitě (serpentine) do plochy. */
export function layoutStops(n: number, W: number, H: number, cols = 4): Pt[] {
  const mx = W * 0.1
  const my = H * 0.16
  const usableW = W - mx * 2
  const usableH = H - my * 2
  const rows = Math.max(1, Math.ceil(n / cols))
  const colStep = cols > 1 ? usableW / (cols - 1) : 0
  const rowStep = rows > 1 ? usableH / (rows - 1) : 0
  const pts: Pt[] = []
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / cols)
    let col = i % cols
    if (row % 2 === 1) col = cols - 1 - col // hadovitě
    // lehké organické vlnění
    const jitterY = Math.sin(i * 1.7) * rowStep * 0.12
    pts.push({
      x: mx + col * colStep,
      y: my + row * rowStep + jitterY,
    })
  }
  return pts
}

/** Catmull-Rom → hladká SVG cesta skrz body. */
export function smoothPath(points: Pt[]): string {
  if (points.length < 2) return ''
  const p = points
  let d = `M ${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i]
    const p1 = p[i]
    const p2 = p[i + 1]
    const p3 = p[i + 2] ?? p2
    const c1x = p1.x + (p2.x - p0.x) / 6
    const c1y = p1.y + (p2.y - p0.y) / 6
    const c2x = p2.x - (p3.x - p1.x) / 6
    const c2y = p2.y - (p3.y - p1.y) / 6
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`
  }
  return d
}
