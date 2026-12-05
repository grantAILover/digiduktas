import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <h1 className="text-2xl font-medium tracking-tight">Puslapis nerastas</h1>
      <p className="mt-2 text-muted">
        Deja, tokio puslapio nėra arba jis buvo pašalintas.
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-on-brand transition-colors hover:bg-brand-dark"
        >
          Į pradžią
        </Link>
        <Link
          href="/#pluginai"
          className="rounded-lg border border-line px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-brand-soft"
        >
          Peržiūrėti pluginus
        </Link>
      </div>
    </div>
  );
}
