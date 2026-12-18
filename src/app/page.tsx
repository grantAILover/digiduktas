import { createClient } from "@/lib/supabase/server";
import ProductCard, { type ProductCardData } from "@/components/ProductCard";
import BundleForm from "@/components/BundleForm";
import { LedgerHero } from "@/components/LedgerPreview";
import UgcVideos from "@/components/UgcVideos";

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
              Atiduokite rutiną DI — nuo sąskaitų iki reklamos
            </h1>
            <p className="mt-6 max-w-[36rem] text-lg leading-7 text-muted">
              DI pluginai smulkiam verslui ir UGC vaizdo įrašai Jūsų produktui. Buhalteris surenka
              sąskaitas iš Gmail ir paruošia paketą buhalterei, o reklamai sukuriame trumpus
              vertikalius vaizdo įrašus su Jūsų produktu.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#pluginai"
                className="inline-flex h-12 items-center rounded-lg bg-brand px-5 text-sm font-medium text-on-brand transition-colors hover:bg-brand-dark"
              >
                Peržiūrėti pluginus
              </a>
              <a
                href="#ugc"
                className="inline-flex h-12 items-center rounded-lg border border-line bg-surface px-5 text-sm font-medium transition-colors hover:border-ink/20"
              >
                UGC vaizdo įrašai
              </a>
            </div>
            <p className="mt-4 text-xs text-muted">Pluginams reikalinga mokama Claude paskyra</p>
          </div>
          <LedgerHero />
        </div>
      </section>

      {/* DI pluginai: pluginai kairėje, naujo plugino užklausa dešinėje */}
      <section id="pluginai" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-medium tracking-tight">DI pluginai</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          {plugins.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line bg-surface p-12 text-center lg:self-start">
              <p className="font-medium">Pirmieji pluginai netrukus</p>
              <p className="mt-1 text-sm text-muted">Jau ruošiame — užsukite po kelių dienų.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 lg:self-start">
              {plugins.map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
              <PluginCapabilities />
            </div>
          )}

          <div id="naujas-pluginas" className="scroll-mt-20">
            <h3 className="text-lg font-medium">Nerandate reikiamo plugino?</h3>
            <p className="mb-4 mt-2 text-sm text-muted">
              Aprašykite, kokį pasikartojantį darbą norite atiduoti DI — sukursime pluginą
              būtent jam ir atsiųsime pasiūlymą su kaina.
            </p>
            <BundleForm defaultEmail={user?.email ?? undefined} />
          </div>
        </div>
      </section>

      {/* UGC vaizdo įrašai: pavyzdžiai kairėje, užsakymas dešinėje */}
      <UgcVideos defaultEmail={user?.email ?? undefined} />
    </div>
  );
}

function PluginCapabilities() {
  return (
    <div className="col-span-2 rounded-xl border border-line bg-surface p-6">
      <h3 className="text-lg font-medium">Sukursime pluginą Jūsų darbui</h3>
      <p className="mt-2 text-sm text-muted">
        digiduktas kuria DI pluginus pagal poreikį. Beveik bet kokį pasikartojantį darbą
        kompiuteriu galima atiduoti DI: Jūs aprašote, kaip jį darote dabar, o mes sukuriame
        pluginą, kuris tai atlieka už Jus.
      </p>
      <a href="#naujas-pluginas" className="mt-4 inline-block text-sm font-medium text-brand hover:underline">
        Aprašykite savo darbą →
      </a>
    </div>
  );
}
