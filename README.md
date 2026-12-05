# สมุดติว DST ปี 2

Static study website served by GitHub Pages from `main` at the repository root. The app uses the `index.html` hash router, Markdown chapter files in `content/`, diagram assets in `assets/`, and per-subject quiz JSON in `content/quiz/`. There is no package installation or build step.

## Preview and checks

- Run `python -m http.server 8765 --bind 127.0.0.1`, then open `http://127.0.0.1:8765/`.
- Run `node --test tests/itds241.test.cjs` to check the supplied lecture catalog, theory question integrity, literal code text, and inline JavaScript syntax.

## Key features in `index.html`

- **Reader & Study UX:** Detailed/quick mode tabs, chapter progress tracking, distraction-free **Focus Mode (`🎯 โหมดโฟกัส`)**, and a **Click-to-Zoom Lightbox** on every image, Mermaid diagram, and SVG inside chapters.
- **Home Quick-Access Hub & Collapsible Sidebar:** Direct shortcuts to interactive labs and exam prep tools, with subject/chapter labels and collapsible tool groups.

## ITDS261 & ITDS262 Software Engineering Final (40%)

- **9 Separate Final Chapters (`#se-f1` – `#se-f9`):**
  - **Part 1 Theory (15 pts):** `se-f1` UI Design · `se-f2` Design Architecture & Principles · `se-f3` Implementation & Code Review · `se-f4` Version Control System · `se-f5` Testing & Usability · `se-f6` Agentic Software Engineering (each with Thai translations in parentheses for English technical terms).
  - **Part 2 Written (25 pts):** `se-f7` Detailed DFD · `se-f8` ECP & BVA (7-Point BVA + 5-column Lab 12 table) · `se-f9` White-box Path Analysis.
- **Practice Quizzes:** 10 questions per chapter (90 questions total) in `content/quiz/se.json`.
- **Interactive Tools:**
  - `#se-a4` — Printable 1-page **A4 Cheat Sheet** (`window.print()`).
  - `#dfdlab` — **DFD Practice (Level 0 → Level 1 → Level 2)** with 3 scenarios (Zoo Ticketing, Online Food Ordering, Hospital Appointment), random switcher, hidden-by-default solutions, and zoom/pan viewer.
  - `#utest` / `#utest:lab12` / `#bvalearn:lab12` — Interactive **BVA Table** fill-in & step-by-step guide.
  - `#wblab` — Interactive **White-box Path Analysis** table.
  - `#dfderr` — Random **DFD Error Detection** practice.

## ITDS241 theory review

Start at `#web-review`, or use the ITDS241 card on the home page and subject page. The review covers 12 supplied lecture files: L1–6 and L9–14, 833 PDF pages, 45 topics and 135 recall question/answer pairs. L7–8 were not supplied; actual exam coverage is unknown. Study priorities and practice durations are study advice, not predictions of exam coverage or timing.

New L1–6 and L14 notes use the existing detailed/quick reader. L9–13 keep their earlier notes and append source-linked recall checks. The theory pool at `#exam:web-theory` contains 135 three-choice questions adapted from the supplied recall pairs. Alternative answers come from other questions in the same topic; feedback explains the distinction and cites the source PDF page range. These are revision exercises, not actual exam questions.

Choose 20 or 70 questions in the existing exam UI. Theory practice starts with answers hidden until submission; the learner may explicitly switch on immediate feedback. Existing question array entries retain their original order so saved wrong-answer keys keep referring to the same questions.

Only rewritten notes, source filenames and PDF page references are included. Original lecture PDFs and slide images are not distributed.
