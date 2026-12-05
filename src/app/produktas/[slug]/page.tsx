import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProductCard, { eur, type ProductCardData } from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import { createAdminClient } from "@/lib/supabase/admin";
import { KIND_LABEL, isViewable, type FileKind } from "@/lib/files";
import ReviewForm from "./ReviewForm";
import BuyForm from "./BuyForm";

export const dynamic = "force-dynamic";

// Klaidos po nesėkmingo bandymo pirkti (?err=...). Serveris tikrina tą patį, ką ir forma.
const ERRORS: Record<string, string> = {
  tier: "Pasirinkite variantą.",
  claude: "Pažymėkite, kad turite mokamą Claude paskyrą — be jos pluginas neveiks.",
  consent: "Norėdami pirkti, pažymėkite sutikimą dėl skaitmeninio turinio.",
  service: "Pažymėkite sutikimą, kad diegimo paslauga būtų pradėta teikti iškart.",
  price: "Šio plugino šiuo metu nusipirkti negalima. Pabandykite vėliau.",
};

async function getProduct(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(
      "id, seller_id, title, description, price_cents, install_price_cents, requirements, demo_url, cover_image_url, preview_images, allow_download, status",
    )
    .eq("slug", slug)
    .maybeSingle();
  // RLS grąžina ne-'live' produktą tik savininkui/adminui, tad papildomo tikrinimo nereikia
  return data;
}

export async function generateMetadata({ params }: PageProps<"/produktas/[slug]">) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: "Pluginas nerastas" };
  return {
    title: p.title,
    description: p.description?.slice(0, 155) ?? undefined,
  };
}

