# PrivMeet Production Build Plan

This plan turns PrivMeet from a visual prototype into a production platform. The order matters: trust, payments, and data integrity must come before luxury features.

## Product Positioning

PrivMeet should become a private, verification-first relationship and lifestyle network for ambitious people who want high-quality matches, trusted communication, exclusive events, and premium gifting.

Core promise:

- Verified members, not anonymous profiles.
- Fewer but higher-quality introductions.
- Private communication without exposing phone numbers.
- Real-world gifts and experiences handled safely.
- Exclusive city-based events and concierge support.

## Phase 0: Stabilize The App

Goal: make the project build, type-check, and deploy predictably.

- Fix TypeScript errors.
- Restore a non-interactive lint setup.
- Remove `ignoreBuildErrors` and `ignoreDuringBuilds` from Next config after errors are fixed.
- Choose one package manager and one lockfile.
- Pin dependencies instead of relying on `latest`.
- Add environment validation for required secrets.
- Add a minimal test runner and smoke tests.
- Add a CI-ready command set: `typecheck`, `lint`, `test`, `build`.

Acceptance criteria:

- `npm run build` succeeds.
- TypeScript passes without ignored errors.
- Lint runs without prompting.
- No mock credentials are exposed in production UI.

## Phase 1: Auth, Users, And Trust Foundation

Goal: replace browser-only mock auth with real server-backed identity.

- Implement Supabase Auth.
- Store user profiles in Supabase tables.
- Add role-based access control for admin routes.
- Add Row Level Security policies.
- Move admin checks to server/API boundaries.
- Add profile completion status.
- Add verification status fields:
  - photo verified
  - identity verified
  - profession verified
  - income/lifestyle verified
  - elite verified
- Add moderation and report tables.
- Add audit logs for admin actions.

Acceptance criteria:

- Users cannot become admin/premium by editing `localStorage`.
- Admin pages require server-confirmed admin status.
- Profiles persist across devices.

## Phase 2: Payments And Subscriptions

Goal: make premium access depend on real verified payments.

- Implement Stripe Checkout for subscriptions.
- Implement Stripe webhooks for subscription lifecycle events.
- Keep PayPal/Wise/Payoneer behind provider interfaces until fully verified.
- Never grant premium from client-side success pages alone.
- Store subscription records and payment events.
- Add idempotency for webhook handling.
- Add subscription cancellation and renewal state.
- Add premium entitlement checks.

Premium entitlements:

- Unlimited messaging.
- See profile visitors.
- Advanced search filters.
- Private album requests.
- Audio/video call requests.
- Voice notes.
- Event priority applications.
- Concierge introductions.

Acceptance criteria:

- Premium activates only from verified webhook events.
- Payment failure removes or downgrades entitlements.
- Admin can view and reconcile payment status.

## Phase 3: Messaging, Voice Notes, Audio Calls, And Video Calls

Goal: make communication feel safe, premium, and alive.

- Replace mock messages with persistent conversations.
- Add message requests before unrestricted messaging.
- Add voice notes:
  - browser recorder
  - upload to private storage
  - playback in chat
  - free/premium duration limits
- Add in-app audio calls:
  - call request
  - accept/decline
  - mute/end/report controls
- Add scheduled video dates:
  - time proposal
  - reminders
  - private room links
- Add real-time video/audio provider abstraction.

Recommended providers:

- LiveKit for long-term control and scalability.
- Daily.co for fastest implementation.
- Agora for global coverage.

Safety rules:

- Calls require mutual match, accepted message request, or premium status.
- No phone numbers are exposed.
- Calls include block/report controls.
- First-call safety prompt is shown after completion.

Acceptance criteria:

- Voice notes work end to end.
- Calls cannot be spammed.
- User privacy is protected during communication.

## Phase 4: Gifts

Goal: make gifts a revenue engine and relationship accelerator.

Gift types:

- Digital gifts: roses, champagne, diamonds, VIP badges.
- Real-world gifts: flowers, perfume, spa vouchers, dinner vouchers.
- Luxury gifts: watches, hotel stays, private driver, yacht invite.
- Experience gifts: dinner invitation, event ticket, weekend getaway.
- Concierge gifts: platform suggests gift based on budget and occasion.

Core functions:

- Gift catalog.
- Gift credits or wallet.
- Gift checkout.
- Gift with private note.
- Anonymous gift option.
- Recipient accept/reject flow.
- Wishlist.
- Delivery privacy: sender never sees recipient address.
- Gift tracking: pending, accepted, paid, delivered, rejected, refunded.
- Admin fulfillment dashboard.

Acceptance criteria:

- Gifts are paid and tracked.
- Recipient controls privacy.
- Admin can fulfill or refund gift orders.

## Phase 5: Events

Goal: make PrivMeet feel like a global private club.

Event types:

- Private dinners.
- Luxury networking nights.
- Singles mixers.
- VIP parties.
- Travel meetups.
- Yacht events.
- Wine tastings.
- Fashion shows.
- Business networking.
- Virtual speed dating.
- City launch events.

Core functions:

- Event catalog by city.
- Event applications.
- Admin approval.
- Verified-only events.
- Premium/VIP tickets.
- Guest list preview with privacy-safe stats.
- Event group chat for approved attendees.
- Match suggestions among attendees.
- QR/check-in system.
- Post-event gallery and memories.
- Host/venue partner dashboard.

Acceptance criteria:

- Events have real application and ticket states.
- Approved attendees get private event tools.
- Admin can manage capacity, approval, and check-in.

## Phase 6: AI Matchmaking And Concierge

Goal: give users a reason to return daily.

AI features:

- Profile quality assistant.
- Bio improvement assistant.
- Match explanations.
- Compatibility report.
- Conversation icebreakers.
- Gift recommendation assistant.
- Event recommendation assistant.
- Safety/risk signals for moderation review.

Concierge features:

- Private introduction requests.
- High-end membership support.
- Gift suggestions by budget and occasion.
- Event planning assistance.
- Profile review.

Acceptance criteria:

- AI enhances user decisions without replacing user consent.
- Concierge actions are auditable by admins.

## Phase 7: PrivMeet Passport

Goal: create a signature feature no ordinary dating app has.

Passport fields:

- Verified cities.
- Travel availability.
- Relationship intent.
- Meeting preferences.
- Verification level.
- Event history.
- Trusted member status.
- Availability calendar.

Signature use case:

PrivMeet can tell a user: "Three verified compatible members will be in Dubai next week."

Acceptance criteria:

- Users can opt into travel discovery.
- Location and schedule visibility are privacy-controlled.

## Phase 8: Admin, Analytics, And Operations

Goal: make the platform manageable as a business.

Admin modules:

- User management.
- Verification review.
- Reports and moderation.
- Subscriptions and payments.
- Gift fulfillment.
- Event management.
- Ad approval.
- Concierge requests.
- Email/notification campaigns.
- Revenue analytics.
- City analytics.
- Audit logs.

Acceptance criteria:

- Admin actions are tracked.
- Operational queues are actionable.
- Revenue and moderation data are visible.

## Implementation Order

1. Make build/typecheck pass.
2. Add environment validation.
3. Implement Supabase Auth and database schema.
4. Implement server-side roles and route protection.
5. Implement Stripe subscription webhooks.
6. Replace mock profile/messaging data with database queries.
7. Build voice notes.
8. Build gifts catalog and gift orders.
9. Build event applications and tickets.
10. Add video/audio call provider.
11. Add verification workflows.
12. Add AI matchmaking and concierge.
13. Add PrivMeet Passport.
14. Harden admin dashboards.
15. Add tests, monitoring, and deployment checks.

