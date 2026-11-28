# Athleticism
A dependency-free, offline-first personal training PWA. No backend, tracking scripts, or embedded personal health readings. Records are stored in IndexedDB on each browser/device. Export JSON regularly. Imported original HTML tracker backups are supported. Never commit backups to a public repository.

## Deploy to GitHub Pages
1. Create a repository named `athleticism`, extract this archive, and push its contents (including `.github`) to `main`.
2. In Settings → Pages → Build and deployment, select GitHub Actions. Run the workflow `Test and deploy Pages` if needed.
3. Visit the URL reported by the deployment, normally `https://USERNAME.github.io/athleticism/`.
4. Open in iPhone Safari, tap Share → Add to Home Screen. Open the installed app online once before using offline. Set your program start date (Monday recommended) under More.

## Local development
Node 22 recommended. `npm test` and `npm run check` require no installation. Serve via `python3 -m http.server 8080` and visit `http://localhost:8080/`. Service workers require HTTPS or localhost. No build step.

## Usage
Today: date navigation, session checkboxes, expandable set logs, rest timer, daily measurements and notes. Plan: weekly calendar. Progress: metric charts, history and weekly export. More: program start, clinician-clearance gate, backups and reset. Set completion and session completion are separate. Actual aerobic and meditation minutes are entered manually. No direct Apple Health or Headspace API; share exported logs with ChatGPT for review. External video and Headspace links require connectivity.

## Maintenance and limits
Update the CACHE version in sw.js whenever deploying changed assets. Close all app windows and reopen to activate an updated worker. Historical logged days keep their plan snapshot. This release has a fixed plan; editable/versioned coaching prescriptions and device sync are future work. Browser storage can be evicted; JSON backup is essential. Never treat the app as medical clearance. No native HealthKit access. Timer display catches up after device sleep but is not a background alarm. Clinical clearance setting is local and never substitutes for medical review.

## V1.1 — Apple Health bridge
Deploy over V1.0 at the same HTTPS origin and path; the existing IndexedDB name/schema is unchanged. Export a backup before updating. Close all app tabs/windows and reopen online to activate the updated service worker. In More, choose Copy Health request for the week selected in Today, paste into ChatGPT, and import the resulting health JSON via Merge health JSON. This is a non-destructive merge, distinct from full backup restore. Manual values always win; the optional refresh checkbox updates only prior Apple Health values. Editing an imported metric manually changes its provenance to manual. No direct HealthKit integration. Apple exercise minutes and structured aerobic minutes remain separate. Only available readings should be imported. No health values are embedded in the source.

## V1.5 combined upgrade (V1.2–V1.5)
- Today: start guided workout for exercise-based sessions; enter actual sets, optional variation, weight and reps/seconds; checking a set starts 90-second rest. Use Previous/Next and Return to day; mark overall session complete separately. Technique links open YouTube search results, not reviewed videos. Existing animal-flow link is unchanged.
- Progress: exercise history, best completed set trend, weekly aerobic minutes and adherence; new mobility, easy-run pace/HR and recovery metrics in Daily log. Compare only matching loads, variants and units; pace and HR are manually entered. No automatic personal-record claims.
- Plan: staged pancake, handstand, rings and movement guidance; no automatic skill progression or clearance.
- More: Copy coaching request and import JSON adjustments for unique future days (next 14 days), with explicit confirmation. Only maintain/reduce/rest are supported; no autonomous increases or changes to medical clearance. Example (replace date with a future date): `{"type":"athleticism-adjustment","schema":1,"days":[{"date":"2026-12-02","action":"reduce","reason":"Recovery"}]}`. Existing completed days are protected. Readiness check-in is advisory, not medical screening.
- Existing IndexedDB name and schema retained; export backup before upgrading. New backups preserve exercise variations and adjustments. Apple Health import still separate. No cloud sync or photo uploads.
- Deployment: copy all files including coach.js and tests into existing repository, run npm run check and npm test, commit and push. Service worker cache version bumped; close all app windows and reopen online after deployment. iPhone/browser end-to-end testing not performed.

## V1.5.1 hotfix
Corrects version metadata and deploys all required JavaScript modules. CI verifies the staged deployment artifact and matching versions. Localhost service worker registration is disabled for development; use a fresh port to bypass older workers. Startup module failures show an error instead of indefinite Loading. Existing IndexedDB schema is unchanged. Run `npm run build && npm run test:artifact` before pushing.