export default async function ProduktasPage({
  params,
  searchParams,
}: PageProps<"/produktas/[slug]">) {
  const { slug } = await params;
  const sp = await searchParams;
  const p = await getProduct(slug);
  if (!p) notFound();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const isOwner = user?.id === p.seller_id;

  // Kiti pluginai
  const { data: moreRaw } = await supabase
    .from("products")
    .select("slug, title, price_cents, cover_image_url, created_at")
    .eq("status", "live")
    .neq("slug", slug)
    .order("created_at", { ascending: false })
    .limit(4);
  const more: ProductCardData[] = moreRaw ?? [];

  // Atsiliepimai
  const { data: reviewsRaw } = await supabase
    .from("reviews")
    .select("rating, comment, created_at, buyer_id, profiles:buyer_id(display_name)")
    .eq("product_id", p.id)
    .order("created_at", { ascending: false });
  const reviews = reviewsRaw ?? [];
  const reviewCount = reviews.length;
  const avg = reviewCount
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviewCount
    : 0;
  const hasReviewed = !!user && reviews.some((r) => r.buyer_id === user.id);

  let hasPurchased = false;
  if (user && !isOwner) {
    const { count } = await supabase
      .from("orders")
      .select("id", { count: "exact", head: true })
      .eq("buyer_id", user.id)
      .eq("product_id", p.id)
      .eq("status", "paid");
    hasPurchased = (count ?? 0) > 0;
  }
  const canReview = !!user && !isOwner && hasPurchased && !hasReviewed;

  // Failų tipai — pirkėjas turi žinoti PRIEŠ pirkdamas (tik tipai, keliai lieka serveryje)
  const { data: fileKindsRaw } = await createAdminClient()
    .from("product_files")
    .select("kind")
    .eq("product_id", p.id);
  const fileKinds = (fileKindsRaw ?? []).map((f) => f.kind as FileKind);
  const kindSummary = [...new Set(fileKinds.map((k) => KIND_LABEL[k]))].join(", ");
  const viewableInBrowser = fileKinds.some(isViewable);
  const stars = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link href="/#pluginai" className="text-sm text-muted hover:text-ink">
        ← Visi pluginai
      </Link>

      {sp?.pirkta === "1" && (
        <div className="mt-4 rounded-lg border border-success/30 bg-success-soft px-4 py-3 text-sm text-success">
          Ačiū! Apmokėjimas gautas. Pirkinį rasite skiltyje „Mano pirkiniai".
        </div>
      )}

      {p.status !== "live" && (
        <div className="mt-4 rounded-lg border border-brand/30 bg-brand-soft px-4 py-3 text-sm text-brand-dark">
          {p.status === "pending"
            ? "Šis pluginas nepaskelbtas — matomas tik jums."
            : p.status === "suspended"
              ? "Šis pluginas sustabdytas — matomas tik jums."
              : "Šis pluginas nepaskelbtas — matomas tik jums."}
        </div>
      )}

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {/* Galerija: viršelis + peržiūros nuotraukos */}
        <ProductGallery
          images={[
            p.cover_image_url,
            ...((Array.isArray(p.preview_images) ? p.preview_images : []) as string[]),
          ].filter(Boolean) as string[]}
          title={p.title}
        />

        {/* Info */}
        <div className="flex flex-col">
          <h1 className="text-[28px] font-medium leading-tight tracking-tight">{p.title}</h1>

          {reviewCount > 0 && (
            <p className="mt-1 text-sm text-brand">
              {stars(Math.round(avg))}{" "}
              <span className="text-muted">
                {avg.toFixed(1)} ({reviewCount})
              </span>
            </p>
          )}

          <p className="mt-6 font-mono text-[28px] font-medium tabular-nums">
            {p.install_price_cents !== null && <span className="font-sans text-base text-muted">nuo </span>}
            {eur(p.price_cents)}
          </p>

          {p.demo_url && (
            <a
              href={p.demo_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 w-fit rounded-lg border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-ink/20"
            >
              Žiūrėti demo ↗
            </a>
          )}

          {p.requirements && (
            <div className="mt-4 rounded-lg border border-line bg-surface px-4 py-3 text-sm">
              <p className="font-medium">Reikalavimai</p>
              <ul className="mt-1 list-disc pl-5 text-muted">
                {String(p.requirements)
                  .split("\n")
                  .map((l) => l.trim().replace(/^[-•*]\s*/, ""))
                  .filter(Boolean)
                  .map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
              </ul>
            </div>
          )}

          {typeof sp?.err === "string" && ERRORS[sp.err] && (
            <p className="mt-4 rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger">{ERRORS[sp.err]}</p>
          )}

          {isOwner ? (
            <p className="mt-4 rounded-lg border border-line bg-canvas px-4 py-3 text-sm text-muted">
              Tai jūsų pluginas.
            </p>
          ) : (
            <BuyForm
              productId={p.id}
              priceCents={p.price_cents}
              installPriceCents={p.install_price_cents}
            />
          )}
          <p className="mt-2 text-xs text-muted">
            Saugus apmokėjimas per Stripe. Po apmokėjimo failus ir diegimo instrukciją gausite iškart.
          </p>

          {fileKinds.length > 0 && (
            <ul className="mt-4 flex flex-col gap-1 rounded-lg border border-line bg-surface px-4 py-3 text-sm">
              <li>
                <span className="text-muted">Formatas:</span> {kindSummary}
                {fileKinds.length > 1 && ` (${fileKinds.length} failai)`}
              </li>
              {viewableInBrowser && (
                <li>
                  <span className="text-muted">Peržiūra naršyklėje:</span> taip
                </li>
              )}
              <li>
                <span className="text-muted">Atsisiuntimas:</span>{" "}
                {p.allow_download ? "taip" : "ne — tik peržiūra naršyklėje"}
              </li>
            </ul>
          )}

          {p.description && (
            <div className="mt-8 border-t border-line pt-6">
              <h2 className="text-sm font-medium">Aprašymas</h2>
              <p className="mt-2 whitespace-pre-line text-sm text-muted">
                {p.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Atsiliepimai */}
      <section className="mt-14 border-t border-line pt-8">
        <h2 className="text-lg font-medium tracking-tight">
          Atsiliepimai{" "}
          {reviewCount > 0 && <span className="text-muted">({reviewCount})</span>}
        </h2>

        {canReview && <ReviewForm productId={p.id} slug={slug} />}
        {user && !isOwner && !hasPurchased && (
          <p className="mt-3 text-sm text-muted">
            Atsiliepimą galėsite palikti nusipirkę šį produktą.
          </p>
        )}

        {reviewCount === 0 ? (
          <p className="mt-3 text-sm text-muted">Kol kas atsiliepimų nėra.</p>
        ) : (
          <div className="mt-6 flex flex-col gap-4">
            {reviews.map((r, i) => {
              const rn = Array.isArray(r.profiles) ? r.profiles[0] : r.profiles;
              return (
                <div key={i} className="rounded-xl border border-line bg-surface p-4">
                  <div className="flex items-center gap-2">
                    <span className="text-brand">{stars(r.rating)}</span>
                    <span className="text-sm font-medium">
                      {rn?.display_name ?? "Pirkėjas"}
                    </span>
                  </div>
                  {r.comment && (
                    <p className="mt-2 text-sm text-muted">{r.comment}</p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {more.length > 0 && (
        <section className="mt-14 border-t border-line pt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium tracking-tight">Kiti pluginai</h2>
            <Link href="/#pluginai" className="text-sm font-medium text-brand hover:text-brand-dark">
              Visi →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {more.map((m) => (
              <ProductCard key={m.slug} p={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
