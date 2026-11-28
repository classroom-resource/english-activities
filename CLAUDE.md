# English activities: handover for Claude Code

This repo holds reusable English activities and resource makers for teachers at Broadland High Ormiston Academy and CNS (City of Norwich School). The first is a whole-class **interactive whiteboard** activity: a living graph (fortune line) of how characters change through a text. Others will follow, such as quotation banks, worksheet makers and Do now makers. Read this file before making any change.

## Where things live

- **GitHub organisation:** `classroom-resource`. Its repos:
  - `classroom-resource/english-activities` (this repo): https://classroom-resource.github.io/english-activities/
  - `classroom-resource/history-activities`: the History versions (including the original living graph). Not covered here, but keep the two living graphs' file format compatible.
  - `classroom-resource/computing-activities`: Simon's GCSE Computing practice pages. Not covered here.
- **Hosting:** GitHub Pages, deploying from the `main` branch, root folder. There is no build step, and a push to `main` is live about a minute later. `.nojekyll` must stay in the root.
- **Access:** if you can't push to `classroom-resource`, the Claude GitHub app is probably not installed on the organisation. Tell Simon; don't push anywhere else.

## What's in the repo

| Path | What it is |
|---|---|
| `index.html` | Home page: a card for every activity, with a Broadland and a CNS button. **Must be kept up to date** (see below). |
| `living-graph/index.html` | Living graph: reveal moments of a text one at a time, each with a quotation; score one or two characters from −5 to +5; build the graph together |
| `sentence-check/` | KS2 sentence check (pupil device activity): `index.html` for pupils, `teacher.html` for the class summary, `content.js` (all questions, practice, marking and writing analysis, shared by both pages) and `style.css` |
| `README.md` | Short public description of the site. Add each new activity to its list. |

## Kinds of activity

The users are **teachers**. Most pupils don't have devices, so anything pupils see is usually on the board or on paper (the exception is pupil device activities, below). Decide which kind a new activity is, and follow its rules as well as the "Every activity must have" rules below.

- **Board activities** (like the living graph): the teacher runs them at the front on the interactive whiteboard. Show one thing at a time, with big touch targets (at least 48px) and text readable from the back of the room (body at least 20pt equivalent; use `rem` sizes that scale with the screen, as the living graph does). Pupils respond on **mini whiteboards** or by talking, and the teacher records the class's answer. Support keyboard and clicker: Right/Left and Page Down/Page Up move between steps. Offer a handout for books where there is something to write or draw, and a **Copy picture** (PNG) of the result.
- **Print makers** (e.g. role-play cards, worksheets, evidence packs): the teacher fills in a form or editor on their own computer and gets **A4 pages to print**, with a live preview that matches the printout. Printouts are black on white, survive photocopying, use cut lines and numbering where cards are cut out, and never put text below 12pt. Printing works on GitHub Pages with `window.print()` and `@media print` styles.
- **Slide makers** (e.g. Do now makers): the teacher fills in content and gets slides for the board in each school's format: **CNS slides are 4:3** (the Humanities standardised format: Do now with date, three steps, Catch up now and +1 challenge); **Broadland slides are 16:9**. Show the slides in the page in present mode, and offer a picture of each slide to paste into PowerPoint. Only add a `.pptx` export if Simon asks.
- **Pupil device activities** (the sentence check): added November 2026 at Simon's request, for pupils who do have devices (KS2 / transition). Each pupil works alone through one question at a time, with 48px targets, text at least 18px, an optional **Read to me** (the browser's own speech, so nothing is sent anywhere) and work saved as it happens in localStorage, several pupils per device. At the end the pupil gets feedback and practice, and **hands in a results file** (`{"sentenceCheck": 1, "pupils": [ … ]}`) or a results code (`SC1:` + base64). A separate teacher page reads the files in the browser and shows what to teach next. This is the one exception to "files hold no pupil data": the pupil's own file is how their work reaches the teacher, as in Simon's computing pages.
- If an activity doesn't fit one kind, choose the closest and say which in its card description.

