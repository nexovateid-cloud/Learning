-- =====================================================================
-- Nexovate Transformation Hub — database schema (Supabase / PostgreSQL)
-- Jalankan sekali di Supabase → SQL Editor, lalu jalankan seed.sql.
-- Semua tabel memakai Row Level Security TANPA policy publik:
-- hanya Netlify Functions (service role / koneksi server) yang bisa
-- membaca & menulis. Data lead tidak pernah terbuka ke browser publik.
-- =====================================================================
-- gen_random_uuid() bawaan PostgreSQL 13+ (Supabase: PG15).

create table if not exists transformation_pillars (
  id            text primary key,                       -- innovation | human-capital | digital
  pillar_name   text not null unique,
  description   text,
  icon          text,
  accent_color  text
);

create table if not exists transformation_stages (
  id                         smallint primary key,
  stage_number               smallint not null unique check (stage_number between 1 and 6),
  stage_name                 text not null unique,
  description                text,
  organizational_challenges  text,
  objectives                 text,
  key_deliverables           text,
  expected_outcomes          text,
  success_indicators         text
);

create table if not exists products (
  id                       uuid primary key default gen_random_uuid(),
  product_code             text not null unique check (product_code ~ '^[A-Z]{2}-[0-9]{2,3}$'),
  program_name             text not null check (length(program_name) >= 3),
  slug                     text not null unique,
  pillar_id                text not null references transformation_pillars(id),
  description              text,
  business_pain_points     text,
  transformation_stage_id  smallint references transformation_stages(id),
  target_participants      text[] not null default '{}',
  program_level            text,
  learning_objectives      text,
  documented_method        text check (documented_method in ('Online','Offline','Online / Offline')),
  delivery_methods         text[] not null default '{Offline,Online}',
  duration_options         text check (duration_options in ('2 Hari Offline','3 Hari Online','2 Hari Offline / 3 Hari Online','TBC')),
  learning_approach        text[] not null default '{}',
  participant_outputs      text,
  organizational_outputs   text,
  expected_outcomes        text,
  success_indicators       jsonb not null default '{}'::jsonb,   -- {learning, application, impact}
  delivery_architecture    jsonb not null default '[]'::jsonb,   -- agenda per format
  tags                     jsonb not null default '{}'::jsonb,   -- {needs[], tgroups[], ind[]}
  related_codes            text[] not null default '{}',
  publication_status       text not null default 'draft' check (publication_status in ('draft','published','archived')),
  featured                 boolean not null default false,
  created_at               timestamptz not null default now(),
  updated_at               timestamptz not null default now()
);

create table if not exists learning_modules (
  id                  bigserial primary key,
  product_id          uuid not null references products(id) on delete cascade,
  module_number       smallint not null,
  module_title        text not null,
  module_description  text,
  unique (product_id, module_number)
);

create table if not exists learning_journeys (
  id                 bigserial primary key,
  product_id         uuid not null references products(id) on delete cascade,
  stage_order        smallint not null,
  stage_name         text not null,
  learning_objective text,
  key_activities     text,
  tools_frameworks   text,
  learning_method    text,
  deliverables       text,
  evaluation_method  text,
  optional_service   boolean not null default false,
  note               text,
  unique (product_id, stage_order)
);

create table if not exists program_bundles (
  id                       text primary key,
  bundle_name              text not null unique,
  kind                     text not null check (kind in ('innovation','human-capital','digital','cross')),
  description              text,
  target_needs             text,
  transformation_journey   text,
  estimated_duration       text,
  integrated_deliverables  text,
  expected_outcomes        text,
  publication_status       text not null default 'published' check (publication_status in ('draft','published','archived'))
);

create table if not exists bundle_products (
  bundle_id   text not null references program_bundles(id) on delete cascade,
  product_id  uuid not null references products(id) on delete cascade,
  sequence    smallint not null,
  optional    boolean not null default false,
  primary key (bundle_id, product_id)
);

