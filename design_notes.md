# Design notes: Lerneinheit „Fehlerfortpflanzung“

The decisions behind the unit and their reasons, for anyone (or any Claude session) who extends it. **How to** run and deploy it is in `README.md`. The plan it follows is `../interapt-portal/roadmaps/fehlerfortpflanzung.md`.

Built with Claude for Carlo (physics education group, Göttingen), 2026-12-23, from a copy of the diffusion module's files (not its history).


## 1 Status (2026-12-23)

Phases 1–3 of the plan are built: 4 pages, 12 retryable questions (10 choice, 2 number), 3 simulations, 9 glossary terms, one figure. The blocks, offers and glossary entries in Gas, Diffusion and Trägheitsmoment (phase 6) are written too. Tested locally: unit tests; headless Chrome in all five designs, CVC dark and at 375 px; the way from each module to the unit as a guest and logged in, with the tracking in a local MySQL.

**Not done:** Carlo's review of screenshots, texts and questions; the comparison with the GdE course (section 6); the remote repository and the deploy; the landing pages (at release); Präzession (after the running cohort's t2 survey).


## 2 Decisions

From the plan (Carlo, 2026-12-23):

| Decision | Why |
|---|---|
| **A unit of its own at `/fehler/`**, not a chapter per module | One text to maintain; students do it once, whichever modules they use. |
| **Opened in a new tab** from the modules | The crucial point: the module stays open where the student left it. |
| **In the modules it looks like the offer of an optional simulation** (`.optional-offer`) | Students already know that look as „optional“. |
| **Every page is open from the start** | Students come back for one formula. |
| **No strands, tests, Abschluss or effort rating** | The unit is there to help, not for the study. |
| **No link from Pohl; Präzession after the cohort's t2** | Pohl is built differently; Präzession's material shouldn't change within a cohort. |
| **Page 4's four traps in fold-out boxes** (Carlo, 2026-12-23) | The page was almost twice as long as the others. A fifth page would cost compactness, sub-pages the rule of one route per page. The titles name the traps, so a closed box still says what is in it; a tick shows that its question is solved (CSS only, `learning-page.css`). The example stays open: the question, the simulation and the text after it use its numbers. |
| **The subheadline as the headline of a part within page 4** | `.page-subheadline` names the sub-pages in the modules, so it already means „a new part“; an `h2` in the running text has no precedent there. |
| **Notation of the script, chapter I** | Fehler, σ_x, Fehlerfortpflanzungsgesetz. |
| **The script's equation numbers only in the glossary** (Carlo, 2026-12-23) | A new edition may renumber them. The pages show the formula or link to its glossary entry; the entry's last line names the number with its edition („Im Skript (2025/26): Gl. I.6“, `SCRIPT_EDITION` in `glossary-entry.ts`). For a new edition, check these six lines. The modules (Gas, Diffusion, Trägheitsmoment) name no numbers at all. `script-references.spec.ts` checks it. |

Made while building, for Carlo to confirm:

| Decision | Why |
|---|---|
| **No gates on „Weiter“** | In the modules a simulation gates the page's „Weiter“. With every page open in the nav, a gate would only be in the way. |
| **No resuming at the last page** | The modules send a returning student to their last page. Here the start page is where one chooses the page one needs. Answers and marks are still restored. |
| **One route per page, no `?page=`** | Four routes are simpler than one with sub-pages, and `page_visits` reads directly. |
| **The number questions carry their reference** (`NumericQuestion.reference`) | In the modules the page supplies it at run time; here it is a fixed number. |
| **Glossary entries share one component file** | Nine short texts of the same shape; the modules' four files per term would be 36 files. |
| **Marks have no „Im Text ansehen“** | It served the Abschluss's „Offene Stellen“, which this unit doesn't have; so no report registry either. |


## 3 Pages

| Route | Page | Simulation | Questions |
|---|---|---|---|
| `f1-sigma` | Welches σ setze ich ein? | figure | s or s/√n; ten oscillations (number); sources |
| `f2-slope` | Eine Messgröße | `sim-slope` | prediction at x = 1 and 3; σ of ln x |
| `f3-several` | Mehrere Messgrößen | `sim-scatter` | prediction for the rectangle; a difference |
| `f4-powers` | Potenzen, Beispiel und Fallen | `sim-budget` | which error to halve; the four traps (the first a number) |

Each prediction stands before the simulation that answers it (tested). The worked example (g from a pendulum) is no experiment's Auswertung, and all data are invented: no lab data, no typical lab errors.

Left out on purpose: the t-factor (the script's 1σ rule is enough), correlated errors beyond the warning, how regression and the weighted mean work (the gas module has glossary terms for both).


## 4 Simulation (`shared/error-sim/`)

- `error-model.ts`: pure functions. The pictures, the texts' numbers and the questions use the same ones. The spec checks the law against numerical derivatives and against 10 000 drawn samples, the power rule against the law, and every number the pages quote.
- `sim-presets.ts`: one entry per simulation, at most three controls, no helper switches.
- `error-draw.ts`: one function per view. **Colour means quantity**: x uni-blau-2, y uni-blau-3, the result jura-rot, on every page, slider and figure; each coloured bar has a label too.
- `error-sim.ts`: the component. Nothing runs on its own, so there is no clock and no Pause: each picture follows from the sliders.
- **The bar of x̄ is drawn** (CSS in the panel, a line in the canvas), not typed: many fonts misplace the combining character U+0304.
- `sim-slope` shows two intervals on the f axis: over the tangent (red, what the law gives) and over the curve (grey). For x² their widths are equal by coincidence; what differs is the symmetry about f(x̄), so the panel gives the curve's two sides separately.
- `sim-scatter` draws with a seeded generator, so tests and screenshots repeat; the same draws are rescaled while a slider moves, so the cloud doesn't flicker.


## 5 Shared files

Same as in the modules, to be kept in sync (list: Pohl's `design_notes.md`, section 8). Different here:

- `nav-bar`: four routes, all open, no Abschluss; the current page is a signal.
- `summary.service.ts`: only `pageLabel` and `markGroups`, for the marks overlay.
- `effort-units.ts`: empty, which keeps `effort-rating.ts` and `data-export.ts` unchanged; the dialog is removed.
- `mark-anchor.ts`: `MARK_EXCLUDE` names `app-error-sim`. `marks-dialog.component.html`: the empty texts don't mention the Lernpfad.
- `session.ts`: `loginUrl()` checks for `localhost` instead of port 4200, so logging in from inside the unit works locally. Carried over to all modules on 2026-12-23.

Removed: the Abschluss, the HTML report, the report registry, `mark-context`, `unclear-review`, `sim-gate`, the labelling, image and drag-and-drop questions, `/dev/sims`.

The modules' side of the link is `core/services/error-unit.ts`, the same file in each.


## 6 Open

- **O1: what the GdE course teaches.** Students meet error calculation there first: compare notation and rules before the texts are final.
- **Review** of texts, questions and screenshots (Carlo, tutors). The plan's last criterion, that someone new to the unit can calculate σ_κ from Gl. 6.15 afterwards, needs a real reader.
- **Analysis:** leave `fehler` out in `../interapt-analysis/helpers/engagement.py` (one filter), or the unit appears there as a module of its own.
- Not tried: real touch devices, screen readers.
