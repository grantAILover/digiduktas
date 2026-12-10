import { OPERATOR } from "@/lib/legal";
import { LegalPage, Section, Bullets } from "@/components/legal";

export const metadata = {
  title: "Pirkimo ir naudojimosi taisyklės",
  description: "digiduktas DI pluginų ir UGC vaizdo įrašų pirkimo, diegimo ir naudojimosi sąlygos.",
};

const mail = (
  <a className="text-brand hover:underline" href={`mailto:${OPERATOR.email}`}>
    {OPERATOR.email}
  </a>
);

export default function TaisyklesPage() {
  return (
    <LegalPage
      title="Pirkimo ir naudojimosi taisyklės"
      intro={
        <>
          Šios taisyklės nustato {OPERATOR.brand} ({OPERATOR.site}) DI pluginų ir UGC vaizdo įrašų
          pirkimo, diegimo ir naudojimosi sąlygas. Pirkdami ar naudodamiesi svetaine, sutinkate su šiomis taisyklėmis.
        </>
      }
    >
      <Section n={1} title="Pardavėjas">
        <p>
          Pluginus ir UGC vaizdo įrašus kuria, parduoda ir diegimo paslaugas teikia {OPERATOR.legalName}, individualios
          veiklos pažyma Nr. {OPERATOR.activityNo} (toliau — Pardavėjas). Kontaktai: {mail}.
        </p>
      </Section>

      <Section n={2} title="Sąvokos">
        <Bullets
          items={[
            <><strong>Pluginas</strong> — Pardavėjo sukurtas skaitmeninis turinys (failai ir instrukcijos), papildantis Claude dirbtinio intelekto programą.</>,
            <><strong>Pirkėjas</strong> — asmuo, įsigyjantis pluginą ar paslaugą.</>,
            <><strong>„Pats įsidiegiu“</strong> — pluginas su diegimo instrukcija; įsidiegiate patys.</>,
            <><strong>„Su įdiegimu“</strong> — pluginas ir diegimo paslauga: Pardavėjas nuotoliniu būdu įdiegia ir pritaiko pluginą.</>,
            <><strong>Individualus pluginas</strong> — Pirkėjo užsakymu sukurtas ar pritaikytas pluginas pagal atskirą pasiūlymą.</>,
            <><strong>UGC vaizdo įrašas</strong> — Pirkėjo užsakymu su dirbtiniu intelektu sukurtas trumpas reklaminis vaizdo įrašas su Pirkėjo produktu.</>,
          ]}
        />
      </Section>

      <Section n={3} title="Būtinos sąlygos">
        <Bullets
          items={[
            <>Pluginui veikti reikalinga <strong>mokama Claude paskyra</strong> (Pro arba aukštesnė), kurią Pirkėjas įsigyja ir apmoka pats Anthropic svetainėje. Claude paskyra į plugino kainą neįeina.</>,
            "Konkretaus plugino reikalavimai (kompiuteris, programos ir pan.) nurodomi jo puslapyje. Prieš pirkdami įsitikinkite, kad juos atitinkate.",
            "Claude yra trečiosios šalies (Anthropic) paslauga. Pardavėjas neatsako už jos veikimą, pakeitimus, kainas ar sutrikimus.",
            "Pirkti gali ne jaunesni nei 18 metų asmenys.",
          ]}
        />
      </Section>

      <Section n={4} title="Kainos ir apmokėjimas">
        <Bullets
          items={[
            "Kainos nurodytos eurais ir yra galutinės.",
            "Apmokėjimus saugiai apdoroja Stripe. Pardavėjas mokėjimo kortelių duomenų negauna ir nesaugo.",
            "Apmokėjus Pirkėjas gauna patvirtinimą el. paštu.",
            "Individualaus plugino kaina nustatoma pasiūlyme; apmokama pagal Pardavėjo atsiųstą mokėjimo nuorodą ar sąskaitą.",
          ]}
        />
      </Section>

      <Section n={5} title="Pristatymas">
        <Bullets
          items={[
            <>Plugino failai ir diegimo instrukcija pateikiami <strong>iškart po apmokėjimo</strong> skiltyje „Mano pirkiniai“.</>,
            <>Pirkus „Su įdiegimu“, Pirkėjas „Mano pirkiniai“ skiltyje užpildo diegimo anketą. Pardavėjas susisiekia per {OPERATOR.installContactDays} darbo dienas ir suderina nuotolinio prisijungimo laiką.</>,
            "Diegimo metu Pirkėjas pats suteikia nuotolinę prieigą (pvz. per nuotolinės prieigos programą ar ekrano bendrinimą) ir pats įveda savo slaptažodžius. Pardavėjas slaptažodžių neprašo ir nesaugo.",
            "Diegimo paslauga laikoma suteikta, kai pluginas įdiegtas ir patikrinta, kad jis veikia Pirkėjo kompiuteryje.",
          ]}
        />
      </Section>

      <Section n={6} title="Atnaujinimai ir pagalba">
        <Bullets
          items={[
            "Visi plugino atnaujinimai Pirkėjui nemokami, kol pluginas palaikomas. Nauja versija pasiekiama „Mano pirkiniai“ skiltyje.",
            "Jei Pardavėjas nuspręstų pluginą nustoti palaikyti, apie tai praneš svetainėje; jau įsigyta versija lieka Pirkėjui.",
            <>Klausimus dėl diegimo ar veikimo siųskite {mail}.</>,
          ]}
        />
      </Section>

      <Section n={7} title="Licencija">
        <Bullets
          items={[
            "Pirkdami gaunate neišimtinę, neperleidžiamą teisę naudoti pluginą savo ir savo veiklos reikmėms.",
            "Pluginą galite keisti ir pritaikyti savo reikmėms.",
            "Draudžiama pluginą perparduoti, platinti, viešai skelbti ar perduoti kitiems asmenims.",
            "Autorių teisės į pluginus priklauso Pardavėjui.",
          ]}
        />
      </Section>

      <Section n={8} title="UGC vaizdo įrašai" id="ugc-salygos">
        <Bullets
          items={[
            <><strong>Užsakymas.</strong> Pirkėjas užpildo užsakymo formą svetainėje. Pardavėjas atsako el. paštu, ir kartu suderinama vaizdo įrašo idėja, veikėjai, scena ir terminas.</>,
            <><strong>Kaina ir apmokėjimas.</strong> Kaina nurodyta svetainėje (už vieną vaizdo įrašą). Suderinus užsakymą, Pardavėjas atsiunčia Stripe mokėjimo nuorodą; vaizdo įrašas pradedamas gaminti gavus apmokėjimą.</>,
            <><strong>Terminas.</strong> Pagaminimo terminas suderinamas individualiai pagal Pirkėjo poreikį ir patvirtinamas el. paštu.</>,
            <><strong>Pataisymai.</strong> Pataisymai nemokami, kol vaizdo įrašas atitinka suderintą idėją. Visiškai nauja idėja ar scenarijus laikomi nauju užsakymu.</>,
            <><strong>Pristatymas.</strong> Galutinis vaizdo įrašas (MP4, 9:16) atsiunčiamas el. paštu arba atsisiuntimo nuoroda.</>,
            <><strong>Teisės.</strong> Visiškai apmokėjus, turtinės teisės naudoti vaizdo įrašą bet kokiu tikslu (reklama, socialiniai tinklai, svetainė), be laiko ir teritorijos apribojimų, pereina Pirkėjui. Pardavėjas gali naudoti vaizdo įrašą kaip savo darbų pavyzdį, nebent Pirkėjas el. paštu paprašo to nedaryti.</>,
            <><strong>Pirkėjo medžiaga.</strong> Pirkėjas patvirtina, kad turi teisę naudoti pateiktus logotipus, produkto nuotraukas ir kitą medžiagą.</>,
            <><strong>Sukurta su DI.</strong> Veikėjai ir scenos sukuriami dirbtiniu intelektu — tai nėra realūs asmenys, o panašumas į realius asmenis atsitiktinis. Skelbdamas vaizdo įrašą, Pirkėjas pats pažymi, kad jis sukurtas su DI, kai to reikalauja teisės aktai ar platformos taisyklės, ir nepateikia DI veikėjo kaip tikro kliento atsiliepimo.</>,
            <><strong>Atsisakymo teisė.</strong> Vaizdo įrašas gaminamas pagal individualų Pirkėjo užsakymą. Apmokėdamas Pirkėjas sutinka, kad darbas būtų pradėtas iškart, ir supranta, kad visiškai pagaminus ir pristačius vaizdo įrašą atsisakymo teisės nebeturi. Jei Pirkėjas atsisako anksčiau, grąžinama suma, atėmus jau atlikto darbo dalį.</>,
            "Pardavėjas negarantuoja konkrečių reklamos rezultatų (peržiūrų, pardavimų ir pan.).",
          ]}
        />
      </Section>

      <Section n={9} title="Atsisakymas ir grąžinimai">
        <p>
          Pluginų atsisakymo teisė ir pinigų grąžinimas aprašyti{" "}
          <a className="text-brand hover:underline" href="/grazinimai">Grąžinimų tvarkoje</a>. UGC vaizdo
          įrašams taikomas 8 skyrius.
        </p>
      </Section>

      <Section n={10} title="Atsakomybė">
        <Bullets
          items={[
            <>Pluginai naudoja dirbtinį intelektą, todėl jų rezultatuose gali pasitaikyti klaidų. <strong>Pirkėjas pats patikrina rezultatus</strong> (pvz. suvestus duomenis, sumas, siunčiamus laiškus) prieš juos naudodamas.</>,
            "Pluginai nėra buhalterinė, mokesčių ar teisinė konsultacija ir nepakeičia specialisto.",
            "Pardavėjas neatsako už sprendimus, priimtus remiantis plugino rezultatais be patikrinimo, ir už netiesioginius nuostolius, kiek tai leidžia teisės aktai.",
            "Pardavėjo atsakomybė neviršija už konkretų pluginą ar paslaugą sumokėtos sumos.",
            "Šios nuostatos neriboja vartotojų teisių, kurias garantuoja imperatyvūs teisės aktai.",
          ]}
        />
      </Section>

      <Section n={11} title="Paskyra">
        <Bullets
          items={[
            "Registruodamiesi pateikite teisingus duomenis ir saugokite prisijungimo duomenis.",
            "Pardavėjas gali sustabdyti paskyrą, jei pažeidžiamos šios taisyklės (pvz. pluginas platinamas kitiems).",
          ]}
        />
      </Section>

      <Section n={12} title="Asmens duomenys">
        <p>
          Kaip tvarkome jūsų duomenis, aprašyta{" "}
          <a className="text-brand hover:underline" href="/privatumas">Privatumo politikoje</a>.
        </p>
      </Section>

      <Section n={13} title="Ginčai ir taikoma teisė">
        <p>
          Taikoma Lietuvos Respublikos teisė. Ginčus pirmiausia stengiamės išspręsti derybomis — rašykite{" "}
          {mail}. Vartotojas taip pat gali kreiptis į Valstybinę vartotojų teisių apsaugos tarnybą
          (vvtat.lt) arba į Lietuvos Respublikos teismus.
        </p>
      </Section>

      <Section n={14} title="Pakeitimai">
        <p>
          Pardavėjas gali keisti šias taisykles. Pirkimui taikoma pirkimo metu galiojusi versija.
          Aktuali versija visada skelbiama šiame puslapyje.
        </p>
      </Section>
    </LegalPage>
  );
}
