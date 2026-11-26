This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Week 05 submission notes

### Authentication (Auth.js v5, credentials)

Bishopric members sign in to create, edit and delete meetings. Reading meetings stays public.

| Activity file | File in this project |
| --- | --- |
| `auth.config.ts` | `auth.config.ts` (shared config, the list of leader routes, and the proxy's session check) |
| `auth.ts` | `auth.ts` (Credentials provider: zod + bcrypt against the `users` table) |
| `middleware.ts` | `proxy.ts` (Next.js 16 renamed middleware to proxy) |
| `app/login/page.tsx` | `app/login/page.tsx` + `components/LoginForm.tsx` |
| `authenticate` action | `lib/actions.ts` (`authenticate`, `signOutAction`, and an `isSignedIn()` check at the start of every meeting action) |
| Sign-out button | `components/AuthStatus.tsx` (in the header) |
| `getUserByEmail` | `lib/users-db.ts` |

Protected routes: `/meetings/new`, `/meetings/[id]/edit` and `/meetings/[id]/delete` redirect
signed-out visitors to `/login?callbackUrl=...` and return there after sign-in. `proxy.ts`
redirects first, and each page checks again with `requireLeaderPage()` (in `auth.ts`). The New,
Edit and Delete controls only render for a signed-in leader. If a session expires while a
form is open, submitting keeps what was typed and asks the leader to sign in again.

Differences from the activity:

- **The proxy reads the session cookie without re-issuing it.** The `auth()` middleware wrapper
  refreshes the cookie on every request, so a prefetch still in flight during sign-out set it
  again and undid the sign-out. `hasSession()` in `auth.config.ts` uses `getToken()` instead.
- **`getLeader()` calls `connection()` before `auth()`.** `auth()` creates a CSRF token with
  `crypto.getRandomValues()`, which Cache Components rejects while prerendering.
- **Server Actions redirect to `/login`** instead of throwing "Not authenticated".

Creating an account (the table is created on first run; re-running changes the password, but
sessions already signed in stay valid until they expire, up to 30 days, because sessions are JWTs;
change `AUTH_SECRET` to sign everyone out):

```bash
node --env-file=.env.local scripts/create-user.mjs bishop@example.com "Bishop Name"
```

### Metadata

- Site defaults in `app/layout.tsx`: title template (`%s · La Molina Ward`), description,
  `metadataBase` (from `APP_URL`), Open Graph and Twitter card defaults.
- Route-specific: `/meetings` (title + description), `/meetings/[id]` (`generateMetadata` with
  the meeting's date and type, plus Open Graph fields), `/login` (title, description, `noindex`).
  The leader pages are `noindex` through `app/(admin)/layout.tsx`.
- Open Graph image: `app/opengraph-image.tsx` renders a 1200×630 PNG at build time.
- Icons: `app/icon.svg` and `app/apple-icon.tsx` replace the default Next.js favicon.

## Week 04 submission notes

The app uses route groups, so the files the assignment names as `app/meetings/...` live under
`app/(public)/` or `app/(admin)/`. The URLs are the same.

| Assignment path | File in this project |
| --- | --- |
| `lib/actions.ts` | `lib/actions.ts` (`createMeeting`, `updateMeeting`, `deleteMeeting`, `MeetingFormSchema`) |
| Create form | `app/(admin)/meetings/new/create-meeting-form.tsx` (route `/meetings/new`) |
| `app/meetings/[id]/edit/page.tsx` | `app/(admin)/meetings/[id]/edit/page.tsx` + `edit-meeting-form.tsx` |
| `app/meetings/[id]/edit/not-found.tsx` | `app/(admin)/meetings/[id]/edit/not-found.tsx` |
| `app/meetings/error.tsx` | `app/(public)/meetings/error.tsx` and `app/(admin)/meetings/error.tsx` (one boundary per route group; both use `components/MeetingsError.tsx`) |
| Delete button | `components/DeleteMeetingButton.tsx`, on each card in `components/MeetingCard.tsx` |

Notes on Next.js 16 behavior:

- **`reset()` vs `retry()`:** Next.js 16 passes error boundaries both. `reset()` re-renders without
  re-fetching, so "Try again" calls `router.refresh()` and `reset()` in one transition.
- **404 status:** pages stream before they decide. `proxy.ts` checks `/meetings/[id]` first so a
  missing meeting gets a real 404. The edit and delete pages call `notFound()` and render their
  own `not-found.tsx`, as the assignment requires. Those responses have status 200 with a
  `noindex` tag, because a status set in the proxy is overridden by the page render.
- **Deleting without JavaScript:** the Delete button is a link to `/meetings/[id]/delete`, a
  confirmation page, until JavaScript loads. After that it uses a confirm dialog.

Environment: `DATABASE_URL` (Neon), `APP_URL` (this app's own URL; meeting pages read
through `/api/meetings`, and it is the base for Open Graph URLs, so it must be set at build
time too) and `AUTH_SECRET` (Auth.js) are required in every deployed environment. See `.env.example`.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
