// ─────────────────────────────────────────────────────────────
// Pardavėjo (svetainės valdytojo) duomenys — vienoje vietoje.
// Šiuos duomenis naudoja visi 3 teisiniai dokumentai.
// ─────────────────────────────────────────────────────────────
export const OPERATOR = {
  // Prekės ženklas / svetainė
  brand: "digiduktas",
  site: "digiduktas.lt",

  // Individuali veikla:
  legalName: "Grantas Liaudanskas",
  activityNo: "1547835",

  // Kontaktai — laikinai asmeninis paštas (kol nesukurta info@digiduktas.lt dėžutė).
  email: "grantas626@gmail.com",

  // Per kiek darbo dienų susisiekiame po diegimo anketos
  installContactDays: 3,
} as const;

// Paskutinio atnaujinimo data (rodoma dokumentų viršuje).
export const LEGAL_UPDATED = "2026 m. lapkričio 9 d.";
