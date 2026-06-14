# Customer-Ready Execution Plan

This is the active build checklist for moving PrivMeet from working prototype to customer-ready premium platform.

## 1. Identity, Privacy, And Anti-Fake Foundation

- Supabase Auth must be the only production auth path.
- Every auth user must have exactly one `public.users` row and one `public.user_profiles` row.
- Profiles must have privacy controls:
  - `discoverable`
  - `public_profile`
  - `private_album_enabled`
  - `allow_messages_from`
  - `allow_calls_from`
- Profiles must have risk and moderation fields:
  - `risk_score`
  - `moderation_status`
  - `verification_level`
  - verification evidence/review queue
- Browser storage must never grant admin, premium, or verification status.

## 2. Real Profile And Discovery

- `/profile` and `/profile/edit` read/write Supabase.
- `/browse` reads discoverable Supabase profiles only.
- `/profile/[id]` reads one public/discoverable profile.
- Private/sensitive fields are hidden from other users.
- Discovery excludes blocked, hidden, suspended, and non-discoverable users.

## 3. Messaging, Voice, And Calls

- Conversations and messages must use Supabase tables.
- Message requests must exist before unrestricted messaging.
- Voice notes upload to private storage.
- Call requests must require accepted conversation and premium entitlement.
- Calls must expose block/report/end controls.

## 4. Gifts And Events

- Gifts use Supabase catalog and orders.
- Gift recipients must come from real matches/conversations.
- Recipient address is never exposed to sender.
- Events use Supabase catalog and applications.
- Applications have pending/approved/rejected/waitlisted states.
- Event group chat and check-in come after messaging is real.

## 5. Admin And Moderation

- Admin dashboards must use real data.
- Admin actions must write audit logs.
- Required queues:
  - verification review
  - profile reports
  - message reports
  - ad approval
  - gift fulfillment
  - event applications
  - support inbox

## 6. Customer-Ready Gate

Before deployment:

- `npm run typecheck` passes.
- `npm run build` passes.
- Supabase RLS is enabled and tested.
- No demo credentials are visible in Supabase mode.
- No premium/admin state comes from localStorage.
- Production env values are set on Vercel.
- Auth signup/login creates rows in `auth.users`, `public.users`, and `public.user_profiles`.

