interface Props {
  size?: number
}

/** Vlastní wordmark 0²HER0 — art deco, mosazný akcent. Žádná cizí loga. */
export default function Logo({ size = 28 }: Props) {
  return (
    <span className="logo" style={{ fontSize: size }} aria-label="0 na druhou HER0">
      <span className="logo-z">0</span>
      <sup className="logo-sq">2</sup>
      <span className="logo-mid">HER</span>
      <span className="logo-z">0</span>
    </span>
  )
}
