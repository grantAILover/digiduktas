"use client";

import { useActionState } from "react";
import { submitUgcRequest, type BundleFormState } from "@/app/bundle-actions";

const inputCls =
  "rounded-lg border border-line bg-canvas px-3 py-2 text-sm outline-none transition-colors focus:border-brand";

// UGC vaizdo įrašo užsakymas: produktas + (nebūtina) nuoroda į pavyzdinį video
export default function UgcForm({ defaultEmail }: { defaultEmail?: string }) {
  const [state, action, pending] = useActionState<BundleFormState, FormData>(submitUgcRequest, null);

  if (state?.ok) {
    return (
      <div className="rounded-xl border border-success/30 bg-success-soft p-5 text-sm text-success">
        Ačiū! Užsakymą gavome — atsakysime el. paštu artimiausiu metu.
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-3 rounded-xl border border-line bg-surface p-5 sm:grid-cols-2">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <label className="flex flex-col gap-1 text-sm font-medium">
        Vardas
        <input name="name" required maxLength={100} className={inputCls} />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium">
        El. paštas
        <input name="email" type="email" required defaultValue={defaultEmail} maxLength={200} className={inputCls} />
      </label>
      <label className="flex flex-col gap-1 text-sm font-medium sm:col-span-2">
        Telefonas (nebūtina)
        <input name="phone" type="tel" placeholder="+370 600 00000" className={inputCls} />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium sm:col-span-2">
        Koks produktas ir kokio vaizdo įrašo norite?
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={4}
          placeholder="Pvz. šaltos kavos puodelis su mūsų logotipu, jaunas veikėjas mieste, 2 vaizdo įrašai…"
          className={inputCls}
        />
      </label>

      <label className="flex flex-col gap-1 text-sm font-medium sm:col-span-2">
        Pavyzdinis vaizdo įrašas (nebūtina)
        <input
          name="reference_url"
          type="url"
          maxLength={500}
          placeholder="https://www.tiktok.com/… arba Google Drive nuoroda"
          className={inputCls}
        />
        <span className="text-xs font-normal text-muted">
          Nuoroda į vaizdo įrašą, kurio stiliaus norite. Produkto nuotraukas atsiųsite atsakydami į mūsų laišką.
        </span>
      </label>

      {state?.error && (
        <p className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger sm:col-span-2">{state.error}</p>
      )}

      <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted">
          Duomenis naudosime tik atsakyti į jūsų užsakymą. Sąlygos —{" "}
          <a href="/taisykles#ugc-salygos" className="text-brand hover:underline">
            taisyklių 8 skyrius
          </a>
          .
        </p>
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {pending ? "Siunčiama…" : "Užsakyti vaizdo įrašą"}
        </button>
      </div>
    </form>
  );
}
