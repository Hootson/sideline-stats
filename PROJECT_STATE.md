# Bleacher Butt Stats / Sideline Stats — Project State

Last updated December 12, 2026

## December 12, 2026 — Hardcourt game access

GitHub Pages deployed `gh-pages` commit `ddf4093e78bd05b8d2328276959cf0ccd233f74a` successfully. The installed Hardcourt app now checks cached statkeeper access before resuming a game. Ended assignments return to team setup, with Switch Account available for invite-only users. Unsynced entries from an ended assignment remain on the device in a separate backup. This build retains the free throw substitution and shot changes from `b2f8433`. No Gridiron or database changes.

Startup and new game checks passed with simulated cloud and DOM responses. Physical iPad verification with a previous invitation remains outstanding.

This file is the durable project-state ledger. Read it before substantial development, deployment, recovery, or architecture work. Update it after meaningful production deployments, known-good baseline changes, major feature completions, architecture changes, database migrations/functions that materially affect the app, or important unresolved issues.

## November 11, 2026 — Hardcourt Admin Visual Parity (Thursday preview)

**Decision:** Gridiron Edition is **read-only reference material**. Do **not** modify, merge or redeploy it. Gridiron and Hardcourt remain separate Home Screen applications, with sport-specific statkeeping. Hardcourt should match Gridiron's **administrative look and feel** (team, roster, game setup, account/settings, sharing) without altering the basketball court or stat-entry engine. Unification of the two products is a future project.

**Delivered in Hardcourt preview only** at `https://hootson.github.io/sideline-stats/hardcourt/preview.html`:

- Gridiron-style branded admin masthead using Hardcourt artwork, white rounded cards, green/gold highlights, and matching five-tab bottom navigation (Roster, Game, Playing Time, Stats, Analytics).
- Persistent Erie Elite team header with logo, grade/division, and account/cloud status.
- Roster management with jersey/name Add Player entry, validation, roster totals, edit controls, and existing Supabase roster save.
- Separate Games admin screen with opponent, **date, home/away/neutral location**, game type, basketball period/foul/timeout/bonus options, starting five, saved cloud games, and pregame statkeeper invitation.
- Prepared game writes the game date and location to existing basketball `games` fields; does not change any Supabase table schema.
- Account/settings/roster/sharing dialogs use the light, organized Gridiron-style card treatment; basketball shot entry, the court, active-game scoreboard, and the basketball-specific game engine remain independent.
- Preview device-local keys stay isolated from the installed Hardcourt app; Supabase login and Erie Elite team remain shared under the owner's existing account.

**Code:** Design developed on `feature/hardcourt-erie-elite-thursday-20261110` and selectively copied into `hardcourt/preview.html`, `hardcourt/preview.css`, `hardcourt/app-preview.js` on the deployment branch `gh-pages`. **The original** `hardcourt/index.html`, `hardcourt/app.js`, `hardcourt/service-worker.js`, **and all Gridiron files were not changed.**

**Verification:** Production GitHub file hashes checked unchanged; updated preview assets available in GitHub; preview JavaScript syntax parses; required admin element IDs are unique and present, and preview cache/account isolation is intact. The live basketball game markup is unchanged apart from the separately developed existing roster-edit action. **No iPhone UI acceptance test or two-device statkeeper/score sync has yet been completed.** The public GitHub Pages URL could not be fetched from the current test environment; link availability on the user's iPhone is still to be checked.

**Next Thursday acceptance sequence:**
1. Open the updated Hardcourt preview on iPhone; check branded header, green/gold navigation, team identity and account recognition.
2. Enter the real **Erie Elite 5th Grade Gold** roster, verify cloud save, then close/reopen and confirm persistence.
3. Enter Friday opponent/game date, basketball rules and starting five; save and prepare the cloud game.
4. Create the email-locked game-statkeeper invitation; redeem on a second device with the invited account; verify team/roster, game settings, and usable clock, substitutions, shot selection and event upload.
5. Verify saved stats on both devices and in Supabase; do not contaminate the live game with unexplained test entries.
6. Promote admin UI to the ordinary Hardcourt icon only after this passes. **Never touch Gridiron to accomplish this.**

## November 10, 2026 — Hardcourt Thursday Readiness Build

**Urgent operational deadline:** Thursday, November 12, 2026, for a Friday basketball game. The user will not attend and needs a substitute statkeeper with their own secure, game-specific invitation.

