# Lerneinheit „Fehlerfortpflanzung“

A short, optional unit on Gaussian error propagation for all experiments of the Grundpraktikum zur Experimentalphysik I, Georg-August-Universität Göttingen. Four pages, open in any order: which σ belongs to a value, one quantity (the slope), several quantities (why quadratic), powers with an example and four typical traps.

The learning modules link to it from their Messstrategie and their glossary; it opens in a new tab at `/fehler/`.

**Not released** (2026-12-23): not on the portal's landing pages; reachable at `/fehler/` and through `login/?next=fehler`.

This README says how to run, deploy and extend the unit. **Why** it is built the way it is is in [design_notes.md](design_notes.md). The plan: `../interapt-portal/roadmaps/fehlerfortpflanzung.md`. The frame is copied from the [diffusion module](../interapt-diffusion-module/); login, API and database are the portal's (`../interapt-portal/`).


## Structure

```
.github/workflows/deploy.yml        build + SFTP deploy to /fehler/ on push to master
tools/make_figures.py               generates page 1's figure
frontend/src/
    styles*.css                     global styles and the designs (shared with the modules)
    app/
        app.routes.ts
        core/services/              tracking, session, marks, glossary views (shared with the modules)
        shared/
            error-sim/              the simulation: model, presets, drawing, component
            evaluation/             the question types: single and multiple choice, number
            nav-bar/segments.ts     the four pages: nav, start page and the marks' labels read this list
        features/
            home/                   start page
            learning_features/      f1-sigma … f4-powers; learning-page.ts: what every page does
            glossary/               the list of terms; their texts: glossary_features/glossary-entry.ts
```


## Running locally

Node.js 22 or newer; for saving progress the portal, set up as its README says.

```bash
cd frontend
npm install
npx ng serve            # port 4206, where the login page and the modules' links send students
```

- `http://localhost:4206`: the unit directly; without a login as a guest
- `http://localhost:8000/login/?next=fehler`: through the login (`fehler` must be under `modules` in the portal's `api/config.php`)

Tests: `npx ng test --watch=false`. Figure: `python3 tools/make_figures.py frontend/src/assets/images`.


## Deploying

Pushing to `master` runs `.github/workflows/deploy.yml`: build with base href `/fehler/`, a production `.htaccess`, and an SFTP mirror to `SFTP_REMOTE_DIR`. The repository needs a remote and the same five secrets as the modules (`SFTP_HOST`, `SFTP_PORT`, `SFTP_USER`, `SFTP_PASS`, `SFTP_REMOTE_DIR`). `SFTP_REMOTE_DIR` must point at the `fehler/` directory: the mirror deletes everything there that isn't part of the build.

**Deploy the unit before any module that links to it**, or the modules' button opens an error page. Tracking on the server needs `'fehler'` under `modules` in the server's `api/config.php`.


## Extending

- **A question:** define it in the page's `<page>-questions.ts` and add one line to the template: `<app-question [questionId]="q.questionN.questionId" [def]="q.questionN" />`. IDs start with the page's name and are stored in the database: choose them once.
- **A text:** a string in `<page>-content.ts`, shown once in the template. Every number a text quotes comes from `error-model.ts` or is checked in `error-model.spec.ts`.
- **A glossary term:** a class in `glossary-entry.ts`, an entry in `glossary-terms.ts`, and at least one link in the text.

The specs check that templates, questions, texts and glossary agree. German, formal „Sie“; the script's words and symbols (**Fehler**, not „Unsicherheit“; σ_x).
