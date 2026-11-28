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
