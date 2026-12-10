# SecAiStudyBuddy (CompTIA SecAI+ CY0-001)

This course runs on the shared course engine in `H:\COURSES\CompTIA\CourseTemplate` (see `CourseTemplate/docs/TEMPLATE.md`
and `H:\COURSES\CompTIA\UNIFY_COURSES_PLAN.md`). Take later template versions with
`cd ../CourseTemplate && node scripts/sync-template.js ../SecAiStudyBuddy --apply`.

Rules for this folder:
- Never commit or deploy `materials/` or `content/private/`.
- Practice questions from a set the owner provides are a "provided question set". Never call it a "question dump".
- Never edit engine files here; the list is in `CourseTemplate/scripts/template-lib.js`. Course-owned: `course.config.js`,
  `content/src/`, `content/study-spa/quiz_data_full.js`, `tests/course/`.

## Status (2026-12-10)

- **Content written** (original text, not copied from any book or deck) from the official
  `CompTIA SecAI+ CY0-001 Exam Objectives (4.0).pdf`. The 8 chapters follow the owner's 8 course module decks
  (`COMPTIA TRAINING\SecAI+\PowerPoints`), used as an outline only:

  | Chapter | Domain | Objectives |
  |---|---|---|
  | ch1 AI in Cybersecurity | 1.0 | 1.1 |
  | ch2 Security and the AI Life Cycle | 1.0 | 1.2, 1.3 |
  | ch3 AI Threats and Attacks | 2.0 | 2.1, 2.6 |
  | ch4 AI Security Controls | 2.0 | 2.2, 2.3, 2.4 |
  | ch5 AI Monitoring and Auditing | 2.0 | 2.5 |
  | ch6 AI-Enhanced Attacks | 3.0 | 3.2 |
  | ch7 Enabling Security with AI | 3.0 | 3.1, 3.3 |
  | ch8 AI Governance, Risk, and Compliance | 4.0 | 4.1, 4.2, 4.3 |

- 46 topics, 24 scenarios, 16 labs, 77 flashcards, 40 chapter-quiz items, 60 original practice questions (each with a
  note per wrong option), 63 acronyms from the official acronym list, terminology built from the flashcards.
- Exam facts (objectives PDF): up to 60 questions, 60 minutes, 600 on 100-900 (`passPct: 63`).
- The Data+ leftovers were removed: lessons/notebooks/images, `webapp/`, `lab-orchestrator/`, Vercel files and old docs.
  The owner's pending edits were committed first (tag `pre-template`). `db/studybuddy.db-shm/-wal` are no longer tracked.
  An untracked `webapp/node_modules` folder may remain on disk; it is ignored and can be deleted.
- Tests (cloud container): all pass except skips. Browser check: no JS errors.

## Open items

- **No provided question set yet.** The Library has no CY0-001 folder and the SecAI+ training folder's `Q&A` folder is empty.
  When a set arrives, add it as `content/study-spa/quiz_data_full.js` (nums 1000+), mapped to the 4 domains.
- **Performance-based items:** none yet. Add `type: 'dropdown' | 'match' | 'order' | 'sim'` items (for example matching
  attacks to compensating controls, ordering the AI life cycle).
- **Review:** have a subject-matter expert read each chapter; content was written from the objectives, not from a book.
- **Deploy:** `main` publishes GitHub Pages at the domain in `CNAME`. The port is on branch `coursetemplate-port`.
