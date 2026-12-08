-- 011: UGC vaizdo įrašų užsakymai keliauja į tą pačią bundle_requests lentelę.
-- kind: 'pluginas' (naujo plugino užklausa) arba 'ugc' (vaizdo įrašo užsakymas).
-- reference_url: nuoroda į pavyzdinį vaizdo įrašą (nebūtina).
-- Paleisti Supabase → SQL Editor PRIEŠ deploy'ą.

alter table public.bundle_requests
  add column if not exists kind text not null default 'pluginas'
    check (kind in ('pluginas', 'ugc')),
  add column if not exists reference_url text;
