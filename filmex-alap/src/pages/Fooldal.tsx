import { FILMEK } from "../adatok";
import FilmKartya from "../components/FilmKartya";

export default function Fooldal() {
  return (
    <main>
      <h2 className="cim">Népszerű filmek</h2>
      <section className="filmek">
        {FILMEK.map(f => <FilmKartya key={f.id} film={f} />)}
      </section>
    </main>
  );
}