## Every activity must have

### 1. A Broadland / CNS switch

Every activity looks right for both schools. Copy the pattern from `living-graph/index.html`:

- A two-button switch (`Broadland` | `CNS`) at the top left of the control bar, with `aria-pressed`.
- It sets `data-school="bhoa"` or `"cns"` on `<html>`, and CSS variables change under `:root[data-school=cns]`.
- The URL hash picks the school: `#broadland` or `#cns`. The home page links use these, so each school can be sent its own link. Otherwise the last choice is remembered in localStorage.
- The handout and Copy picture follow the selected school.

| | Broadland High | CNS Humanities |
|---|---|---|
| Ground | `#f3f3f3` | `#f3f3f3` |
| Text | `#212121` | `#212121` |
| Accent / discs / buttons | green `#008741` | blue `#2e75b6` |
| Headings | deep green `#00642d` | navy `#1f4e79` |
| Cards / key boxes | pale green `#d9f3d0` | white cards with blue border; pale blue `#dce9f5` key boxes |
| Font | Aptos (fallback Segoe UI, Arial) | **Arial only** |
| Footer | green values bar over a lime `#8cc841` stripe | none |
| +1 challenge | text badge "+1" on deep green | the CNS +1 badge (base64 PNG `PLUS1` in `living-graph/index.html`; reuse it) |
| Mode-of-work wording | e.g. "Mini whiteboards: … Hover… 3, 2, 1… show now." | e.g. "Whole class: on mini whiteboards … Show when asked." |

Full rules: Claude artifacts "Accessible by Design" (Broadland) and "Accessible by Design (CNS Humanities)". If you can't open them, the table above and the rules below are enough.

### 2. Accessible by Design

- Dark text on a pale ground; nothing that relies on colour alone (add a word, shape, position or icon).
- Text contrast at least 4.5:1; icons and borders at least 3:1.
- Sentence case everywhere. Emphasise with **bold** only: no italics, underlining or capitals.
- Short, numbered instructions; one action per step. Titles name the learning (the question about the text).
- No decoration: no emoji, clip art, gradients, shadows or animation for its own sake. One purposeful motion at most, switched off under `prefers-reduced-motion`.
- Handouts print black on white, A4, Arial or Aptos at 12pt or more, and must survive photocopying.
- Light and dark colour schemes both readable.

### 3. Save and load for teachers

Teachers build activities in the page's editor and keep them as files in their own OneDrive. Every activity has a **Save or load** dialog with:

- **Download this activity** and **Download all my activities**: JSON files named from the title, e.g. `Living graph - <title>.json`.
- **Import** (`<input type="file" accept=".json" multiple>`): reads one or many files, skips activities already present (same title and events), and never overwrites a teacher's existing work.
- A **share code** fallback (base64 of the JSON) for computers that block downloads.
- Downloads work on GitHub Pages through a `blob:` link. Keep the existing `window.claude?.use?.('downloads')` branch too, so the page still works if it is published as a Claude artifact.
- **File format:** an envelope naming the activity type and version, e.g. the living graph's `{"livingGraph": 1, "activities": [ … ]}` (the English living graph adds `axis`, `lines`, `quote`, `quote2` and `model2`, which the History version ignores). A new activity type gets its own key, e.g. `{"causationWeb": 1, … }`. Imports check the key and reject other files with a clear message. Clean every imported value (strings to strings, numbers clamped) and never insert it as HTML: use `textContent` or escape it.
- Files hold the activity and the model answer, **not** class or pupil data. Class progress stays in the browser's localStorage only.
- Each activity uses its own localStorage key, e.g. `english-living-graph-v1`. Bump the version only with a migration.
- **No data leaves the browser:** no analytics, no forms, no network requests.

### 4. Accuracy of texts and quotations

