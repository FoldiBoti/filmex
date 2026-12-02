import { useState } from "react";
import Fejlec from "./components/Fejlec";
import Fooldal from "./pages/Fooldal";
import Kereses from "./pages/Kereses";
import Profil from "./pages/Profil";
import type { Oldal } from "./types";

export default function App() {
  const [oldal, setOldal] = useState<Oldal>("fooldal");

  return (
    <>
      <Fejlec oldal={oldal} valt={setOldal} />
      {oldal === "fooldal" && <Fooldal />}
      {oldal === "kereses" && <Kereses />}
      {oldal === "profil" && <Profil />}
    </>
  );
}
