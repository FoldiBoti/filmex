// Egy film adatainak "alakja": a TypeScript ez alapján ellenőrzi a kódot
export interface Film {
  id: number;
  cim: string;
  ev: number;
  mufaj: string;
  szin: string; // a plakát helyett egy szín
}

// Az oldalak nevei: csak ezek az értékek engedettek
export type Oldal = "fooldal" | "kereses" | "profil";
