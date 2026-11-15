import { OPERATOR } from "@/lib/legal";
import { LegalPage, Section, Bullets } from "@/components/legal";

export const metadata = {
  title: "Grąžinimų tvarka",
  description: "digiduktas DI pluginų ir diegimo paslaugos atsisakymo bei pinigų grąžinimo sąlygos.",
};

const mail = (
  <a className="text-brand hover:underline" href={`mailto:${OPERATOR.email}`}>
    {OPERATOR.email}
  </a>
);

export default function GrazinimaiPage() {
  return (
    <LegalPage
      title="Grąžinimų tvarka"
      intro={
        <>
          Ši tvarka paaiškina, kada galite atsisakyti pirkinio ir susigrąžinti pinigus už {OPERATOR.site}{" "}
          įsigytus pluginus ir diegimo paslaugą. Prašome perskaityti prieš pirkdami.
        </>
      }
    >
      <Section n={1} title="Pluginas (skaitmeninis turinys)">
        <p>
          Plugino failai pateikiami iškart po apmokėjimo. Pagal Lietuvos Respublikos civilinį kodeksą,{" "}
          <strong>
            14 dienų atsisakymo teisė netaikoma skaitmeniniam turiniui, kuris pradėtas teikti gavus
            išankstinį jūsų sutikimą ir patvirtinimą, kad taip prarandate atsisakymo teisę
          </strong>
          . Šį sutikimą patvirtinate prieš apmokėdami, pažymėdami atitinkamą laukelį.
        </p>
      </Section>

      <Section n={2} title="Diegimo paslauga („Su įdiegimu“)">
        <Bullets
          items={[
            "Paslaugai taikoma 14 dienų atsisakymo teisė nuo pirkimo dienos.",
            "Pirkdami patvirtinate, kad paslauga būtų pradėta teikti iškart. Visiškai suteikus paslaugą (pluginas įdiegtas ir veikia), atsisakymo teisė baigiasi.",
            <>Jei atsisakote, kol diegimas dar neatliktas, grąžiname <strong>diegimo dalį</strong> — skirtumą tarp „Su įdiegimu“ ir „Pats įsidiegiu“ kainų. Plugino failai jau būna pateikti, todėl jų kaina negrąžinama (žr. 1 punktą).</>,
            "Jei atsisakote, kai paslauga jau suteikta iš dalies, grąžiname neatliktos dalies kainą.",
          ]}
        />
      </Section>

      <Section n={3} title="Jei pluginas neveikia">
        <p>
          Jei pluginas neveikia taip, kaip aprašyta, nors atitinkate jo puslapyje nurodytus reikalavimus:
        </p>
        <Bullets
          items={[
            "pirmiausia padėsime — pataisysime pluginą arba padėsime jį paleisti (gali prireikti ekrano nuotraukų ar trumpo nuotolinio prisijungimo);",
            "jei problemos nepavyksta išspręsti per protingą laiką, grąžinsime pinigus.",
          ]}
        />
      </Section>

      <Section n={4} title="Kada pinigų negrąžiname">
        <Bullets
          items={[
            "pluginas veikia, kaip aprašyta, bet persigalvojote ar jis jums nebereikalingas;",
            "neturite mokamos Claude paskyros ar neatitinkate kitų nurodytų reikalavimų;",
            "problema kyla dėl Claude (Anthropic) paslaugos sutrikimų ar pakeitimų, kurių Pardavėjas negali pataisyti;",
            "pluginas buvo pakeistas ar naudojamas ne pagal instrukciją.",
          ]}
        />
      </Section>

      <Section n={5} title="Kaip kreiptis">
        <p>
          Rašykite {mail} — nurodykite pirkimo datą, pluginą ir problemą (pageidautina su ekrano nuotrauka).
          Atsakome per 3 darbo dienas.
        </p>
      </Section>

      <Section n={6} title="Pinigų grąžinimas">
        <p>
          Pinigai grąžinami tuo pačiu mokėjimo būdu per Stripe, ne vėliau kaip per 14 dienų nuo sprendimo.
          Grąžinus visą sumą, prieiga prie plugino „Mano pirkiniai“ skiltyje panaikinama.
        </p>
      </Section>
    </LegalPage>
  );
}
