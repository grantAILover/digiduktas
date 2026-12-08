"use server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { parseBundleForm } from "@/lib/bundle";
import { parseUgcForm } from "@/lib/ugc";
import { sendBundleRequestNotice } from "@/lib/email";

export type BundleFormState = { ok?: boolean; error?: string } | null;

/** Daugiausia tiek užklausų iš to paties el. pašto per valandą (apsauga nuo šlamšto). */
const MAX_PER_HOUR = 3;

const SEND_FAILED = "Nepavyko išsiųsti. Bandykite dar kartą arba parašykite mums el. paštu.";

/** Įrašo užklausą į bundle_requests (su šlamšto riba). Grąžina klaidos tekstą arba null. */
async function saveRequest(row: Record<string, unknown> & { email: string }): Promise<string | null> {
  const db = createAdminClient();

  const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count } = await db
    .from("bundle_requests")
    .select("id", { count: "exact", head: true })
    .eq("email", row.email)
    .gte("created_at", hourAgo);
  if ((count ?? 0) >= MAX_PER_HOUR) {
    return "Jūsų užklausą jau gavome — atsakysime artimiausiu metu.";
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { error } = await db.from("bundle_requests").insert({
    user_id: user?.id ?? null,
    ...row,
    created_at: new Date().toISOString(),
  });
  return error ? SEND_FAILED : null;
}

// Naujo plugino užklausa — vieša forma pagrindiniame puslapyje
export async function submitBundleRequest(
  _prev: BundleFormState,
  formData: FormData,
): Promise<BundleFormState> {
  // Pažymėti galima tik šiuo metu paskelbtus pluginus
  const { data: live } = await createAdminClient().from("products").select("title").eq("status", "live");
  const parsed = parseBundleForm(formData, (live ?? []).map((p) => p.title as string));
  if (parsed.spam) return { ok: true }; // botui atrodo, kad pavyko
  if (!parsed.data) return { error: parsed.error };
  const r = parsed.data;

  const err = await saveRequest({ ...r, kind: "pluginas" });
  if (err) return { error: err };

  await sendBundleRequestNotice({ ...r, kind: "pluginas" });
  return { ok: true };
}

// UGC vaizdo įrašo užsakymas — vieša forma pagrindiniame puslapyje
export async function submitUgcRequest(
  _prev: BundleFormState,
  formData: FormData,
): Promise<BundleFormState> {
  const parsed = parseUgcForm(formData);
  if (parsed.spam) return { ok: true };
  if (!parsed.data) return { error: parsed.error };
  const r = parsed.data;

  const err = await saveRequest({ ...r, plugins: [], kind: "ugc" });
  if (err) return { error: err };

  await sendBundleRequestNotice({ ...r, kind: "ugc" });
  return { ok: true };
}
