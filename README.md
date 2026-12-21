# Deutsch Meister

German A1 practice with 200 words, 20 grammar rules, 40 exercises, daily challenges, weekly reports and spaced review.

## Run locally
Use Node 24, npm and Python 3. Run `npm ci`, `npm test`, then `npm start` and open http://localhost:8080. The build generates public/config.js. A missing cloud configuration selects guest mode. Never commit generated files or credentials.

## Tests
The Node tests cover the course, scheduling, updates from previous backups, badges and a local PostgreSQL simulation of the access policies. For browser tests run `npm run build`, install Python Playwright and its Chromium browser, then run `python tests/audit.py` and `python tests/complete.py`. Tests use temporary profiles. The GitHub workflow runs on pushes and pull requests.

## Deployment
Use the repository root and vercel.json. Production uses main. Use feature branches for preview deployments. Leave preview variables empty for guest-only testing or configure a separate test database. Keep the same production domain to preserve guest data.

## Optional accounts
1. Apply supabase/progress.sql once in a dedicated Supabase project. This creates one private row per authenticated user, including notes, profile and progress. Guest records remain in the browser.
2. Set the Supabase site URL and allowed redirect URL to the exact production origin with a trailing slash. Enable email signups and configure SMTP for public mail. For Google, configure the provider in Supabase with its callback URI in Google Cloud, then set GOOGLE_ENABLED=true.
3. Set SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY in the production environment. Use the sb_publishable_ key only. Redeploy.
4. Create an account in Settings, confirm the email and sign in with your password. A new account can copy guest progress with confirmation. An existing account loads its own record. Guest progress remains separate. Logout after sync on shared computers.
5. Updates sync after edits and periodically. Simultaneous changes pause uploads. Export a backup before choosing either version in Settings. Restore replaces the current profile. Keep backups private.

## Learning records
The dashboard uses local calendar dates. Cards rated Good or higher count as learned. Only flashcard ratings set review intervals. A missed word stays in targeted practice until recalled correctly. History keeps the most recent 1,200 attempts. Quiz accuracy excludes self-rated flashcards. The course uses positional IDs, so migrate existing progress before reordering entries.

For the simulated account test, build with `SUPABASE_URL=https://test.supabase.co SUPABASE_PUBLISHABLE_KEY=sb_publishable_test npm run build`, then run `python tests/cloud.py`. The test intercepts the dummy service in two browser profiles. Rebuild without these test variables afterwards.

For password recovery, also allow the exact redirect URL `https://deutsch-meister-virid.vercel.app/?recover=1` in Supabase Auth. Open recovery links in the browser that requested them. Pending changes are kept under the signed-in user ID on this device if you explicitly choose to sign out before syncing.

## Real-life German

Open Course → Real-life German for 15 practical modules. Each has a worked example, two short situations and a written checkpoint. Try each reply aloud before selecting it. Listen first hides the German cue, and Show German restores it when speech synthesis is unavailable. Speaking prompts are for self-practice. The checkpoint checks recall of specific phrases, not general proficiency.

The original unit IDs, word bank and grammar history are unchanged. Append new situations in public/scenes.js without renumbering existing ones. The optional real and checks fields in the progress JSON store lesson steps, scheduling and completed checkpoints. Missed situations return after ten minutes. Clean completions schedule reviews after one, three, seven and then 21 days. These intervals are design choices. Run npm test and python tests/real.py for content and browser checks.

The design draws on the [CEFR Companion Volume](https://rm.coe.int/common-european-framework-of-reference-for-languages-learning-teaching/16809ea0d4), [Goethe A1 tasks](https://www.goethe.de/ins/in/en/m/spr/prf/gzsd1.cfm) and [Kim and Webb on spaced practice](https://doi.org/10.1111/lang.12479). The scenarios are original practice material and are not official exam questions.

## Guided lessons

See [the guided A1 design and authoring notes](GUIDED.md) for learning outcomes, research, review intervals and the lesson engine.
