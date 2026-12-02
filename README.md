# สมุดติว DST ปี 2

Static study website served by GitHub Pages from `main` at the repository root. The app uses the existing `index.html` hash router, Markdown chapter files in `content/`, and per-subject quiz JSON in `content/quiz/`. There is no package installation or build step.

## Preview and checks

Run `python -m http.server 8765 --bind 127.0.0.1`, then open `http://127.0.0.1:8765/#web-review`.

Run `node --test tests/itds241.test.cjs` to check the supplied lecture catalog, theory question integrity, literal code text, and JavaScript syntax.

## ITDS241 theory review

Start at `#web-review`, or use the ITDS241 card on the home page and subject page. The review covers 12 supplied lecture files: L1–6 and L9–14, 833 PDF pages, 45 topics and 135 recall question/answer pairs. L7–8 were not supplied; actual exam coverage is unknown. Study priorities and practice durations are study advice, not predictions of exam coverage or timing.

New L1–6 and L14 notes use the existing detailed/quick reader. L9–13 keep their earlier notes and append source-linked recall checks. The theory pool at `#exam:web-theory` contains 135 three-choice questions adapted from the supplied recall pairs. Alternative answers come from other questions in the same topic; feedback explains the distinction and cites the source PDF page range. These are revision exercises, not actual exam questions.

Choose 20 or 70 questions in the existing exam UI. Theory practice starts with answers hidden until submission; the learner may explicitly switch on immediate feedback. Existing question array entries retain their original order so saved wrong-answer keys keep referring to the same questions.

Only rewritten notes, source filenames and PDF page references are included. Original lecture PDFs and slide images are not distributed.
