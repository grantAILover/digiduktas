import Link from "next/link";
import { LedgerCover } from "./LedgerPreview";

export function eur(cents: number) {
  return (cents / 100).toFixed(2).replace(".", ",") + " €";
}

// Monochrominė „paveiksliuko" ikona, kai produktas neturi viršelio
export function CoverPlaceholder() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8 text-brand/40"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="m21 15-5-5L5 21" />
    </svg>
  );
}

export type ProductCardData = {
  slug: string;
  title: string;
  price_cents: number;
  cover_image_url: string | null;
  created_at?: string | null;
};

function isNew(created_at?: string | null) {
  if (!created_at) return false;
  return Date.now() - new Date(created_at).getTime() < 7 * 24 * 60 * 60 * 1000;
}

export default function ProductCard({ p }: { p: ProductCardData }) {
  return (
    <Link
      href={`/produktas/${p.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-ink/20"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line">
        {isNew(p.created_at) && (
          <span className="absolute left-3 top-3 z-10 rounded-md border border-line bg-surface px-2 py-0.5 text-xs text-muted">
            Naujas
          </span>
        )}
        {p.cover_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.cover_image_url} alt={p.title} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <LedgerCover />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-sm font-medium">{p.title}</h3>
        <p className="mt-auto pt-3 font-mono text-sm tabular-nums">{eur(p.price_cents)}</p>
      </div>
    </Link>
  );
}