**Season transition:** The Erie Tigers football team lost to Broomfield in the semifinals. Focus has shifted to the **Erie Elite — 5th Grade Gold** basketball team.

### Backend: VERIFIED

- Existing empty basketball team **My Team**, owned by the same Supabase account as Erie Tigers, was safely renamed **Erie Elite**. Current team ID: `2cc10bfd-026f-4e7c-b948-3d98f9918319`. Grade is `5th Grade`; the app's division is `Gold`.
- Its preexisting basketball season was preserved; no football team or game records were changed.
- The owner's Erie Elite entitlement now matches their founder access (`team_pro`, `complimentary=true`, `founder_comp`).
- **Roster remains empty.** No team players or Friday game have been created because the actual roster and opponent were not supplied.
- Existing Supabase RPCs and RLS support basketball team/roster management, game creation, email-locked one-game statkeeper invites, game-specific event writes, and reading assigned roster.

### Hardcourt development build: IMPLEMENTED / STATIC-TESTED, NOT DEVICE-VERIFIED

- Source branch: `feature/hardcourt-erie-elite-thursday-20261110` off production `gh-pages`.
- Published **separate preview**: `https://hootson.github.io/sideline-stats/hardcourt/preview.html`.
- Preview files on `gh-pages`: `hardcourt/preview.html`, `hardcourt/app-preview.js`, `hardcourt/preview.css`, `hardcourt/preview-manifest.webmanifest`.
- Preview has its **own iPhone Home Screen app manifest** and isolated local game/roster cache; it shares the existing Bleacher Butt Stats login and the actual Erie Elite Supabase backend.
- Preview changes: automatic signed-in basketball team recognition, no fabricated roster, owner roster editor with cloud save, game preparation before tipoff, saved basketball game settings/starting five in Supabase, email-locked substitute invitation, assigned cloud game loading, helper clock/sub/timeout controls, cloud game history, serialized event uploads, timestamp normalization, and pending-event retry.
- Static checks passed for module parsing, required page elements and file references, separate preview storage, and preservation of the original Hardcourt production `index.html`, `app.js` and service worker.
- **Do not say this is production-ready yet.** Browser/device interaction, email-locked invite redemption, stat write/read on two physical devices, and offline behavior are **NOT VERIFIED**. The independent preview exists for those tests.

### Immediate acceptance tests before Friday

1. Owner opens the preview on iPhone; signs in once if needed; verifies auto-loaded **Erie Elite / 5th Grade Gold** rather than football or a demo roster.
2. Enter and save every actual Erie Elite player's jersey and name; reopen and independently check the cloud roster.
3. Enter the actual Friday opponent and league periods, select five starters, choose **Save Game & Invite Statkeeper**.
4. Verify a single new **basketball** game row under Erie Elite in Supabase with correct game rules and starting five.
5. Create an email-locked invite and open it on **the substitute's separate device**, signed into the invited email; confirm the correct Erie Elite team and game/roster, clock, substitutions and shot entry.
6. Record a clearly identified test event with approval, verify cloud event/credits and score on both devices, and safely correct/remove the test event with user approval before the real game.
7. Confirm return/opening the same game and reliable offline/online retry. Only then intentionally promote the changes to installed Hardcourt production.
8. Preserve `PROJECT_STATE.md` as the sole authoritative ledger; do not create additional `status.md` files. Keep Gridiron v4.6.90 and its preserved rollback baseline untouched.

**Current handoff:** Preview GitHub resources exist and source-level static tests passed, but the user has not yet opened the preview, loaded a real roster, or validated the two-device statkeeper flow. Do not invent completion.

## October 30, 2026 — Current Gridiron Production Status (v4.6.90)

**Current production:** Gridiron Edition **v4.6.90** on GitHub Pages, deployed from the `gh-pages` branch. The October 2 known-good branch and `/recovery-test/` remain **preserved historical rollback resources**, not the active release. The app remains separately usable from the wider Bleacher Butt Stats website and Hardcourt work.

### Verified on device and in Supabase

- **Dakota Ridge playoff game recovered successfully.** The first 52 plays in the older phone backup matched the cloud play sequence. The user saved two independent emergency JSON backups, then recovered **120 plays**, **91 snaps**, and a **30–0 Erie victory** to the iPhone.
- **Persistence verified after app restart.** The app displayed “Verified game recovered from durable device storage”; the user confirmed the game score, snap participation and individual player stats remained correct.
- **Finalization verified independently in Supabase.** Dakota Ridge Eagles game `760b4831-72a0-4d49-97ca-f8047b3572ab` is **final**, game revision **129**, Erie **30–0**, with **120 undeleted plays** and **91 active snap events**.
- The app displayed a green backup indicator with no pending revision error after recovery; **this does not prove the next newly created game will sync properly**.

