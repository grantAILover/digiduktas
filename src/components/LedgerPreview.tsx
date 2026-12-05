// Kode nupieštas plugino rezultatas: sąskaitos lapelis → eilutė Excel registre.
// Pavyzdiniai, bet tikroviški duomenys (sumos sueina). Naudojama hero dalyje ir
// kaip viršelis, kai pluginas neturi savo nuotraukos.

const ROWS = [
  { date: "11-03", supplier: "Telia Lietuva", no: "TEL-884213", sum: "24,19" },
  { date: "11-07", supplier: "Ignitis", no: "IG-0457", sum: "61,40" },
  { date: "11-12", supplier: "Rimi Lietuva", no: "RL-553901", sum: "38,72" },
  { date: "11-18", supplier: "Bitė Lietuva", no: "BT-1102398", sum: "19,99" },
  { date: "11-24", supplier: "UAB Biuro prekės", no: "BP-00731", sum: "245,00", fresh: true },
];
const TOTAL = "389,30";

/** Ženklas: varinis taškas + „Suvesta" — tik prie ką tik įrašytos eilutės. */
function Entered() {
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-brand-dark">
      <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
      Suvesta
    </span>
  );
}

function Register({ rows }: { rows: typeof ROWS }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="truncate font-mono text-xs text-muted">Registras_UAB_Pavyzdys.xlsx</span>
        <span className="shrink-0 pl-3 text-xs text-muted">Lapkritis 2026</span>
      </div>
      <table className="w-full text-left text-sm tabular-nums">
        <thead className="text-xs text-muted">
          <tr className="border-b border-line">
            <th className="px-4 py-2 font-normal">Data</th>
            <th className="px-4 py-2 font-normal">Tiekėjas</th>
            <th className="hidden px-4 py-2 font-normal sm:table-cell">Nr.</th>
            <th className="px-4 py-2 text-right font-normal">Suma su PVM</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.no} className={`border-b border-line last:border-0 ${r.fresh ? "bg-canvas" : ""}`}>
              <td className="px-4 py-2.5 font-mono text-xs text-muted">{r.date}</td>
              <td className="px-4 py-2.5">
                <span className="block truncate">{r.supplier}</span>
                {r.fresh && <Entered />}
              </td>
              <td className="hidden px-4 py-2.5 font-mono text-xs text-muted sm:table-cell">{r.no}</td>
              <td className="px-4 py-2.5 text-right font-mono">{r.sum} €</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between border-t border-line px-4 py-3 text-sm">
        <span className="text-muted">Iš viso</span>
        <span className="font-mono font-medium tabular-nums">{TOTAL} €</span>
      </div>
    </div>
  );
}

/** Popierinis sąskaitos lapelis — vienintelis „daiktas" su savo medžiaga ir šešėliu. */
function InvoiceSlip() {
  return (
    <div className="w-64 -rotate-3 rounded-md bg-[#f2efe9] p-4 text-[#1f1b16] shadow-[0_12px_32px_rgba(0,0,0,0.45)]">
      <p className="text-xs text-[#5e554a]">PVM sąskaita faktūra</p>
      <p className="mt-1 text-sm font-medium">UAB Biuro prekės</p>
      <p className="font-mono text-[11px] text-[#7b7266]">BP Nr. 00731</p>
      <p className="font-mono text-[11px] text-[#7b7266]">2026-11-24</p>
      <div className="mt-3 space-y-1 border-t border-[#1f1b16]/10 pt-2 font-mono text-[11px] tabular-nums">
        <div className="flex justify-between">
          <span>Popierius A4, 10 pak.</span>
          <span>202,48</span>
        </div>
        <div className="flex justify-between text-[#7b7266]">
          <span>PVM 21 %</span>
          <span>42,52</span>
        </div>
        <div className="flex justify-between border-t border-[#1f1b16]/10 pt-1 text-xs font-medium">
          <span>Iš viso</span>
          <span>245,00 €</span>
        </div>
      </div>
    </div>
  );
}

/** Hero: lapelis guli ant registro kampo — sąskaita ką tik tapo eilute. */
export function LedgerHero() {
  return (
    <div className="relative sm:pt-36">
      <div className="absolute -left-4 top-0 z-10 hidden sm:block">
        <InvoiceSlip />
      </div>
      <div className="sm:ml-16">
        <Register rows={ROWS} />
      </div>
    </div>
  );
}

/** Didelis viršelis be nuotraukos (plugino puslapis): pilnas registras. */
export function LedgerPanel() {
  return (
    <div className="flex h-full flex-col justify-center bg-canvas p-4 sm:p-6">
      <Register rows={ROWS} />
    </div>
  );
}

/** Viršelis be nuotraukos: kompaktiškas registras (telpa ir siauroje kortelėje). */
export function LedgerCover() {
  const rows = ROWS.slice(-3);
  return (
    <div className="flex h-full flex-col justify-center bg-canvas p-3 sm:p-4">
      <div className="overflow-hidden rounded-xl border border-line bg-surface text-xs tabular-nums">
        <div className="truncate border-b border-line px-3 py-2 font-mono text-[11px] text-muted">Registras.xlsx</div>
        {rows.map((r) => (
          <div
            key={r.no}
            className={`flex items-center justify-between gap-2 border-b border-line px-3 py-2 last:border-0 ${r.fresh ? "bg-canvas" : ""}`}
          >
            <span className="flex min-w-0 items-center gap-1.5">
              {r.fresh && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />}
              <span className="truncate">{r.supplier}</span>
            </span>
            <span className="shrink-0 whitespace-nowrap font-mono">{r.sum} €</span>
          </div>
        ))}
      </div>
    </div>
  );
}
