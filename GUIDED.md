# Guided A1 · Your first day in German class

## What the learner should be able to do

By the end, give a short introduction, understand a classmate's message and arrange a study session. The final independent prompt asks for a name, origin, current city, invitation and proposed time. Use invented details when practising. Learners can compare their own writing and speech with a model.

| Lesson | Observable task | Language focus |
|---|---|---|
| 1 | Greet someone and give your name | ich bin |
| 2 | Ask a classmate's name | Wie heißt du? |
| 3 | Ask and answer about origin | woher and aus |
| 4 | Distinguish residence from origin | wo and in |
| 5 | Describe languages and ask for slower speech | sprechen and sprichst |
| 6 | Ask a teacher to repeat a name | formal Sie |
| 7 | Ask for a pen or book | einen and ein |
| 8 | Suggest a study time | verb position and um |
| 9 | Invite a classmate for tea | verb-first questions with wir |
| 10 | Read and respond to an invitation | hast du and a short friendly message |

**Lesson target.** Aim for 10/12 unaided first attempts. Correct all twelve prompts and affirm both self-checks to finish. The 10/12 goal is a design target, not a validated proficiency threshold. Each newly corrected prompt awards one activity. An incorrect answer or requesting the English dictation cue prevents first-attempt credit. Replaying a lesson shows a separate score and preserves the original. Recording, private drafting and speech self-assessment do not contribute to the graded score.

**Retention target.** At the first return after a week, attempt all due entries without looking at the word list. Aim for four correct out of every five attempted. Compare successful recalls with the size of the starting queue. The module overview shows how many entries have a current successful review, which is different from immediate recognition. This goal is a pilot metric. No learner efficacy study has been run.

## Why these tasks

- The [Council of Europe descriptors](https://rm.coe.int/16808b1689) describe simple personal information and messages at A1. The module moves from a greeting to a classroom invitation.
- [Karpicke and Roediger](https://pubmed.ncbi.nlm.nih.gov/18276894/) tested foreign vocabulary recall. Repeated retrieval helped delayed performance. Three entries in each lesson require typed recall immediately, and all six later require production from English.
- [Kim and Webb](https://doi.org/10.1111/lang.12479) found benefits from spacing across 48 second-language experiments. The study does not prescribe these exact intervals. First correct entries return in one day, assisted entries in ten minutes. Successful reviews advance by 3, 7, 14, then 30 days. A miss resets the delay to ten minutes.
- [Duolingo's method](https://blog.duolingo.com/duolingo-teaching-method/) informed the short, goal-based lesson format. [Babbel's review model](https://support.babbel.com/hc/en-gb/articles/205600228-Vocab-workout-Review) informed performance-based scheduling. These are product descriptions, not independent evidence of effectiveness.

## Authoring and persistence

1. Use public/first-day.js as the content contract. Each block has a goal, six entries, a grammar model, a gap question, a dictation, a reading task, a sentence assembly task, a reply, a constrained writing prompt and an oral transfer task. Write alternatives that differ in meaning. Check that only one choice fits the context. Content is trusted, repository-authored text.
2. public/engine.js supplies the pure question builder, correction rules, scoring and recall clock. public/workshop.js owns rendering and a single active session. public/app.js connects the active module to routing, XP and sync. To add another module, assign a unique ID, select its content at the workshop entry point, and register its validation in public/store.js. The current six-entry, twelve-question layout is fixed.
3. Treat the module ID, lesson order, vocabulary order and prompt order as stable. Use a versioned ID or migrate saved records if changing those positions. The optional module property stores marks (-1 pending correction, 1 unaided, 2 corrected or assisted), a speaking checkbox flag, and vocabulary review levels and timestamps. Earlier backups remain valid. No database migration is required.
4. Grading ignores sentence punctuation and tolerates ss for ß but checks capitalization. Typed responses are constrained exercises. Free writing and audio are self-checked, never graded by exact match. The app does not send recordings or drafts to the progress database. It requests microphone permission only on a recording click, stops after 30 seconds and revokes the local media URL on exit. Spoken examples use the device speech service.
5. Run npm test, npm run build and python tests/guided.py. Check browser flows on a narrow viewport, with audio disabled and with microphone access denied. The simulated cloud test in tests/cloud.py requires the dummy configuration described in README.md.