### Recent production releases and root cause

- **v4.6.88:** Introduced a manual, read-only **Recover Newer Cloud Game** verification flow. It checks team/owner identity, existing local-play prefix, remote play identities, stat credits, snap participation, and cloud revision before asking the user to approve a phone-side recovery.
- **v4.6.89:** Attempted an IndexedDB durability fallback, but a large multi-snapshot transaction still failed on iOS due to storage limits.
- **v4.6.90 (confirmed on iPhone):** Saves **one compressed, verified game snapshot** in IndexedDB, without discarding the existing `localStorage` data. On restart, durable state is hydrated before cloud initialization. This resolved the recovery failure on the user's device.
- A newer Supabase game revision was correctly blocking automatic overwriting by an older phone snapshot. Safeguards must stay enabled rather than bypassing version checks.

### Production safety rules

1. Keep `CLOUD_WRITES_PAUSED=true` for the quarantined **legacy broad/historical writer**. Guarded, enrolled **new-game** synchronization follows `safeSyncOwnedGame` and `runSafeSyncQueue`.
2. Preserve the finalized Dakota Ridge game, all historical team/game/stat data, the two user-saved JSON backups, the October 2 known-good Git branch and `/recovery-test/`. **Never delete, overwrite or archive production data as a debugging shortcut.**
3. Preserve runtime asset ordering: `storage-snapshot.js` → `durable-recovery.js` → `verified-cloud-recovery.js` → `app.js`.
4. Do not ask the user to clear iOS Safari/Home Screen app data, reinstall, or discard existing recovery copies when troubleshooting local storage.
5. Verify **device state**, **cloud records**, and **parent/helper views** independently. A green indicator is only partial evidence.
6. Keep staging/rollback safeguards and inspect the active `gh-pages` code; the repository's `main` README predates these releases.

### Next milestone: verify the newly created playoff game (PENDING)

The user has been told they **may create** the next playoff game. **Creation of that new game and its end-to-end backup have not yet been confirmed.** On the next session:

1. Confirm opponent, playoff week, game type, current Erie Tigers roster, and selected game plan.
2. Create/open the new game; restart the iPhone app to verify local persistence without affecting the finalized Dakota Ridge game.
3. Read Supabase to verify a **single newly created row** under the correct team/season and matching cloud ID, with no unintended duplicates.
4. With explicit approval before creating test entries in a real game, check play/credit and snap/participant uploads, the parent viewer and invited Snap Tracker. Do not silently add or delete production plays.
5. Regression-test roster additions in shared links, play deletion propagation, opponent/team logos, phone-only game removal, offline-to-online syncing, performance and Supabase egress.
6. Do not finalize the next game until it has actually ended and the user requests finalization.

### Hardcourt / broader product

Hardcourt Edition is a **separate development workstream**. Its game entry, playing-time, scoring, stats, and analytics screens need their own regression checks. The next major requested design effort is deeper **offense/defense, player, lineup and situational analytics**. Gridiron recovery code was not tested in Hardcourt. Keep unified Bleacher Butt Stats account/team/sharing architecture work separated from the production Gridiron baseline until deliberately validated.

### Documentation note

**`PROJECT_STATE.md` is the original durable project-state ledger.** The additional `status.md` created October 29 is a supplemental status snapshot; keep this original file as the authoritative source for engineering handoffs and update it after meaningful new-game tests or future production releases.

## Production Guardrails

1. Do not make experimental changes directly to production when a staging/test path can be used.
2. Before a production promotion, preserve the current known-good state with an exact Git reference.
3. Test changes outside production first, then deliberately promote the tested build.
4. Never delete or overwrite a known-good recovery reference without explicit approval.
5. Do not hard-code account/team identities to solve team-resolution problems.
6. Preserve existing team, roster, game, stat, playbook, media, and analytics data unless a specifically approved change requires otherwise.
7. Prefer fixing the underlying architecture over temporary patches.
8. When production behavior is uncertain, inspect Git/Supabase state rather than guessing from version numbers or conversation memory.
9. The known-good Gridiron production baseline is the highest-priority production asset currently. Broader Bleacher Butt Stats work must not destabilize it.

