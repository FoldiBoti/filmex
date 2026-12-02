import type { Film } from "../types";
import Csillagok from "./Csillagok";

// A props: amit a szülő komponens átad ennek a komponensnek
interface Props {
  film: Film;
}

export default function FilmKartya({ film }: Props) {
  return (
    <div className="film-kartya">
      <div className="mini" style={{ background: film.szin }}></div>
      <div>
        <h3>{film.cim}</h3>
        <p>{film.ev} • {film.mufaj}</p>
        <Csillagok />
      </div>
    </div>
  );
}
