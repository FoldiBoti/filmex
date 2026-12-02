import type { Film } from "./types";

// Egyelőre beégetett adatok (később ide jön a TMDB / a backend)
export const FILMEK: Film[] = [
  { id: 1, cim: "Éjféli Expressz", ev: 2023, mufaj: "Thriller", szin: "#5b6b8c" },
  { id: 2, cim: "Csillagpor", ev: 2022, mufaj: "Sci-fi", szin: "#6a5b8c" },
  { id: 3, cim: "A nagy családi rakás", ev: 2021, mufaj: "Vígjáték", szin: "#8c7a5b" },
  { id: 4, cim: "Hallgatás", ev: 2020, mufaj: "Dráma", szin: "#5b8c7a" },
  { id: 5, cim: "Vörös Autópálya", ev: 2024, mufaj: "Akció", szin: "#8c5b5b" },
  { id: 6, cim: "Pici Felhő", ev: 2022, mufaj: "Animáció", szin: "#5b8cac" }
];
