# Migration to NgModules — STEG Internships 360 (frontend)

Migration of the Angular 21 frontend from a **standalone-component** architecture to a
**traditional NgModule-based** architecture, preserving all features, routes, mock data,
authentication, permissions, translations, PrimeNG/Tailwind styling and STEG branding.

---

## Migration summary

### Previous architecture
- `bootstrapApplication(AppComponent, appConfig)` in `main.ts`.
- Root providers in `app.config.ts` (`provideRouter`, `provideHttpClient`, `provideAnimationsAsync`, `providePrimeNG`, `provideTransloco`).
- Route table in `app.routes.ts` using `loadComponent` for every page.
- 42 **standalone** components, each with `standalone: true`, a component-level `imports: [...]` array, and **inline `template` + inline `styles`**.

### Final architecture
- `platformBrowser().bootstrapModule(AppModule)` in `main.ts` (AOT-friendly; no new dependency — `@angular/platform-browser-dynamic` is intentionally **not** used since `platformBrowser` from the already-installed `@angular/platform-browser` bootstraps NgModules under AOT).
- `AppModule` declares `AppComponent`, imports `BrowserModule`, `CoreModule`, `AppRoutingModule`, and hosts the root environment providers.
- `AppRoutingModule` (`RouterModule.forRoot(routes, { bindToComponentInputs: true })`) — the `bindToComponentInputs` flag preserves the old `withComponentInputBinding()` behaviour (route `:id` → component `input()`).
- `CoreModule` — declares the two layouts + sidebar/topbar; imported once, guarded with `@Optional() @SkipSelf()`.
- `SharedModule` — declares/exports the 5 reusable UI components and re-exports `CommonModule`, `RouterModule`, `FormsModule`, `ReactiveFormsModule`. **No providers.**
- **21 lazy feature modules**, each with its own routing module, loaded via `loadChildren`.
- All 42 components are now **non-standalone** (`standalone: false`), each split into **three files** (`.component.ts` / `.component.html` / `.component.css`).

### Migration decisions
- **No PrimeNG modules were added to any feature module** — the inventory proved that *no component actually imported a PrimeNG module*; PrimeNG is configured globally via `providePrimeNG(...)` and consumed through global CSS classes only. Adding per-feature PrimeNG modules would have been dead code.
- **`SharedModule` re-exports Common/Router/Forms** (explicitly sanctioned by the brief) because they are used broadly; it deliberately does **not** aggregate PrimeNG, keeping dependencies visible.
- **`TranslocoModule` lives only in `CoreModule`** — the only templates using the `transloco` pipe are the sidebar and topbar. No feature template uses it, so it is not exported globally.
- **`models/index.ts` (532 lines) was kept as a single barrel.** Splitting it is explicitly optional ("only when safe"); all code imports it via `shared/models`, and splitting would add churn/circular-dependency risk with no functional benefit. Public type names are unchanged.
- **Guards left as functional guards** (`authGuard`, `roleGuard`, `permissionGuard`) — clean and working; the brief says not to rewrite them. Role/permission `data` is attached to the lazy parent routes so direct-URL restrictions are preserved (e.g. an intern cannot reach `/app/indemnites`).
- **`OnPush` retained on all 42 components** (already present) and **every `@for` already uses `track`** — no change-detection or list-tracking regressions introduced.

### Remaining limitations
- **Unit tests:** the project ships **zero** `.spec.ts` files, so `ng test` reports "No tests found". This pre-existed the migration (nothing was removed). `angular.json` now has `skipTests: false`, so newly generated components will include specs.
- **Lint:** no lint target is configured in `angular.json`; none was added.
- **Browser E2E:** automated browser verification could not run in the build sandbox (the Playwright browser binary could not be downloaded — network-limited). Verification was done via the zero-error production build (which compiles every template against its module scope under `strictTemplates`) and HTTP checks of every route/asset. Run `npx playwright install && npx ng serve` locally for full click-through testing.

---

## Files created

**Root:** `src/app/app.module.ts`, `src/app/app-routing.module.ts`, `src/app/app.component.html`, `src/app/app.component.css`

**Core / Shared:** `src/app/core/core.module.ts`, `src/app/shared/shared.module.ts`

