alter table public.users
  add column if not exists date_of_birth date,
  add column if not exists gender text,
  add column if not exists education text,
  add column if not exists moderation_status text not null default 'active',
  add column if not exists risk_score integer not null default 0,
  add column if not exists last_active_at timestamptz,
  add column if not exists deleted_at timestamptz;

alter table public.users
  alter column moderation_status set default 'pending_review';

alter table public.user_profiles
  add column if not exists interests text[] not null default '{}',
  add column if not exists lifestyle text[] not null default '{}',
  add column if not exists relationship_goals text[] not null default '{}',
  add column if not exists favorite_experiences text[] not null default '{}',
  add column if not exists languages text[] not null default '{}',
  add column if not exists profile_faqs jsonb not null default '[]'::jsonb,
  add column if not exists profile_details jsonb not null default '{}'::jsonb,
  add column if not exists public_profile boolean not null default true,
  add column if not exists discoverable boolean not null default true,
  add column if not exists private_album_enabled boolean not null default false,
  add column if not exists allow_messages_from text not null default 'matches',
  add column if not exists allow_calls_from text not null default 'matches',
  add column if not exists verification_notes text,
  add column if not exists profile_quality_score integer not null default 0;

alter table public.user_profiles
  alter column discoverable set default false;

alter table public.elite_events
  add column if not exists submitted_by uuid references public.users(id) on delete set null,
  add column if not exists organizer text,
  add column if not exists category text,
  add column if not exists event_type text not null default 'one_time',
  add column if not exists host_type text not null default 'member_hosted',
  add column if not exists recurrence_rule text,
  add column if not exists submission_fee numeric(10,2) not null default 0,
  add column if not exists organizer_payout_type text not null default 'none',
  add column if not exists organizer_payout_rate numeric(5,2) not null default 0,
  add column if not exists features text[] not null default '{}',
  add column if not exists media_urls text[] not null default '{}',
  add column if not exists dress_code text,
  add column if not exists age_range text,
  add column if not exists safety_plan text,
  add column if not exists guest_requirements text,
  add column if not exists refund_policy text,
  add column if not exists contact_email text,
  add column if not exists contact_phone text,
  add column if not exists admin_notes text;

alter table public.messages
  add column if not exists delivered_at timestamptz;

alter table public.gift_catalog
  add column if not exists updated_at timestamptz not null default now();

create unique index if not exists subscriptions_provider_subscription_id_key
  on public.subscriptions (provider_subscription_id)
  where provider_subscription_id is not null;

create table if not exists public.profile_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.users(id) on delete set null,
  reported_user_id uuid not null references public.users(id) on delete cascade,
  type text not null default 'profile',
  reason text not null,
  details text,
  evidence text,
  priority text not null default 'medium',
  status text not null default 'pending',
  reviewer_id uuid references public.users(id) on delete set null,
  moderator_notes text,
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

alter table public.profile_reports
  add column if not exists type text not null default 'profile',
  add column if not exists evidence text,
  add column if not exists priority text not null default 'medium',
  add column if not exists reviewer_id uuid references public.users(id) on delete set null,
  add column if not exists moderator_notes text;

create table if not exists public.user_blocks (
  blocker_id uuid not null references public.users(id) on delete cascade,
  blocked_id uuid not null references public.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id)
);

create table if not exists public.verification_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  type text not null,
  status text not null default 'pending',
  evidence_path text,
  reviewer_id uuid references public.users(id) on delete set null,
  notes text,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'contact',
  subject text not null,
  content text not null,
  sender_name text not null,
  sender_email text not null,
  category text,
  priority text not null default 'medium',
  status text not null default 'unread',
  assigned_admin_id uuid references public.users(id) on delete set null,
  reply text,
  replied_at timestamptz,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.event_review_comments (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.elite_events(id) on delete cascade,
  author_id uuid references public.users(id) on delete set null,
  visibility text not null default 'organizer',
  body text not null,
  created_at timestamptz not null default now()
);

alter table public.profile_reports enable row level security;
alter table public.user_blocks enable row level security;
alter table public.verification_requests enable row level security;
alter table public.contact_messages enable row level security;
alter table public.event_review_comments enable row level security;

