import { UGC_PRICE_EUR, UGC_VIDEOS } from "@/lib/ugc";
import UgcForm from "@/components/UgcForm";

// UGC vaizdo įrašų paslauga: antraštė viršuje, pavyzdžiai kairėje, kaina ir užsakymo forma dešinėje.
export default function UgcVideos({ defaultEmail }: { defaultEmail?: string }) {
  return (
    <section id="ugc" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-medium tracking-tight">UGC vaizdo įrašai Jūsų produktui</h2>
        <p className="mt-3 max-w-2xl text-muted">
          Trumpi vertikalūs vaizdo įrašai socialiniams tinklams ir reklamai: Jūsų produktas veikėjo
          rankose, natūrali aplinka, „telefonu filmuoto“ stiliaus kadras. Veikėjus ir sceną parenkame
          pagal Jūsų produktą ir auditoriją. Formatas 9:16 — tinka TikTok, Reels ir Shorts.
        </p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          {UGC_VIDEOS.length > 0 && (
            <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:self-start">
              {UGC_VIDEOS.map((v) => (
                <figure key={v.src} className="w-56 shrink-0 snap-start sm:w-auto">
                  <video
                    src={v.src}
                    poster={v.poster}
                    controls
                    playsInline
                    muted
                    loop
                    preload="metadata"
                    className="aspect-[9/16] w-full rounded-xl border border-line bg-black object-cover"
                  />
                  <figcaption className="mt-3 text-sm">
                    {v.caption}
                    <span className="mt-0.5 block text-xs text-muted">Pavyzdys · sukurta su DI</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          <div>
            <p className="mb-4">
              <span className="font-mono text-3xl tabular-nums">{UGC_PRICE_EUR} €</span>
              <span className="ml-2 text-sm text-muted">už vaizdo įrašą · veikėjai ir scenos sukurti su DI</span>
            </p>
            <UgcForm defaultEmail={defaultEmail} />
          </div>
        </div>
      </div>
    </section>
  );
}
