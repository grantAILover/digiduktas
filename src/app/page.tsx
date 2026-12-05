import { createClient } from "@/lib/supabase/server";
import ProductCard, { type ProductCardData } from "@/components/ProductCard";
import BundleForm from "@/components/BundleForm";
import { LedgerHero } from "@/components/LedgerPreview";

// Pluginų sąrašas visada aktualus (įkėlus naują — matosi iškart)
export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("slug, title, price_cents, cover_image_url, created_at")
    .eq("status", "live")
    .order("created_at", { ascending: false });
  const plugins: ProductCardData[] = data ?? [];
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div>
      {/* Aprašymas: tekstas kairėje, plugino rezultatas dešinėje */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:text-[56px] lg:tracking-[-0.03em]">
              Sąskaitos ir paketas buhalterei — be rankų darbo
            </h1>
            <p className="mt-6 max-w-[36rem] text-lg leading-7 text-muted">
              DI pluginai smulkiam verslui. Buhalteris surenka sąskaitas iš Gmail, suveda jas į
              Excel ir prieš terminą paruošia dokumentus buhalterei. Įsidiekite patys arba
              užsisakykite su įdiegimu.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#pluginai"
                className="inline-flex h-12 items-center rounded-lg bg-brand px-5 text-sm font-medium text-on-brand transition-colors hover:bg-brand-dark"
              >
                Peržiūrėti pluginus
              </a>
              <a
                href="#komplektas"
                className="inline-flex h-12 items-center rounded-lg border border-line bg-surface px-5 text-sm font-medium transition-colors hover:border-ink/20"
              >
                Gauti pasiūlymą
              </a>
            </div>
            <p className="mt-4 text-xs text-muted">Reikalinga mokama Claude paskyra</p>
          </div>
          <LedgerHero />
        </div>
      </section>

      {/* Pluginai */}
      <section id="pluginai" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-medium tracking-tight">Pluginai</h2>
        {plugins.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-line bg-surface p-12 text-center">
            <p className="font-medium">Pirmieji pluginai netrukus</p>
            <p className="mt-1 text-sm text-muted">Jau ruošiame — užsukite po kelių dienų.</p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {plugins.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        )}
      </section>

      {/* Komplektas (3 lygis) */}
      <section id="komplektas" className="scroll-mt-16 border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-2xl font-medium tracking-tight">Reikia kelių pluginų kartu?</h2>
            <p className="mt-3 text-muted">
              Sujungsime kelis pluginus, kad jie dirbtų kartu, ir pritaikysime juos būtent jūsų
              darbui. Aprašykite, ką norite automatizuoti — atsiųsime pasiūlymą ir kainą.
            </p>
          </div>
          <BundleForm plugins={plugins.map((p) => p.title)} defaultEmail={user?.email ?? undefined} />
        </div>
      </section>
    </div>
  );
}
