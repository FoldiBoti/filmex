import { useState } from "react";

// useState: a komponens "memóriája". Ha a state változik, a komponens újrarajzolódik.
export default function Csillagok() {
  const [ertek, setErtek] = useState(0); // 0 = még nincs értékelve

  return (
    <div className="csillag-input">
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          type="button"
          className={n <= ertek ? "be" : ""}
          onClick={() => setErtek(n)}
        >
          ★
        </button>
      ))}
    </div>
  );
}
