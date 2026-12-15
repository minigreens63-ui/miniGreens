-- Permanent product codes for retail listing: internal SKU + GS1 GTIN-13 (barcode).
-- SKU: 'MG-TB-0001' style, generated on insert from a sequence, never changed or reused.
-- GTIN: generated from the GS1 India company prefix stored in code_settings. It stays NULL until the
-- prefix is set; then run `select public.assign_missing_gtins();` to number every product without one.
-- Both columns are immutable once set (hidden products keep their rows, so codes are never reused).

alter table public.products add column if not exists sku text;
alter table public.products add column if not exists gtin text;

create sequence if not exists public.products_sku_seq;

-- Single-row settings: GS1 company prefix (7-10 digits) and the next item reference to hand out.
create table if not exists public.code_settings (
  id int primary key default 1 check (id = 1),
  gtin_prefix text check (gtin_prefix is null or gtin_prefix ~ '^[0-9]{7,10}$'),
  next_item_ref int not null default 1
);
insert into public.code_settings (id) values (1) on conflict (id) do nothing;
alter table public.code_settings enable row level security;  -- no policies: only security-definer functions touch it

-- GS1 mod-10 check digit for the first 12 digits of a GTIN-13.
create or replace function public.gtin13_check_digit(first12 text) returns int
language plpgsql immutable as $$
declare total int := 0; i int;
begin
  for i in 1..12 loop
    total := total + substr(first12, i, 1)::int * case when i % 2 = 1 then 1 else 3 end;
  end loop;
  return (10 - total % 10) % 10;
end $$;

create or replace function public.is_valid_gtin13(code text) returns boolean
language sql immutable as $$
  select code ~ '^[0-9]{13}$' and public.gtin13_check_digit(left(code, 12)) = right(code, 1)::int
$$;

-- Next free GTIN under our prefix, or NULL while no prefix has been configured.
create or replace function public.next_gtin() returns text
language plpgsql security definer set search_path = public as $$
declare pfx text; ref int; ref_len int; body text;
begin
  select gtin_prefix, next_item_ref into pfx, ref from public.code_settings where id = 1 for update;
  if pfx is null then return null; end if;
  ref_len := 12 - length(pfx);
  if ref >= power(10, ref_len) then
    raise exception 'GS1 item references exhausted for prefix %', pfx;
  end if;
  body := pfx || lpad(ref::text, ref_len, '0');
  update public.code_settings set next_item_ref = ref + 1 where id = 1;
  return body || public.gtin13_check_digit(body)::text;
end $$;

-- Backfill SKUs: the 35 live blends in PDF order (1-35), then every other product by created_at.
select setval('public.products_sku_seq', 1, false);
update public.products p set sku = 'MG-TB-' || lpad(v.n::text, 4, '0')
from (values
    (1,'immunity-shield'),
    (2,'herbal-defence'),
    (3,'daily-immunity-glow'),
    (4,'green-vitality'),
    (5,'natures-wellness'),
    (6,'green-defence-plus'),
    (7,'throat-comfort'),
    (8,'herbal-breath'),
    (9,'fresh-throat'),
    (10,'seasonal-comfort'),
    (11,'winter-wellness'),
    (12,'stress-less'),
    (13,'mindful-moments'),
    (14,'calm-fresh'),
    (15,'peaceful-pause'),
    (16,'evening-harmony'),
    (17,'daily-green-nutrition'),
    (18,'green-energy'),
    (19,'everyday-greens'),
    (20,'super-green-fusion'),
    (21,'green-balance'),
    (22,'techies-favourite'),
    (23,'senior-wellness'),
    (24,'travel-buddy'),
    (25,'womens-wellness'),
    (26,'after-meal-refresh'),
    (27,'morning-awakening'),
    (28,'active-lifestyle'),
    (29,'digestive-freshness'),
    (30,'family-green-care'),
    (31,'workout-refresh'),
    (32,'active-green'),
    (33,'pre-workout-freshness'),
    (34,'post-workout-green-reset'),
    (35,'daily-fitness-balance')
) as v(n, slug)
where p.slug = v.slug and p.sku is null;
select setval('public.products_sku_seq', 35, true);

update public.products p set sku = 'MG-TB-' || lpad(nextval('public.products_sku_seq')::text, 4, '0')
from (select id from public.products where sku is null order by created_at, id) o
where p.id = o.id;

alter table public.products alter column sku set not null;
create unique index if not exists products_sku_key on public.products (sku);
create unique index if not exists products_gtin_key on public.products (gtin) where gtin is not null;
alter table public.products add constraint products_gtin_valid check (gtin is null or public.is_valid_gtin13(gtin));

-- Assign codes on insert when the caller did not supply one.
create or replace function public.products_assign_codes() returns trigger
language plpgsql as $$
begin
  if new.sku is null then
    new.sku := 'MG-TB-' || lpad(nextval('public.products_sku_seq')::text, 4, '0');
  end if;
  if new.gtin is null then
    new.gtin := public.next_gtin();
  end if;
  return new;
end $$;
drop trigger if exists products_assign_codes on public.products;
create trigger products_assign_codes before insert on public.products
for each row execute function public.products_assign_codes();

-- Codes are permanent: once set they cannot be changed or cleared.
create or replace function public.products_lock_codes() returns trigger
language plpgsql as $$
begin
  if old.sku is not null and new.sku is distinct from old.sku then
    raise exception 'sku is permanent and cannot be changed';
  end if;
  if old.gtin is not null and new.gtin is distinct from old.gtin then
    raise exception 'gtin is permanent and cannot be changed';
  end if;
  return new;
end $$;
drop trigger if exists products_lock_codes on public.products;
create trigger products_lock_codes before update on public.products
for each row execute function public.products_lock_codes();

-- Run once after the GS1 prefix is saved in code_settings: gives every product without a GTIN its code,
-- live blends first (SKU order). Safe to re-run.
create or replace function public.assign_missing_gtins() returns int
language plpgsql security definer set search_path = public as $$
declare r record; n int := 0; g text;
begin
  for r in select id from public.products where gtin is null order by sku loop
    g := public.next_gtin();
    exit when g is null;
    update public.products set gtin = g where id = r.id;
    n := n + 1;
  end loop;
  return n;
end $$;
revoke all on function public.next_gtin() from public, anon, authenticated;
revoke all on function public.assign_missing_gtins() from public, anon, authenticated;