drop policy if exists "Discoverable users are readable" on public.users;
create policy "Discoverable users are readable" on public.users
  for select using (
    moderation_status = 'active'
    and deleted_at is null
    and exists (
      select 1 from public.user_profiles
      where user_profiles.user_id = users.id
      and user_profiles.public_profile = true
      and user_profiles.discoverable = true
    )
  );

drop policy if exists "Discoverable profiles are readable" on public.user_profiles;
create policy "Discoverable profiles are readable" on public.user_profiles
  for select using (
    public_profile = true
    and discoverable = true
  );

drop policy if exists "Users can create reports" on public.profile_reports;
create policy "Users can create reports" on public.profile_reports
  for insert with check (auth.uid() = reporter_id);

drop policy if exists "Users can read own blocks" on public.user_blocks;
create policy "Users can read own blocks" on public.user_blocks
  for select using (auth.uid() = blocker_id);

drop policy if exists "Users can manage own blocks" on public.user_blocks;
create policy "Users can manage own blocks" on public.user_blocks
  for all using (auth.uid() = blocker_id) with check (auth.uid() = blocker_id);

drop policy if exists "Users can create own verification requests" on public.verification_requests;
create policy "Users can create own verification requests" on public.verification_requests
  for insert with check (auth.uid() = user_id);

drop policy if exists "Users can read own verification requests" on public.verification_requests;
create policy "Users can read own verification requests" on public.verification_requests
  for select using (auth.uid() = user_id);

drop policy if exists "Anyone can create contact messages" on public.contact_messages;
create policy "Anyone can create contact messages" on public.contact_messages
  for insert with check (true);

drop policy if exists "Conversation participants can read voice notes" on public.voice_notes;
create policy "Conversation participants can read voice notes" on public.voice_notes
  for select using (
    exists (
      select 1 from public.conversation_participants
      where conversation_participants.conversation_id = voice_notes.conversation_id
      and conversation_participants.user_id = auth.uid()
    )
  );

drop policy if exists "Users can create own voice notes" on public.voice_notes;
create policy "Users can create own voice notes" on public.voice_notes
  for insert with check (
    auth.uid() = sender_id
    and exists (
      select 1 from public.conversation_participants
      where conversation_participants.conversation_id = voice_notes.conversation_id
      and conversation_participants.user_id = auth.uid()
    )
  );

drop policy if exists "Call participants can read calls" on public.conversation_calls;
create policy "Call participants can read calls" on public.conversation_calls
  for select using (auth.uid() = requester_id or auth.uid() = recipient_id);

drop policy if exists "Users can create own call requests" on public.conversation_calls;
create policy "Users can create own call requests" on public.conversation_calls
  for insert with check (auth.uid() = requester_id);

drop policy if exists "Call participants can update calls" on public.conversation_calls;
create policy "Call participants can update calls" on public.conversation_calls
  for update using (auth.uid() = requester_id or auth.uid() = recipient_id);

