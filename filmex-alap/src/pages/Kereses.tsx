import { useState } from "react";
import { FILMEK } from "../adatok";
import FilmKartya from "../components/FilmKartya";

export default function Kereses() {
  const [szoveg, setSzoveg] = useState(""); // amit a felhasználó beírt

  // Szűrés: csak azok a filmek maradnak, amik címében benne van a beírt szöveg
  const talalatok = FILMEK.filter(f =>
    f.cim.toLowerCase().includes(szoveg.toLowerCase())
  );

  return (
    <main>
      <h2 className="cim">Keresés</h2>
      <input
        type="search"
        placeholder="Film címe..."
        value={szoveg}
        onChange={e => setSzoveg(e.target.value)}
      />
      <p style={{ margin: "12px 0" }}>{talalatok.length} találat</p>
      <section className="filmek">
        {talalatok.map(f => <FilmKartya key={f.id} film={f} />)}
      </section>
    </main>
  );
}