- **Quotations must be exact.** Only use a quotation you are certain of, word for word, and attribute it to the right character and act, stave or chapter. If you are not sure, leave the quotation field empty for the teacher to fill in. Never paraphrase inside quotation marks.
- Use the set texts taught at GCSE (for example *An Inspector Calls*, *A Christmas Carol*, *Macbeth*, *Jekyll and Hyde*, *Blood Brothers*) and KS3 class readers. Ask Simon which exam board and texts a school uses before building board-specific features.
- Model answers are one reasonable reading, never the only one; say so ("Readers disagree" or "Do you agree?").

### 5. Simon's teaching approach

Where it fits, build in: close comparisons (two characters, or a character at two moments, and where the comparison breaks down), flagged misconceptions, and evidence for every judgement: in English that means a quotation.

## Sentence check (KS2): how it works

- **Content is data, in `sentence-check/content.js`.** `STRANDS` (seven skills, each with pupil wording, a key idea, an example and three teacher moves), `TAGS` (misconceptions, each with a teacher label and a pupil tip), `DIAG` (the 27 questions), `WRITING` (the writing task) and `PRACTICE` (a set per strand). Question types: `judge` (correct / needs fixing, with `fix` showing the corrected sentence), `choice` (every wrong option has a `tag`), `stops` (tap the gaps where full stops go; `ans` lists the word indexes a stop follows) and `write` (practice only; `check(text)` returns a message or null, and `model` must pass its own check).
- **Changing questions:** question ids are stored in pupils' files, so never reuse an id for a different question; add new ids instead. Keep the right answer in a different position from question to question. `say: "strip"` reads a sentence aloud without its punctuation, and `say: "prompt"` reads only the instruction, so the voice never gives away a punctuation answer.
- **Scoring:** a strand is secure at 75% or more, developing at 50–74%, focus below 50%. The boundary strand splits into **spot** (b1–b3) and **fix** (b4–b6) so the teacher can see who can't hear a run-on and who can't mend one. The writing is analysed by simple rules (`analyseWriting`): "and then" count, sentences over 25 words or with three ands, and possible comma splices. These are prompts for the teacher, never marks.
- **Testing:** serve the folder (e.g. `python -m http.server`), and in the page's console check that every `write` model passes its `check` and every wrong option has a known tag.

## Rule: keep the home page cards up to date

**Whenever you add, rename, move or remove an activity, update `index.html` (and the list in `README.md`) in the same commit.** A page with no card is invisible to teachers, and a broken link looks unprofessional.

Each activity lives in its own folder with an `index.html`, and gets one card on the home page:

```html
<section class="card">
  <svg …>a small, simple picture of the activity</svg>
  <div>
    <h2>Living graph</h2>
    <p>One or two sentences: what the teacher or class does with it, and what the teacher gets (a board activity, printable cards, slides…).</p>
    <div class="links"><a class="btn bh" href="living-graph/#broadland">Broadland style</a><a class="btn cns" href="living-graph/#cns">CNS style</a></div>
  </div>
</section>
```

- Both buttons, always, with relative links ending `/#broadland` and `/#cns`.
- Keep the home page's look; add cards only, in a sensible order.
- The footer sentence must stay true (activities save in the browser; Save or load keeps files in OneDrive).

## Definition of done

1. The activity works in **both** school styles, in light and dark mode, with no console errors, on the screens its kind is used on: a 1920×1080 board for board activities and slide makers, and a laptop screen for print makers. The page shouldn't break on a phone either.
2. Download an activity, import the file again, and confirm it comes back intact. Check that the share code also works.
3. Whatever it produces comes out right: printouts are clean on A4 (test on GitHub Pages, since the Claude viewer blocks printing), slides fit their 4:3 or 16:9 frame with no text below the school's minimum, and Copy picture gives a readable PNG.
4. `index.html` has a card with both links, `README.md` lists the activity, and **every** home page link opens a real page.
5. Commit with a clear message and push to `main`. About a minute later, open the live home page and both style links, and check they load.
6. Give Simon the two live links.