insert into storage.buckets (id, name, public)
values ('voice-notes', 'voice-notes', false)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('profile-photos', 'profile-photos', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('event-media', 'event-media', true)
on conflict (id) do nothing;

drop policy if exists "Users can upload own voice notes" on storage.objects;
create policy "Users can upload own voice notes" on storage.objects
  for insert with check (
    bucket_id = 'voice-notes'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Users can read own voice notes" on storage.objects;
create policy "Users can read own voice notes" on storage.objects
  for select using (
    bucket_id = 'voice-notes'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Users can upload own profile photos" on storage.objects;
create policy "Users can upload own profile photos" on storage.objects
  for insert with check (
    bucket_id = 'profile-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Users can update own profile photos" on storage.objects;
create policy "Users can update own profile photos" on storage.objects
  for update using (
    bucket_id = 'profile-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Users can delete own profile photos" on storage.objects;
create policy "Users can delete own profile photos" on storage.objects
  for delete using (
    bucket_id = 'profile-photos'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Public profile photos are readable" on storage.objects;
create policy "Public profile photos are readable" on storage.objects
  for select using (bucket_id = 'profile-photos');

drop policy if exists "Users can upload own event media" on storage.objects;
create policy "Users can upload own event media" on storage.objects
  for insert with check (
    bucket_id = 'event-media'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Users can delete own event media" on storage.objects;
create policy "Users can delete own event media" on storage.objects
  for delete using (
    bucket_id = 'event-media'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

drop policy if exists "Public event media is readable" on storage.objects;
create policy "Public event media is readable" on storage.objects
  for select using (bucket_id = 'event-media');

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  metadata jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
begin
  insert into public.users (
    id,
    email,
    first_name,
    last_name,
    location,
    profession,
    income,
    date_of_birth,
    gender,
    education,
    is_admin,
    moderation_status
  )
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(metadata->>'first_name', split_part(coalesce(new.email, ''), '@', 1)),
    coalesce(metadata->>'last_name', ''),
    coalesce(metadata->>'location', ''),
    coalesce(metadata->>'profession', ''),
    metadata->>'income',
    nullif(metadata->>'date_of_birth', '')::date,
    metadata->>'gender',
    metadata->>'education',
    coalesce(new.email, '') in ('chiastanley3@gmail.com', 'chiastanleymbeng3@gmail.com', 'privmeetteam@gmail.com'),
    case
      when coalesce(new.email, '') in ('chiastanley3@gmail.com', 'chiastanleymbeng3@gmail.com', 'privmeetteam@gmail.com')
        then 'active'
      else 'pending_review'
    end
  )
  on conflict (id) do update set
    email = excluded.email,
    first_name = excluded.first_name,
    last_name = excluded.last_name,
    location = excluded.location,
    profession = excluded.profession,
    income = excluded.income,
    date_of_birth = excluded.date_of_birth,
    gender = excluded.gender,
    education = excluded.education,
    is_admin = excluded.is_admin,
    moderation_status = excluded.moderation_status,
    updated_at = now();

  insert into public.user_profiles (
    user_id,
    bio,
    interests,
    lifestyle,
    relationship_goals,
    favorite_experiences,
    languages,
    profile_faqs,
    profile_details,
    preferences,
    stats,
    public_profile,
    discoverable
  )
  values (
    new.id,
    coalesce(metadata->>'bio', ''),
    coalesce(
      array(select jsonb_array_elements_text(coalesce(metadata->'interests', '[]'::jsonb))),
      '{}'::text[]
    ),
    coalesce(
      array(select jsonb_array_elements_text(coalesce(metadata->'lifestyle', '[]'::jsonb))),
      '{}'::text[]
    ),
    coalesce(
      array(select jsonb_array_elements_text(coalesce(metadata->'relationship_goals', '[]'::jsonb))),
      '{}'::text[]
    ),
    coalesce(
      array(select jsonb_array_elements_text(coalesce(metadata->'favorite_experiences', '[]'::jsonb))),
      '{}'::text[]
    ),
    coalesce(
      array(select jsonb_array_elements_text(coalesce(metadata->'languages', '[]'::jsonb))),
      '{}'::text[]
    ),
    coalesce(metadata->'profile_faqs', '[]'::jsonb),
    coalesce(metadata->'profile_details', '{}'::jsonb),
    jsonb_build_object(
      'ageRange', jsonb_build_array(25, 35),
      'location', coalesce(metadata->>'location', ''),
      'lookingFor', case
        when metadata ? 'looking_for' then jsonb_build_array(metadata->>'looking_for')
        else '[]'::jsonb
      end
    ),
    jsonb_build_object('profileViews', 0, 'matches', 0, 'messages', 0),
    true,
    coalesce(new.email, '') in ('chiastanley3@gmail.com', 'chiastanleymbeng3@gmail.com', 'privmeetteam@gmail.com')
  )
  on conflict (user_id) do update set
    bio = excluded.bio,
    interests = excluded.interests,
    lifestyle = excluded.lifestyle,
    relationship_goals = excluded.relationship_goals,
    favorite_experiences = excluded.favorite_experiences,
    languages = excluded.languages,
    profile_faqs = excluded.profile_faqs,
    profile_details = excluded.profile_details,
    preferences = excluded.preferences,
    public_profile = excluded.public_profile,
    discoverable = excluded.discoverable,
    updated_at = now();

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();
