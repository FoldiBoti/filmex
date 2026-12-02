import { useState } from "react";

export default function Profil() {
  const [nev, setNev] = useState("Felhasználónév");

  return (
    <main>
      <h2 className="cim">Profil</h2>
      <p>Üdv, <strong>{nev}</strong>!</p>
      <p style={{ margin: "12px 0" }}>Változtasd meg a neved:</p>
      <input value={nev} onChange={e => setNev(e.target.value)} />
    </main>
  );
}
