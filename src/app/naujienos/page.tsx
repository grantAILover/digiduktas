import Link from "next/link";

export const metadata = {
  title: "Naujienos",
  description:
    "digiduktas kuriamas viešai. Čia matote, kas jau veikia, kas kuriama dabar ir kas planuojama.",
};

type Status = "done" | "wip" | "planned";

type Entry = {
  // "done" — su data (kada pridėta). "wip"/"planned" — data nebūtina.
  date?: string;
  title: string;
  desc: string;
  status: Status;
};

// ─────────────────────────────────────────────────────────────
// Naują įrašą tiesiog įdėkite į šį masyvą. Naujausi — viršuje.
// status: "done" (veikia) | "wip" (kuriama) | "planned" (planuojama)
// ─────────────────────────────────────────────────────────────
const entries: Entry[] = [
  {
    status: "done",
    date: "2026-11-09",
    title: "Diegimo anketa ir komplekto užklausos",
    desc: "Pirkus „Su įdiegimu“, „Mano pirkiniai“ skiltyje užpildote trumpą anketą — susisiekiame ir suderiname laiką. Reikia kelių pluginų kartu? Pagrindiniame puslapyje aprašykite, ką norite automatizuoti, ir gausite pasiūlymą. Prie pluginų — reikalavimai, demo ir diegimo instrukcija pirkėjams.",
  },
  {
    status: "done",
    date: "2026-11-04",
    title: "digiduktas tampa DI pluginų parduotuve",
    desc: "Vietoj turgaus — mūsų pačių kuriami DI pluginai, kurie atlieka rankų darbą už jus. Kiekvieną pluginą galite įsidiegti patys arba užsisakyti su įdiegimu ir pritaikymu. Atnaujintos taisyklės, privatumo politika ir grąžinimų tvarka.",
  },
  {
    status: "done",
    date: "2026-09-30",
    title: "Patikimesni pirkimai",
    desc: "Pirkinys pasiekia jus net jei mokėjimo patvirtinimas vėluoja, o grąžinus pinigus užsakymas sutvarkomas automatiškai. Prieš apmokėdami aiškiai matote, kad skaitmeniniam turiniui 14 dienų atsisakymo teisė netaikoma.",
  },
  {
    status: "done",
    date: "2026-09-30",
    title: "Minimali produkto kaina — 3 €",
    desc: "Kad kiekvienas pardavimas padengtų mokėjimo mokesčius ir turgus išliktų tvarus ilgam.",
  },
  {
    status: "done",
    date: "2026-09-28",
    title: "Peržiūra naršyklėje",
    desc: "Nupirktus PDF galima skaityti, o garso ir vaizdo įrašus klausyti ar žiūrėti tiesiai naršyklėje. Pardavėjas pats pasirenka, ar leisti failą atsisiųsti.",
  },
  {
    status: "done",
    date: "2026-09-28",
    title: "Audio knygos ir keli failai viename produkte",
    desc: "Produkte gali būti keli failai, pvz. audio knygos skyriai jūsų nustatyta tvarka. Klausymas tęsiamas nuo tos vietos, kur baigėte.",
  },
  {
    status: "done",
    date: "2026-09-22",
    title: "Realūs mokėjimai",
    desc: "Mokėjimai veikia tikrais pinigais — galima pirkti ir parduoti.",
  },
  {
    status: "done",
    date: "2026-09-17",
    title: "Produkto nuotraukų galerija",
    desc: "Viršelis ir iki 7 peržiūros nuotraukų — pirkėjas mato, ką gaus, dar prieš pirkdamas.",
  },
  {
    status: "done",
    date: "2026-09-17",
    title: "Kūrėjo pardavimų statistika",
    desc: "Pardavėjai mato uždarbį, pardavimų skaičių, mėnesių grafiką ir pardavimus pagal produktą.",
  },
  {
    status: "done",
    date: "2026-09-16",
    title: "Teisiniai dokumentai",
    desc: "Privatumo politika, naudojimosi taisyklės ir grąžinimų tvarka.",
  },
  {
    status: "done",
    date: "2026-09-16",
    title: "Naujienų puslapis",
    desc: "Šis puslapis — skaidriai rodome, kas jau veikia, kas kuriama ir kas planuojama.",
  },
  {
    status: "done",
    date: "2026-09-14",
    title: "Pirkėjo patvirtinimo laiškai",
    desc: "Po apmokėjimo pirkėjas gauna el. laišką su pirkiniu ir atsisiuntimo nuoroda.",
  },
  {
    status: "done",
    date: "2026-09-12",
    title: "Produktų redagavimas ir šalinimas",
    desc: "Pardavėjai gali koreguoti kainą, aprašymą, failą arba pašalinti produktą.",
  },
  {
    status: "done",
    date: "2026-09-10",
    title: "Įvertinimai ir pranešimai",
    desc: "Pirkėjai palieka atsiliepimus žvaigždutėmis. Netinkamą turinį galima pranešti.",
  },
  {
    status: "done",
    date: "2026-09-08",
    title: "Administravimo skydelis",
    desc: "Pardavėjų paraiškų tvirtinimas, „Verified“ ženklas, produktų ir pranešimų valdymas.",
  },
  {
    status: "done",
    date: "2026-09-05",
    title: "Apmokėjimai ir komisijos",
    desc: "Saugus apmokėjimas per Stripe. Pinigai keliauja tiesiai pardavėjui, atskaičius mažą komisiją.",
  },
  {
    status: "done",
    date: "2026-09-03",
    title: "Produktų puslapiai ir atsisiuntimas",
    desc: "Produkto puslapis su aprašymu, pirkimu ir akimirksniniu failo atsisiuntimu po apmokėjimo.",
  },
  {
    status: "done",
    date: "2026-08-30",
    title: "Pardavėjų srautas",
    desc: "Paraiška tapti pardavėju, tapatybės ir išmokų prijungimas, produktų įkėlimas su moderacija.",
  },
  {
    status: "done",
    date: "2026-08-25",
    title: "Pradinis puslapis ir SEO",
    desc: "Landing puslapis, registracija į laukiančiųjų sąrašą ir matomumas paieškos sistemose.",
  },
];