## Historical Verified Baseline — Gridiron (October 2, 2026)

Status: PRESERVED KNOWN-GOOD ROLLBACK REFERENCE (original October 2 record; not the latest release)

Production URL: https://hootson.github.io/sideline-stats/

Recovery baseline URL: https://hootson.github.io/sideline-stats/recovery-test/

Known-good branch: `gridiron-known-good-2026-10-02`

Known-good production promotion commit: `d814a072b5cad11ee047e9b8632a9a0cdd4f1536`

The October 2, 2026 recovery build is a preserved known-good standalone Gridiron rollback baseline. The `/recovery-test/` copy must be preserved as a known-good recovery build unless a newer baseline is explicitly established.

### Verified/restored functionality in this baseline

- Standalone Gridiron operation without BleacherButtStats.com umbrella routing.
- Supabase authentication and cloud team restoration.
- Team resolution corrected so disabled team relationships do not create ambiguous normal team discovery.
- Erie Tigers account/team restoration working.
- Royal Thunder / Lucas account flow intended to continue through the existing production URL and cloud relationship model.
- Existing roster, games and historical statistics restored/available.
- Offensive playbook restored from recoverable historical data; additional/current plays may be maintained normally in the app.
- Trading/player card functionality restored.
- Parent shared link functionality restored.
- Player headshot and action-photo upload functionality restored.
- Large player images are resized/compressed before storage to reduce storage and egress use.
- Player headshots and action photos can be removed/replaced without deleting the player or statistics.
- Hardened roster editing for player name and jersey number restored, including cloud synchronization.
- Parent viewer egress optimization restored: lightweight status/change-token polling rather than repeatedly downloading the full viewer payload.
- Parent-viewer media/logo behavior optimized so logos are lazy-loaded/cached rather than unnecessarily refreshed with every status check.
- Polling stops for finalized games.
- Legacy parent-link behavior that caused excessive egress must remain disabled; do not restore old parent-viewer data-fetch logic.

## Gridiron Production Principle

The working Gridiron application must remain independently usable while broader Bleacher Butt Stats platform/account work is developed. BleacherButtStats.com integration is a separate feature/integration effort and must not be allowed to destabilize the known-good standalone Gridiron production build.

## Bleacher Butt Stats Public Website

Status: LIVE / PUBLIC LANDING PAGE

Public domain: `https://www.bleacherbuttstats.com/`

Website repository: `Hootson/bleacher-butt-stats-site`

The public landing page is live through GitHub Pages and the GoDaddy-managed custom domain. Both the root/custom-domain setup and `www` have been tested. The site currently presents the temporary pre-launch message and a `GET MY TEAM STARTED` email CTA.

The site strips the externally appended `?utm_source=chatgpt.com` parameter from the visible browser URL so the public address remains clean.

### Early-team onboarding flow

Until automated account creation/Stripe onboarding is finished, onboarding is intentionally human-assisted:

1. Visitor clicks `GET MY TEAM STARTED`.
2. A pre-addressed email opens to `support@bleacherbuttstats.com`.
3. The email explains the 7-day free Pro trial and that the team can choose Pro or Stat Keeper afterward.
4. The intake requests:
   - SPORT: Football or Basketball
   - TEAM NAME
   - ORGANIZATION / SCHOOL
   - CITY
   - STATE
   - ACCOUNT OWNER NAME
   - ACCOUNT OWNER EMAIL
   - ACCOUNT OWNER ROLE: Coach / Stat Keeper / Other
5. Do not request passwords by email. Authentication/password setup must remain separate and secure.
6. The completed intake can be pasted into the Bleacher Butt Stats project to drive the manual Supabase/account/team setup.

## Support Email

Status: WORKING / VERIFIED BOTH DIRECTIONS

Public address: `support@bleacherbuttstats.com`

Incoming mail flow: `support@bleacherbuttstats.com` -> ImprovMX -> `supportbleacherbuttstats@gmail.com`

Outgoing mail flow: Gmail -> SMTP2GO -> recipient sees `Bleacher Butt Stats <support@bleacherbuttstats.com>`.

The domain is authenticated with SMTP2GO. Gmail `Send mail as` is configured and verified. A round-trip external reply test succeeded.

Do not store SMTP passwords or other credentials in GitHub, this file, screenshots, or chat. Credentials belong in the password manager.

## Bleacher Butt Stats Umbrella / Future Account Architecture

Status: DEVELOPMENT