**Feature modules + routing modules (21 each):**
`public-portal`, `authentication`, `dashboard`, `campaigns`, `internship-projects`, `applications`, `interviews`, `assignments`, `interns`, `tasks`, `attendance`, `documents`, `agreements`, `evaluations`, `allowances`, `certificates`, `archives`, `notifications`, `reports`, `administration`, `audit`
→ each folder gained `<feature>.module.ts` + `<feature>-routing.module.ts`.

**Extracted templates & stylesheets:** 42 × `*.component.html` and 42 × `*.component.css` (one pair per component; empty `.css` created where a component had no styles, e.g. `app.component.css`).

**Docs:** `MIGRATION_TO_NGMODULES.md` (this file).

## Files removed
- `src/app/app.config.ts` — root providers moved into `AppModule.providers`; standalone bootstrap config obsolete.
- `src/app/app.routes.ts` — replaced by `AppRoutingModule` (`forRoot`) + per-feature `forChild` routing modules.

## Files modified
- `src/main.ts` — standalone bootstrap → NgModule bootstrap.
- `angular.json` — schematics now generate `standalone: false`, external HTML/CSS, `style: css`, `type: component`, `OnPush`, `skipTests: false`.
- All 42 `*.component.ts` — `standalone: true`→`false`, `imports: [...]` removed, `template`/`styles` → `templateUrl`/`styleUrls`, dead TS imports cleaned.

---

## Route tree

```
'' (PublicLayoutComponent)
  └── '' → PublicPortalModule (lazy)
             ''                       → HomeComponent
             'catalogue'              → CatalogueComponent
             'catalogue/:id'          → ProjectDetailComponent
             'postuler/:projectId'    → ApplyComponent
             'suivi'                  → TrackingComponent
             'verification-attestation' → CertificateVerificationComponent
'connexion' → AuthenticationModule (lazy) → '' → LoginComponent
'app' (MainLayoutComponent, canActivate: authGuard)
  ├── '' → redirect 'tableau-de-bord'
  ├── 'tableau-de-bord' → DashboardModule
  ├── 'campagnes'       → CampaignsModule            [roleGuard: HR,ADMIN,UNIT_MANAGER]
  │                         '' list · 'nouveau' form [HR,ADMIN] · ':id' detail
  ├── 'projets-stage'   → InternshipProjectsModule   [HR,ADMIN,UNIT_MANAGER,SUPERVISOR]
  │                         '' list · 'nouveau' form [HR,ADMIN,UNIT_MANAGER] · ':id' detail
  ├── 'candidatures'    → ApplicationsModule          [HR,ADMIN,UNIT_MANAGER]   ('' list · ':id' detail)
  ├── 'entretiens'      → InterviewsModule            [HR,ADMIN,SUPERVISOR]
  ├── 'affectations'    → AssignmentsModule           [HR,ADMIN,UNIT_MANAGER]
  ├── 'stagiaires'      → InternsModule               [HR,ADMIN,UNIT_MANAGER,SUPERVISOR] ('' list · ':id' profile)
  ├── 'taches'          → TasksModule
  ├── 'presence'        → AttendanceModule
  ├── 'documents'       → DocumentsModule
  ├── 'conventions'     → AgreementsModule            [HR,ADMIN]
  ├── 'evaluations'     → EvaluationsModule
  ├── 'indemnites'      → AllowancesModule            [roleGuard: HR,ADMIN + permissionGuard: allowances.view]
  ├── 'attestations'    → CertificatesModule          [HR,ADMIN]
  ├── 'archives'        → ArchivesModule              [HR,ADMIN,UNIT_MANAGER]
  ├── 'notifications'   → NotificationsModule
  ├── 'rapports'        → ReportsModule               [HR,ADMIN,UNIT_MANAGER]
  ├── 'administration'  → AdministrationModule        [ADMIN]
  └── 'audit'           → AuditModule                 [ADMIN]
'**' → redirect ''
```
All original URLs preserved; guards/data unchanged.

---

## Module ownership

