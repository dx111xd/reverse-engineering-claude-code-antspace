/** Stránka s licencemi (§2). Jádro GPL-2.0, SDK MIT, fonty OFL, hudba CC0/volné. */
export default function LicencePage() {
  return (
    <div className="licence panel">
      <h1 className="licence-title">Licence a kredity</h1>
      <p className="licence-lead">
        0²HER0 je <strong>neoficiální výukový projekt</strong>. Nemá vazbu na OffSec, Kali Linux ani na
        tvůrce jakýchkoli her. Nepoužívá jejich názvy, loga, fonty ani grafiku.
      </p>

      <section className="licence-sec">
        <h2>Software</h2>
        <table className="licence-table">
          <tbody>
            <tr><td>unkernel — jádro Linuxu ve WASM</td><td>GPL-2.0-or-later</td></tr>
            <tr><td>unkernel — SDK (js/web)</td><td>MIT</td></tr>
            <tr><td>xterm.js (terminál)</td><td>MIT</td></tr>
            <tr><td>zxcvbn-ts (odhad síly hesla)</td><td>MIT</td></tr>
            <tr><td>React, Vite</td><td>MIT</td></tr>
          </tbody>
        </table>
        <p className="licence-note">
          npm balík <code>unkernel</code> je deklarovaný jako <code>MIT AND GPL-2.0-only</code>, protože
          veze GPL jádro a busybox. Při distribuci aplikace platí licenční závazky GPL k jádru.
        </p>
      </section>

      <section className="licence-sec">
        <h2>Fonty (self-hostované z Google Fonts)</h2>
        <table className="licence-table">
          <tbody>
            <tr><td>Poiret One (nadpisy)</td><td>SIL Open Font License 1.1</td></tr>
            <tr><td>Inter (text)</td><td>SIL Open Font License 1.1</td></tr>
            <tr><td>JetBrains Mono (kód)</td><td>SIL Open Font License 1.1</td></tr>
          </tbody>
        </table>
      </section>

      <section className="licence-sec">
        <h2>Hudba</h2>
        <p className="licence-note">
          Přehrávač čte playlist z <code>public/audio/</code>. Používají se <strong>jen skladby s ověřenou
          licencí</strong> (CC0 / volné dílo / CC BY s uvedením autora). Přehled je v souboru{' '}
          <code>CREDITS.md</code>. Soundtracky chráněných děl (např. ze hry Mafia) se nepoužívají.
        </p>
      </section>

      <section className="licence-sec">
        <h2>Důležité</h2>
        <p className="licence-warn">Zkoušej jen na vlastních systémech nebo s písemným souhlasem.</p>
        <p className="licence-note">
          Cvičení běží offline uvnitř virtuálu na <code>127.0.0.1</code>. Nikdy je nepoužívej proti cizím
          systémům bez povolení — viz lekce o etice a § 230 trestního zákoníku.
        </p>
      </section>
    </div>
  )
}
