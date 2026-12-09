// UGC vaizdo įrašų paslauga pagrindiniame puslapyje. Be serverio importų — naudojama ir formoje.
// Pavyzdžius dėkite į /public/ugc/ ir įrašykite į masyvą.
//  src     — .mp4 adresas, pvz. /ugc/pavyzdys-1.mp4
//  poster  — (nebūtina) paveikslėlis, rodomas prieš paleidžiant
//  caption — trumpas užrašas po vaizdo įrašu

import { clean, parseContact, type Contact } from "@/lib/bundle";

export const UGC_PRICE_EUR = 50;

export type UgcVideo = {
  src: string;
  poster?: string;
  caption: string;
};

export const UGC_VIDEOS: UgcVideo[] = [
  { src: "/ugc/pavyzdys-1-v2.mp4", caption: "Produktas veikėjo rankose" },
];

export type UgcInput = Contact & {
  message: string;
  reference_url: string | null;
};

/** UGC užsakymo forma: kontaktai, produkto aprašymas ir (nebūtina) pavyzdinio video nuoroda. */
export function parseUgcForm(fd: FormData): { data?: UgcInput; error?: string; spam?: boolean } {
  const contact = parseContact(fd);
  if (!contact.data) return { error: contact.error, spam: contact.spam };

  const message = clean(fd.get("message"), 2000);
  if (!message || message.length < 10) {
    return { error: "Trumpai aprašykite produktą ir kokio vaizdo įrašo norite." };
  }

  const ref = clean(fd.get("reference_url"), 500);
  let reference_url: string | null = null;
  if (ref) {
    try {
      const u = new URL(ref);
      if (u.protocol !== "http:" && u.protocol !== "https:") throw new Error();
      reference_url = u.toString();
    } catch {
      return { error: "Pavyzdinio vaizdo įrašo nuoroda turi prasidėti https:// (galite palikti tuščią)." };
    }
  }

  return { data: { ...contact.data, message, reference_url } };
}
