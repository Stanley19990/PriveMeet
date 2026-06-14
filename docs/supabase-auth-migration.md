# Supabase Auth Migration

The current UI still uses the mock auth context so the app remains usable locally. The production path should move through this sequence.

## Step 1: Configure Supabase

- Create the Supabase project.
- Run `supabase/schema.sql`.
- Add values from `.env.example`.
- Enable email/password auth.
- Configure production redirect URLs.

## Step 2: Create Profile Rows

Add an auth trigger or server-side registration handler that inserts into:

- `public.users`
- `public.user_profiles`

The user ID must match `auth.users.id`.

## Step 3: Replace Context Internals

Update `contexts/auth-context.tsx` to use `AuthService` from `lib/auth-service.ts`.

Required behavior:

- Load session from Supabase on mount.
- Fetch profile from `public.users`.
- Derive `isAuthenticated` from Supabase session.
- Derive admin/premium status from database fields.
- Remove mock users and hardcoded admin password.
- Remove `privmeet_user` localStorage session.

## Step 4: Enforce Server Authorization

Client route guards are only user experience helpers. Production access control must also happen in:

- API routes.
- Supabase RLS policies.
- Admin service methods.
- Payment webhook handlers.

## Step 5: Verify

- A free user cannot access premium-only API actions.
- A premium user can create gift orders and event applications.
- An admin can approve verification, gifts, events, ads, and moderation queues.
- Editing browser storage cannot grant admin or premium access.

