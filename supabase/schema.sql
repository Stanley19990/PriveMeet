create extension if not exists "pgcrypto";

create type public.membership_type as enum ('free', 'premium', 'vip', 'concierge');
create type public.verification_level as enum ('none', 'photo', 'identity', 'professional', 'elite');
create type public.payment_status as enum ('pending', 'paid', 'failed', 'refunded');
create type public.application_status as enum ('pending', 'approved', 'rejected', 'waitlisted', 'checked_in');
create type public.gift_order_status as enum ('draft', 'pending_acceptance', 'accepted', 'paid', 'fulfilled', 'rejected', 'refunded');
create type public.call_status as enum ('requested', 'accepted', 'declined', 'ended', 'missed');
create type public.call_type as enum ('audio', 'video');

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  first_name text not null,
  last_name text not null,
  avatar_url text,
  membership_type public.membership_type not null default 'free',
  verification_level public.verification_level not null default 'none',
  is_verified boolean not null default false,
  is_admin boolean not null default false,
  join_date date not null default current_date,
  location text not null default '',
  profession text not null default '',
  income text,
  date_of_birth date,
  gender text,
  education text,
  moderation_status text not null default 'pending_review',
  risk_score integer not null default 0,
  last_active_at timestamptz,
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.users(id) on delete cascade,
  bio text,
  photos text[] not null default '{}',
  interests text[] not null default '{}',
  lifestyle text[] not null default '{}',
  relationship_goals text[] not null default '{}',
  favorite_experiences text[] not null default '{}',
  languages text[] not null default '{}',
  profile_faqs jsonb not null default '[]'::jsonb,
  profile_details jsonb not null default '{}'::jsonb,
  preferences jsonb not null default '{}'::jsonb,
  stats jsonb not null default '{}'::jsonb,
  passport jsonb not null default '{}'::jsonb,
  public_profile boolean not null default true,
  discoverable boolean not null default false,
  private_album_enabled boolean not null default false,
  allow_messages_from text not null default 'matches',
  allow_calls_from text not null default 'matches',
  verification_notes text,
  profile_quality_score integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  plan text not null,
  status text not null,
  start_date timestamptz not null,
  end_date timestamptz not null,
  amount numeric(10,2) not null,
  payment_method text not null,
  payment_id text,
  provider_customer_id text,
  provider_subscription_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.payment_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  provider_event_id text not null unique,
  event_type text not null,
  payload jsonb not null,
  processed_at timestamptz,
  created_at timestamptz not null default now()
);

create unique index subscriptions_provider_subscription_id_key
  on public.subscriptions (provider_subscription_id)
  where provider_subscription_id is not null;

create table public.advertisements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  description text not null,
  image_url text,
  target_url text not null,
  category text not null,
  plan text not null,
  price numeric(10,2) not null default 0,
  duration text not null default '30 days',
  status text not null default 'pending',
  submitted_date timestamptz not null default now(),
  approved_date timestamptz,
  rejected_reason text,
  payment_status public.payment_status not null default 'pending',
  payment_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.gift_catalog (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  category text not null,
  price numeric(10,2) not null,
  currency text not null default 'USD',
  image_url text,
  is_premium boolean not null default false,
  requires_delivery boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.gift_orders (
  id uuid primary key default gen_random_uuid(),
  gift_id uuid not null references public.gift_catalog(id),
  sender_id uuid not null references public.users(id) on delete cascade,
  recipient_id uuid not null references public.users(id) on delete cascade,
  message text,
  anonymous boolean not null default false,
  status public.gift_order_status not null default 'pending_acceptance',
  payment_status public.payment_status not null default 'pending',
  payment_provider text,
  payment_id text,
  delivery_metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.elite_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  city text not null,
  venue text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  price numeric(10,2) not null default 0,
  currency text not null default 'USD',
  capacity integer not null default 20,
  requires_verification boolean not null default true,
  minimum_membership public.membership_type not null default 'free',
  status text not null default 'draft',
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.event_applications (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.elite_events(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  status public.application_status not null default 'pending',
  ticket_status public.payment_status not null default 'pending',
  payment_id text,
  checked_in_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (event_id, user_id)
);

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.conversation_participants (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  accepted boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (conversation_id, user_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.users(id) on delete cascade,
  body text,
  type text not null default 'text',
  file_url text,
  delivered_at timestamptz,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.voice_notes (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.users(id) on delete cascade,
  storage_path text not null,
  duration_seconds integer not null,
  mime_type text not null,
  created_at timestamptz not null default now()
);

create table public.conversation_calls (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  requester_id uuid not null references public.users(id) on delete cascade,
  recipient_id uuid not null references public.users(id) on delete cascade,
  type public.call_type not null,
  status public.call_status not null default 'requested',
  scheduled_for timestamptz,
  provider_room_id text,
  started_at timestamptz,
  ended_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.users(id) on delete set null,
  action text not null,
  target_type text not null,
  target_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;
alter table public.user_profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.advertisements enable row level security;
alter table public.gift_catalog enable row level security;
alter table public.gift_orders enable row level security;
alter table public.elite_events enable row level security;
alter table public.event_applications enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_participants enable row level security;
alter table public.messages enable row level security;
alter table public.voice_notes enable row level security;
alter table public.conversation_calls enable row level security;
alter table public.audit_logs enable row level security;

create policy "Users can read their own user row" on public.users for select using (auth.uid() = id);
create policy "Users can update their own user row" on public.users for update using (auth.uid() = id);
create policy "Users can read their own profile" on public.user_profiles for select using (auth.uid() = user_id);
create policy "Users can update their own profile" on public.user_profiles for update using (auth.uid() = user_id);
create policy "Published events are readable" on public.elite_events for select using (status = 'published');
create policy "Active gifts are readable" on public.gift_catalog for select using (active = true);
create policy "Users can read their own gift orders" on public.gift_orders for select using (auth.uid() = sender_id or auth.uid() = recipient_id);
create policy "Users can read their own event applications" on public.event_applications for select using (auth.uid() = user_id);
create policy "Users can read own subscriptions" on public.subscriptions for select using (auth.uid() = user_id);
create policy "Conversation participants can read voice notes" on public.voice_notes
  for select using (
    exists (
      select 1 from public.conversation_participants
      where conversation_participants.conversation_id = voice_notes.conversation_id
      and conversation_participants.user_id = auth.uid()
    )
  );
create policy "Users can create own voice notes" on public.voice_notes
  for insert with check (
    auth.uid() = sender_id
    and exists (
      select 1 from public.conversation_participants
      where conversation_participants.conversation_id = voice_notes.conversation_id
      and conversation_participants.user_id = auth.uid()
    )
  );
create policy "Call participants can read calls" on public.conversation_calls
  for select using (auth.uid() = requester_id or auth.uid() = recipient_id);
create policy "Users can create own call requests" on public.conversation_calls
  for insert with check (auth.uid() = requester_id);
create policy "Call participants can update calls" on public.conversation_calls
  for update using (auth.uid() = requester_id or auth.uid() = recipient_id);