create table if not exists relationship_officers (
  id               serial primary key,
  full_name        text not null unique,
  position         text,
  whatsapp_number  text,
  active_status    boolean not null default true
);

create table if not exists inquiries (
  id                         uuid primary key default gen_random_uuid(),
  inquiry_number             text not null unique check (inquiry_number ~ '^NXV-INQ-2027-[A-Z0-9]{6,12}$'),
  customer_name              text not null check (length(customer_name) between 2 and 120),
  company_name               text not null check (length(company_name) between 2 and 160),
  position                   text,
  email                      text,
  whatsapp                   text not null check (whatsapp ~ '^\+?[0-9]{9,16}$'),
  industry                   text,
  city                       text,
  participant_count          text,
  delivery_preference        text,
  preferred_date             text,
  training_location          text,
  target_level               text,
  organizational_challenges  text,
  expected_outcomes          text,
  additional_requirements    text,
  flags                      jsonb not null default '{}'::jsonb,
  relationship_officer_id    int references relationship_officers(id),
  consent_status             boolean not null check (consent_status),
  inquiry_status             text not null default 'New Inquiry' check (inquiry_status in
                              ('New Inquiry','Contacted','Needs Assessment','Proposal Preparation','Proposal Sent','Negotiation','Confirmed','Closed / Lost')),
  internal_note              text,
  fingerprint                text,
  ip_hash                    text,
  session_id                 text,
  created_at                 timestamptz not null default now(),
  updated_at                 timestamptz not null default now()
);
create index if not exists inquiries_created_idx on inquiries (created_at desc);
create index if not exists inquiries_fp_idx on inquiries (fingerprint, created_at);
create index if not exists inquiries_ip_idx on inquiries (ip_hash, created_at);

create table if not exists inquiry_items (
  id                       bigserial primary key,
  inquiry_id               uuid not null references inquiries(id) on delete cascade,
  product_id               uuid references products(id) on delete set null,
  product_code             text not null,
  program_name             text,
  delivery_method          text not null check (delivery_method in ('Offline','Online')),
  duration                 text,
  participant_count        text,
  preferred_date           text,
  training_location        text,
  additional_requirements  text,
  batch                    smallint not null default 1,
  bundle_name              text
);
create index if not exists inquiry_items_inq_idx on inquiry_items (inquiry_id);

create table if not exists analytics_events (
  id                    bigserial primary key,
  event_type            text not null check (event_type in ('view','save','compare','cart','finder','submit','wa')),
  product_id            uuid references products(id) on delete set null,
  product_code          text,          -- kode tunggal atau daftar kode (finder/submit)
  anonymous_session_id  text,          -- acak per tab, tanpa data kontak
  created_at            timestamptz not null default now()
);
create index if not exists analytics_created_idx on analytics_events (created_at desc);

create table if not exists app_settings (
  key    text primary key,
  value  jsonb not null
);

-- Admin = akun Supabase Auth yang emailnya terdaftar di sini.
create table if not exists admin_users (
  email       text primary key check (email = lower(email)),
  role        text not null default 'admin' check (role in ('admin','viewer')),
  created_at  timestamptz not null default now()
);

-- updated_at otomatis
create or replace function touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists products_touch on products;
create trigger products_touch before update on products for each row execute function touch_updated_at();
drop trigger if exists inquiries_touch on inquiries;
create trigger inquiries_touch before update on inquiries for each row execute function touch_updated_at();

-- Row Level Security: aktif di semua tabel, tanpa policy untuk anon/authenticated.
alter table transformation_pillars  enable row level security;
alter table transformation_stages   enable row level security;
alter table products                enable row level security;
alter table learning_modules        enable row level security;
alter table learning_journeys       enable row level security;
alter table program_bundles         enable row level security;
alter table bundle_products         enable row level security;
alter table relationship_officers   enable row level security;
alter table inquiries               enable row level security;
alter table inquiry_items           enable row level security;
alter table analytics_events        enable row level security;
alter table app_settings            enable row level security;
alter table admin_users             enable row level security;