const planned: Entry[] = [
  {
    status: "planned",
    title: "Daugiau pluginų",
    desc: "Nauji pluginai kitiems pasikartojantiems darbams — pagal tai, ko labiausiai prašote.",
  },
  {
    status: "planned",
    title: "Pranešimai apie naujas versijas",
    desc: "El. laiškas, kai jūsų įsigytas pluginas atnaujinamas.",
  },
];

const statusMeta: Record<Status, { label: string; dot: string; chip: string }> = {
  done: {
    label: "Veikia",
    dot: "bg-success",
    chip: "bg-success-soft text-success",
  },
  wip: {
    label: "Kuriama",
    dot: "bg-brand",
    chip: "bg-brand-soft text-brand-dark",
  },
  planned: {
    label: "Planuojama",
    dot: "bg-line",
    chip: "bg-line text-muted",
  },
};

function formatDate(iso?: string) {
  if (!iso) return null;
  const months = [
    "sausio", "vasario", "kovo", "balandžio", "gegužės", "birželio",
    "liepos", "rugpjūčio", "rugsėjo", "spalio", "lapkričio", "gruodžio",
  ];
  const d = new Date(iso);
  return `${d.getFullYear()} m. ${months[d.getMonth()]} ${d.getDate()} d.`;
}

function TimelineItem({ e, last }: { e: Entry; last: boolean }) {
  const m = statusMeta[e.status];
  return (
    <li className="relative flex gap-4 pb-8">
      {/* Linija */}
      {!last && (
        <span className="absolute left-[7px] top-4 h-full w-px bg-line" aria-hidden />
      )}
      {/* Taškas */}
      <span className={`relative z-10 mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full ring-4 ring-canvas ${m.dot}`} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-semibold text-ink">{e.title}</h3>
          <span className={`rounded-md px-2 py-0.5 text-xs font-medium ${m.chip}`}>
            {m.label}
          </span>
        </div>
        {e.date && (
          <p className="mt-0.5 text-xs text-muted">{formatDate(e.date)}</p>
        )}
        <p className="mt-1 text-sm text-muted">{e.desc}</p>
      </div>
    </li>
  );
}

export default function NaujienosPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand-dark">
        Kuriama viešai
      </span>
      <h1 className="mt-4 text-3xl font-medium tracking-tight">Naujienos</h1>
      <p className="mt-3 text-muted">
        digiduktas kuriamas atvirai. Čia skaidriai matote, kas jau veikia, kas
        kuriama šiuo metu ir kas planuojama toliau.
      </p>

      {/* Timeline */}
      <ol className="mt-10">
        {entries.map((e, i) => (
          <TimelineItem key={i} e={e} last={i === entries.length - 1} />
        ))}
      </ol>

      {/* Planuojama */}
      <section className="mt-6 rounded-2xl border border-line bg-surface p-6">
        <h2 className="text-lg font-semibold">Planuojama toliau</h2>
        <ul className="mt-4 flex flex-col gap-4">
          {planned.map((e, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full bg-line ring-4 ring-surface" />
              <div>
                <h3 className="font-medium text-ink">{e.title}</h3>
                <p className="mt-0.5 text-sm text-muted">{e.desc}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-muted">
          Turite pasiūlymą, kokį darbą automatizuoti? Parašykite — kuriame pagal
          jūsų poreikius.
        </p>
      </section>

      <div className="mt-12 text-center">
        <Link
          href="/#pluginai"
          className="inline-block rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-dark"
        >
          Peržiūrėti pluginus
        </Link>
      </div>
    </div>
  );
}