Long-term direction remains one Bleacher Butt Stats identity/account umbrella with editions underneath it, including Gridiron and Hardcourt, rather than separate unrelated customer identities. The website should eventually route customers into the appropriate edition/account flow.

The umbrella/account-routing work is NOT the current Gridiron production foundation. It was intentionally excluded from the October 2 Gridiron recovery baseline after earlier integration/repository changes contributed to instability. Develop and test umbrella integration separately before deliberate production integration.

Future repository direction: eventually reorganize GitHub so a Bleacher Butt Stats repository becomes the primary umbrella repository and `sideline-stats` is no longer treated as the long-term project name. Do not perform that migration casually; preserve the known-good Gridiron production references first and plan the move deliberately.

## Hardcourt

Status: DEVELOPMENT / NEXT MAJOR WORK AREA

Next planned project work is to bring Hardcourt up to the same account/team infrastructure level as the current Gridiron experience while keeping the sport-specific stat interfaces separate.

Priority areas for Hardcourt:

- Persistent account/team association.
- Saved roster/team setup across sessions.
- Coach / Stat Keeper / viewer-role behavior aligned with the Bleacher Butt Stats model.
- Seven-day Pro trial and pricing/subscription flow aligned with Gridiron.
- Shared Bleacher Butt Stats account/setup experience.
- Parent/share functionality and notifications evaluated for parity where appropriate.
- Do not blindly copy Gridiron code into Hardcourt; deliberately port shared functionality and preserve Hardcourt-specific basketball behavior.

## Supabase / Data Safety

Supabase is the cloud backend for the current application. Treat production team/game/player/stat data as persistent user data, not disposable development fixtures.

Important current behaviors:

- Team discovery should use legitimate active account/team relationships rather than hard-coded team names.
- Player photos should use optimized media/storage behavior to minimize unnecessary storage and egress.
- Parent viewer should use lightweight status polling and lazy media loading to minimize egress.
- Historical game/stat data should remain intact even when the current roster, playbook, or player media changes.
- Do not reintroduce legacy parent-link logic that repeatedly downloads large viewer payloads.

## Release Procedure Going Forward

For meaningful Gridiron changes:

1. Read this file first.
2. Identify the current production commit and known-good baseline.
3. Preserve the current production state before risky work.
4. Make/test changes in a separate branch or staging/test path.
5. Smoke-test at minimum: login/team load, roster, games, stat entry, playbook where relevant, player cards/photos, parent link, and multi-account/team behavior where relevant.
6. Promote only after the test build is intentionally approved.
7. Create/update the known-good Git reference for the newly approved production state.
8. Update this file with the new production commit, baseline reference, major changes, and any unresolved risks.

## October 2, 2026 Recovery Record

Gridiron was reconstructed to the last reliable standalone architecture while preserving later legitimate Gridiron work, especially trading/player-card functionality. During validation, authentication worked but team restoration initially failed because the authenticated account could resolve more than one team relationship. The underlying team-discovery behavior was corrected rather than hard-coding Erie Tigers.

After team restoration worked, the playbook was partially recovered from historical data and sufficient current playbook data was restored for normal use. Recent standalone Gridiron improvements were then brought back into the recovery build, including optimized player-photo handling, photo removal/replacement, editable roster synchronization, parent-viewer egress reduction, and lazy-loaded/cached logo media.

The tested recovery build was then promoted to the normal GitHub Pages production root while `/recovery-test/` was preserved. A permanent known-good branch, `gridiron-known-good-2026-10-02`, was created so this state can be recovered without reconstructing history from conversation memory.

Later in the same work session, BleacherButtStats.com was made operational as the public landing page, branded support email was completed and verified, and the manual early-team onboarding email was structured so a customer request contains the information needed for backend account/team setup.

## When to Update This File

Update PROJECT_STATE.md when any of the following happens:

- A new production build is promoted.
- The known-good production branch/tag/commit changes.
- Production or staging URLs change.
- A major Gridiron, Hardcourt, or BBS feature reaches a meaningful checkpoint.
- Authentication/team/account architecture changes.
- A material Supabase schema, RPC, migration, storage, or data-flow change is introduced.
- Deployment/repository architecture changes.
- A production incident reveals a new guardrail or recovery requirement.
- The public website, onboarding, support-email, or subscription flow materially changes.

Do not clutter this ledger with every cosmetic tweak. It should remain a concise, trustworthy description of the state needed to safely continue development or recover production.