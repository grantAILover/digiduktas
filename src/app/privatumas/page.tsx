import { OPERATOR } from "@/lib/legal";
import { LegalPage, Section, Bullets } from "@/components/legal";

export const metadata = {
  title: "Privatumo politika",
  description: "Kaip digiduktas renka, naudoja ir saugo jūsų asmens duomenis.",
};

const mail = (
  <a className="text-brand hover:underline" href={`mailto:${OPERATOR.email}`}>
    {OPERATOR.email}
  </a>
);

export default function PrivatumasPage() {
  return (
    <LegalPage
      title="Privatumo politika"
      intro={
        <>
          Ši politika paaiškina, kaip {OPERATOR.brand} ({OPERATOR.site}) renka, naudoja ir saugo jūsų
          asmens duomenis. Duomenis tvarkome pagal Bendrąjį duomenų apsaugos reglamentą (BDAR) ir
          Lietuvos Respublikos teisės aktus.
        </>
      }
    >
      <Section n={1} title="Duomenų valdytojas">
        <Bullets
          items={[
            <>{OPERATOR.legalName}, individualios veiklos pažyma Nr. {OPERATOR.activityNo}</>,
            <>El. paštas: {mail}</>,
          ]}
        />
      </Section>

      <Section n={2} title="Kokius duomenis renkame">
        <Bullets
          items={[
            <><strong>Paskyra:</strong> el. paštas, vardas, profilio nuotrauka (jei įkelsite).</>,
            <><strong>Pirkimai:</strong> įsigyti pluginai, pasirinktas variantas, suma, data. Mokėjimo kortelės duomenis tvarko Stripe — mes jų negauname.</>,
            <><strong>Diegimo anketa</strong> (pirkus „Su įdiegimu“): telefonas, patogus laikas, kompiuterio tipas, naudojamos programos ir pastabos.</>,
            <><strong>Naujo plugino užklausa:</strong> vardas, el. paštas, telefonas (jei nurodysite) ir užklausos tekstas.</>,
            <><strong>UGC vaizdo įrašo užsakymas:</strong> vardas, el. paštas, telefonas (jei nurodysite), produkto aprašymas ir pavyzdinio vaizdo įrašo nuoroda (jei nurodysite).</>,
            <><strong>Atsiliepimai</strong>, kuriuos paliekate apie pluginus.</>,
            <><strong>Techniniai duomenys:</strong> IP adresas, naršyklės tipas, anoniminė lankomumo statistika.</>,
          ]}
        />
      </Section>

      <Section n={3} title="Duomenys diegimo metu">
        <Bullets
          items={[
            "Diegiant nuotoliniu būdu, jūsų leidimu matome jūsų ekraną. Jame gali matytis jūsų dokumentai, sąskaitos, banko išrašai ar el. laiškai.",
            "Šių duomenų nekopijuojame, nesaugome ir nenaudojame jokiu kitu tikslu — tik pluginui įdiegti ir patikrinti.",
            "Slaptažodžius įvedate patys; mes jų neprašome ir nesaugome.",
            "Prisijungimą galite bet kada nutraukti.",
          ]}
        />
      </Section>

      <Section n={4} title="Duomenys, kuriuos tvarko pluginas">
        <p>
          Pluginas veikia jūsų kompiuteryje ir jūsų Claude paskyroje. Duomenys, kuriuos juo apdorojate
          (pvz. sąskaitos ar banko išrašai), keliauja tarp jūsų kompiuterio ir jūsų pasirinkto paslaugų
          teikėjo (Anthropic) — <strong>mes jų negauname</strong>. Šiems duomenims taikoma Anthropic
          privatumo politika ir jūsų su juo sudaryta sutartis.
        </p>
      </Section>

      <Section n={5} title="Kokiu tikslu ir pagrindu tvarkome">
        <Bullets
          items={[
            <><strong>Sutarties vykdymas:</strong> paskyra, pirkimų vykdymas, failų pateikimas, diegimas, pagalba.</>,
            <><strong>Ikisutartiniai veiksmai:</strong> atsakymas į naujo plugino užklausą ir pasiūlymo parengimas.</>,
            <><strong>Teisinė prievolė:</strong> apskaitos ir mokesčių reikalavimai.</>,
            <><strong>Teisėtas interesas:</strong> svetainės saugumas, apsauga nuo šlamšto ir sukčiavimo.</>,
          ]}
        />
      </Section>

      <Section n={6} title="Paslaugų teikėjai">
        <p>Duomenis mūsų vardu ir tik reikalinga apimtimi tvarko:</p>
        <Bullets
          items={[
            <><strong>Stripe</strong> — mokėjimų apdorojimas.</>,
            <><strong>Supabase</strong> — duomenų bazė ir failų saugojimas.</>,
            <><strong>Vercel</strong> — svetainės talpinimas ir anoniminė lankomumo statistika.</>,
            <><strong>Resend</strong> — el. laiškų siuntimas.</>,
            <><strong>Nuotolinės prieigos programa</strong> (pvz. AnyDesk ar ekrano bendrinimo įrankis) — tik diegimo metu.</>,
          ]}
        />
        <p>
          Kai duomenys perduodami už ES/EEE ribų, taikomos tinkamos apsaugos priemonės (pvz. standartinės
          sutarčių sąlygos).
        </p>
      </Section>

      <Section n={7} title="Kiek laiko saugome">
        <Bullets
          items={[
            "Paskyros duomenis — kol turite paskyrą.",
            "Pirkimų duomenis — tiek, kiek reikalauja apskaitos teisės aktai.",
            "Diegimo anketą — kol suteikiama paslauga ir dar 2 metus galimiems klausimams ar pretenzijoms.",
            "Naujo plugino užklausą — 1 metus, jei sutartis nesudaroma.",
          ]}
        />
      </Section>

      <Section n={8} title="Jūsų teisės">
        <p>Turite teisę:</p>
        <Bullets
          items={[
            "susipažinti su savo duomenimis;",
            "reikalauti juos ištaisyti ar ištrinti;",
            "apriboti duomenų tvarkymą ar nesutikti su juo;",
            "gauti savo duomenis perkeliamu formatu.",
          ]}
        />
        <p>
          Rašykite {mail}. Taip pat galite pateikti skundą Valstybinei duomenų apsaugos inspekcijai
          (vdai.lrv.lt).
        </p>
      </Section>

      <Section n={9} title="Slapukai">
        <p>
          Naudojame tik slapukus, būtinus prisijungimui ir svetainės veikimui — jiems sutikimo nereikia.
          Reklaminių ir sekimo slapukų nenaudojame. Lankomumą skaičiuojame anonimiškai, be slapukų.
          Peržiūrint PDF, paskutinis puslapis įsimenamas jūsų naršyklėje, kad galėtumėte tęsti.
        </p>
      </Section>

      <Section n={10} title="Pakeitimai">
        <p>
          Šią politiką galime atnaujinti. Aktuali versija visada skelbiama šiame puslapyje.
        </p>
      </Section>
    </LegalPage>
  );
}