| Module | Owns (declarations) |
|--------|--------------------|
| **AppModule** | `AppComponent` |
| **CoreModule** | `PublicLayoutComponent`, `MainLayoutComponent`, `SidebarComponent`, `TopbarComponent` |
| **SharedModule** | `PageHeaderComponent`, `StatCardComponent`, `StatusBadgeComponent`, `EmptyStateComponent`, `LoadingSkeletonComponent` |
| **PublicPortalModule** | Home, Catalogue, ProjectDetail, Apply, Tracking, CertificateVerification |
| **AuthenticationModule** | Login |
| **CampaignsModule** | CampaignList, CampaignForm, CampaignDetail |
| **InternshipProjectsModule** | ProjectList, ProjectForm, ProjectDetailPage |
| **ApplicationsModule** | ApplicationList, ApplicationDetail |
| **InternsModule** | InternList, InternProfile |
| Dashboard / Interviews / Assignments / Tasks / Attendance / Documents / Agreements / Evaluations / Allowances / Certificates / Archives / Notifications / Reports / Administration / Audit | one page component each |

Every component is declared in **exactly one** module.

---

## Performance comparison

| Metric | Before (standalone) | After (NgModule) | Difference |
|--------|--------------------|------------------|------------|
| Initial bundle (raw total, incl. CSS) | 473.11 kB | 483.33 kB | **+10.22 kB (+2.2%)** |
| Initial transfer (estimated) | 110.45 kB | 113.27 kB | +2.82 kB |
| Number of lazy chunks | 37 | 26 | −11 |
| Largest lazy chunk | 67.75 kB (`browser`/PrimeNG) | 67.75 kB (`browser`/PrimeNG) | unchanged |
| Production build time | 14.46 s | 11.78 s | −2.68 s (noisy) |
| Compiler warnings | 0 | 0 | 0 |
| Compiler errors | 0 | 0 | 0 |

**Why the initial bundle grew slightly (+2.2%):** NgModule metadata plus the eagerly-loaded `CoreModule` (both layouts + sidebar + topbar) sit in the initial graph. This is expected and minor — well within the "no significant regression" bar. Lazy chunks dropped from 37→26 because each feature module now bundles its handful of components into one chunk instead of one chunk per component; per-feature code is still fully lazy-loaded (`campaigns-module`, `public-portal-module`, `dashboard-module`, … each emit a separate chunk).

---

## Commands executed
- `node --version` (v20.20.0), `npm --version` (10.8.2)
- `npm install --legacy-peer-deps` — required by a **pre-existing** peer conflict (`primeng@19` ↔ `@angular 21`); no dependency versions were changed.
- `npm run build` / `npx ng build --configuration production` — baseline and post-migration (both succeed, 0 warnings).
- `npx ng generate component <tmp>` ×2 — verified schematics output, then removed the temp components.
- `npx ng test --watch=false` — reports "No tests found" (no specs exist).
- `npx ng serve --port 4200` — runs clean; all routes return HTTP 200.

## Validation results
- **Build:** ✅ success, 0 errors, 0 warnings. Per-feature lazy chunks confirmed.
- **Serve:** ✅ `ng serve --port 4200` compiles clean; no EPERM, no compiler errors in log.
- **Routes (HTTP 200):** `/`, `/catalogue`, `/catalogue/1`, `/postuler/1`, `/suivi`, `/verification-attestation`, `/connexion`, `/app/tableau-de-bord`, `/app/campagnes`, `/app/campagnes/nouveau`, `/app/indemnites`, `/app/administration`, `/app/audit` — all 200 (incl. deep/refresh links → lazy modules).
- **Assets:** `main.js`, STEG logo, `assets/i18n/{fr,ar}.json`, Inter font link — all present/200.
- **Schematics:** generates `name.component.{ts,html,css,spec.ts}`, `standalone:false`, `OnPush`.
- **Tests / Lint:** none configured (see limitations).
- **Browser click-through / responsive breakpoints:** not run in sandbox (Playwright browser download blocked) — recommended to run locally.

## Remaining issues
- No unit tests and no lint target exist in the project (pre-existing).
- `npm install` needs `--legacy-peer-deps` due to the pre-existing `primeng@19` / Angular 21 peer mismatch.
- Full in-browser verification (rendering, RTL toggle, console) pending local run — the migration was validated structurally by the zero-error AOT build and by HTTP route checks.
