# React 19 Support Design

Date: 2026-12-03
Status: Draft — awaiting approval
Base: `packages/components/`, `apps/shared/`, `apps/showcase/`, `apps/docs/`,
`.github/workflows/ci.yml`, published `@enterpriseui/components@0.2.1`.

## 1. Intent & why

The library currently declares `react`/`react-dom` peers of `^18.3.0` and every
workspace develops and tests against React 18.3.1. React 19 is current and
consumers are beginning to upgrade; today they cannot keep the library on React
19 without ignoring peer warnings.

Widening the peer range alone would be a claim we do not test. The intent is to
support **React 18.3 and React 19 simultaneously**, and to prove both on every
pull request.

## 2. Goals

- G1: `@enterpriseui/components` peer range becomes
  `^18.3.0 || ^19.0.0` for both `react` and `react-dom`.
- G2: The development and test baseline moves to React 19 (latest 19.3.x), so
  new work is written against the current major.
- G3: CI runs the full React 19 gate **and** a React 18.3 compatibility pass on
  every PR. The required check context stays named `verify` (the branch ruleset
  requires exactly that name).
- G4: The demo-shared package and both apps (showcase, docs) run on React 19.
- G5: Public docs state that React 18.3 and 19 are supported.
- G6: Release as a `minor` changeset; widening supported peers is a feature, not
  a breaking change.
- G7: No exported prop or type signature becomes breaking. The built declarations
  must compile under both `@types/react` 18 and 19. If a React 19-only type fix
  would require a breaking exported change, stop and escalate instead of
  shipping it in a minor.
- G8: The packed `dist/*.d.ts` is typechecked **as a consumer** under React 18
  types, not only the component source.

Non-goals:

- Dropping React 18.
- React 19-only features (`use`, Actions, `useOptimistic`, Server Components).
- React Compiler adoption.
- Changing component behaviour, markup or public props.
- Changing exported prop or type signatures.
- Upgrading TypeScript, ESLint, Vite, or Vitest as part of this work.

Anti-goals:

- Peer range widened while CI still tests only one React version.
- A separate required check (e.g. `verify-react18`) that changes the required
  context name and silently stops gating merges.
- Pin ranges that force consumers onto React 19.

## 3. Constraints

- Minimum React 18 stays **18.3**; the library already relies on 18.3 APIs.
- TypeScript 5.9 strict, Vitest 5, jsdom 31, Vite 7, `@testing-library/react`
  16.3.3 (its peers already accept `^18 || ^19`).
- No new runtime dependencies.
- CI runs Node 24; React 19 needs no extra runtime.
- `.github/workflows/ci.yml` `verify` is a required status check; its name must
  not change.

## 4. Decisions already made

- **Support both majors** (user decision, 2026-12-03). React 18 consumers must
  not be forced to upgrade.
- **React 19 is the primary development baseline.** React 18 is the
  compatibility matrix, not the default.

## 5. Implementation shape

### 5.1 Dependency ranges

| Workspace / field                 | Before                | After                  |
| --------------------------------- | --------------------- | ---------------------- |
| components peer `react`           | `^18.3.0`             | `^18.3.0 \|\| ^19.0.0` |
| components peer `react-dom`       | `^18.3.0`             | `^18.3.0 \|\| ^19.0.0` |
| components dev `react`            | `^18.3.1`             | `^19.0.0`              |
| components dev `react-dom`        | `^18.3.1`             | `^19.0.0`              |
| components dev `@types/react`     | `^18.3.0`             | `^19.0.0`              |
| components dev `@types/react-dom` | `^18.3.0`             | `^19.0.0`              |
| demo-shared peer `react`          | `^18.0.0`             | `^18.0.0 \|\| ^19.0.0` |
| demo-shared dev react/types       | `^18.0.0`             | `^19.0.0`              |
| showcase / docs react + types     | `^18.3.1` / `^18.3.0` | `^19.0.0`              |

`packages/components` `engines.node` stays `>=18` (consumer runtime), separate
from the root development engines range.

### 5.2 CI compatibility pass

Add one step at the **end** of the existing `verify` job, after all React 19
tests, typechecks and builds, and mirror it in `release.yml` before `Publish`:

```yaml
- name: React 18 compatibility
  run: npm run check:react18 -- /tmp/react19-tests.log
```

`scripts/check-react18-compat.sh` (new, exposed as `npm run check:react18`)
keeps the two workflows on one implementation so they cannot drift:

1. `npm install --no-save --workspaces=false react@18.3.1 react-dom@18.3.1
@types/react@18.3.31 @types/react-dom@18.3.7`, plus pinned
   `@types/prop-types@15.7.15`, `csstype@3.2.3` and `scheduler@0.23.2`. Only the
   four direct packages would otherwise be exact: the React 18 graph is no
   longer in `package-lock.json`, so those three transitives would float.
   `csstype` stays on 3.2.x because `@types/react@18.3.31` requires `^3.2.2`; a
   3.1.x pin would make npm nest the newer copy under the types package and the
   types compiled against would float again.
2. Assert `react`, `react-dom`, `@types/react` and `@types/react-dom` resolve to
   18.x **from each workspace** (`packages/components`, `apps/shared`,
   `apps/docs`, `apps/showcase`), then verify `package.json` and the lockfile are
   byte-identical to the pre-install snapshot (content hashes, so the check also
   works on a locally dirty tree). `apps/docs` is included because
   `docs:snippets` typechecks with its tsconfig; a nested React 19 types package
   there would silently make that check meaningless.
3. Run components and demo-shared tests (tee'd to a log for the warning gate),
   typecheck both workspaces, and run `docs:snippets` under the hoisted React 18
   types — the docs examples support 18.3 too.
4. Run `check:dist-types` against the React 19-emitted declarations (the
   published path), rebuild with React 18 types, and run it again.
5. Run `check:react-warnings` with the captured React 19 log as baseline.
6. Restore React 19 with `npm ci` **and rebuild `packages/components/dist`
   with 19 types**, from an `EXIT` trap, so any later step — and the release
   `Publish` step — runs on the baseline. Without the rebuild, a second local run
   would typecheck the React 18 dist as if it were the published artifact.

Rationale:

- Runs after builds, so it cannot contaminate the React 19 artifacts.
- `--no-save` keeps `package.json`/lockfile untouched.
- The guard resolves all four packages from **each workspace**, so a nested
  React 19 that the workspace's tests would actually use fails the step instead
  of hiding behind the root copy.
- Tests cover behaviour; typecheck covers `@types/react` 18 differences;
  `docs:snippets` covers the examples consumers copy.
- The **first** `check-dist-types` validates the React 19-emitted declarations
  under React 18 types — the published path (`prepublishOnly` builds on the 19
  baseline) and the regression §7 names. The rebuild then proves declaration
  emit under 18 types, and the second run proves consumption of that emit.
- The main gate also runs `check:dist-types` immediately after
  `Build components lib`, covering 19-emitted declarations under 19 types.
- `release.yml` already claims to mirror `ci.yml`; before this, a release from
  `main` could publish without either new gate. It now tees its unit-test log,
  runs the dist check after the components build, and runs the compatibility
  script before publishing.
- The existing `verify` stays the single required context.

`scripts/check-dist-types.mjs` (new) writes a throwaway consumer program plus a
`tsconfig` whose `paths` maps `@enterpriseui/components` to
`packages/components/dist/index.d.ts`, and runs `tsc --noEmit` with
`strict`, `jsx: react-jsx`, `moduleResolution: bundler`, `skipLibCheck: false`.
The fixture imports representative public components and types (a form control,
`Table` + `Column`, an icon), so the emitted declarations are proven against
the React version actually installed — React 18 in this step and React 19 in the
main gate (same script, run after the React 19 build).

If the `--no-save` swap proves unreliable during implementation, the fallback is
a second non-required job that runs `npm ci` on a checkout with React 18 dev
ranges, plus updating the ruleset to require it. The fallback is only adopted if
the primary mechanism fails in CI; it is not the default.

### 5.3 Warning bar

React 19 raises dev warnings that React 18 did not, and a warning that only
appears under the new major is a real defect signal. The bar:

- The React 19 gate captures the full `npm test` output and fails on React-origin
  warnings. Detection strips ANSI escapes, removes the `Warning:` prefix, and
  normalises `reactjs.org` links to `react.dev`, so the same warning compares
  equal across majors.
- Because React 19 dropped the `Warning:` prefix and renamed messages, the
  matcher also keys on the real React 19 heads: duplicate keys, list keys,
  `Invalid value for prop`, `Invalid DOM property`, `Invalid aria prop`, invalid
  nesting (`In HTML, … cannot be a …`), non-boolean attributes,
  controlled/uncontrolled input changes, `Cannot update a component`, update-depth
  and `getSnapshot` errors, invalid hook calls, hook-count changes, hydration
  mismatches, and `validateDOMNesting` for React 18. It also keys on the React 19
  removals that only 19 can print — `Accessing element.ref was removed in React
19`, `String refs are no longer supported`, the legacy `contextTypes` removal —
  because the `cloneElement`/ref path in `Tooltip`/`Form` is exactly what §7
  asks this gate to watch. Re-audit the head list against React's
  `*.development.js` `console.error` calls on every major upgrade.
- Normalisation maps React 18's `validateDOMNesting(...): X cannot appear as a
descendant/child of Y.` onto React 19's `In HTML, X cannot be a
descendant/child of Y.`, lowercases React 18's `Text nodes`/`Whitespace text
nodes` capitalisation, and strips React 19's trailing `This will cause a
hydration error.` (18 does not print it), so a warning both majors emit is not
  reported as new.
- Reporter output is not a warning. Lines that only print a warning-looking
  _test name_ are filtered: Vitest's `✔/×/FAIL` lines and `node --test`'s TAP
  (`ok N - …`, `not ok N - …`, `# Subtest: …`, `# tests …`), which Node 22 emits
  when stdout is not a TTY.
- The React 18 compatibility run is the baseline. A line is acceptable only if
  the normalised line also appears there, or if it is listed in an allowlist in
  the check script with a comment naming the upstream package and version that
  emits it. Allowlist entries are removed when upstream fixes the warning.
- The gate prints how many React 19 and baseline warning lines it inspected, so
  a zero-match pass is visible rather than assumed. It sets `process.exitCode`
  instead of calling `process.exit`, so a long unexpected-warning list is not
  truncated on a piped stderr.
- `scripts/check-react-warnings.test.mjs` pins detection and normalisation with
  synthetic logs (duplicate key, nesting in both spellings, whitespace text
  nodes with the hydration suffix, ANSI-prefixed baseline, legacy URL, React 19
  removals, DOM-property/aria warnings, Vitest reporter lines, TAP lines, missing
  arguments) and runs as part of the root `npm test`.
- Warnings that point into this repository are fixed, never allowlisted.
- Clearing a warning never authorises upgrading a package outside the ranges in
  §5.1, nor adopting React 19-only APIs. If a warning cannot be cleared without
  that, stop and escalate with a spec update.

### 5.4 Docs

Update every public statement of the React requirement:

- `README.md` ("React 18.3 and React DOM 18.3 are peer dependencies").
- `packages/components/README.md` (intro and peer paragraph).
- `apps/docs/src/content/docs/index.mdx`.
- `apps/docs/src/content/docs/getting-started.mdx`.

Wording: **React 18.3 or React 19** — state the peer range `^18.3.0 || ^19.0.0`
rather than "18.3 and later", which would imply 20; never describe 19 as
"experimental".

Docs examples are typechecked under both majors (§5.2), so they must not import
types that React 19 deprecates. `FormDemo` and the `form.mdx` snippet use
`SyntheticEvent<HTMLFormElement>` instead of `FormEvent`, which `@types/react`
19 marks as not existing.

### 5.5 Release

One `minor` changeset for `@enterpriseui/components` (the fixed group also bumps
`@enterpriseui/tokens`), e.g. "Support React 19 alongside React 18.3."

## 6. Verification

1. `npm ci` with React 19 dev ranges.
2. `npm test` (all workspaces) on React 19, with the warning bar of §5.3.
3. `npm --workspaces run typecheck --if-present` on React 19 types.
4. `docs:snippets`, lint, format.
5. Three builds on React 19 (components, showcase, docs).
6. Dist declaration check under React 19: `scripts/check-dist-types.mjs` against
   the React 19 build.
7. React 18 compatibility step (`npm run check:react18`): components +
   demo-shared tests and typecheck, `docs:snippets`, and `check-dist-types`
   against the React 19 build (published path), then rebuild and rerun it
   against the React 18 build; the script restores React 19 on exit.
8. `release.yml` runs the same gates before `Publish`.
9. `npm pack` inspection: published `peerDependencies` show
   `^18.3.0 || ^19.0.0`; no React copy is bundled.
10. Manual smoke of showcase/docs under React 19 (dev server or built preview).

## 7. Risks

- **`cloneElement` / `ref` semantics changed in React 19** (`Tooltip`, `Form`
  clone children). Existing tests should catch ref/event regressions; add a
  focused test only if a gap appears.
- **`@types/react` 19 is stricter** (e.g. `ReactNode`, `ReactElement` props).
  The React 19 typecheck is the primary gate; the React 18 pass must also stay
  green. G7 forbids shipping a breaking exported type to satisfy it.
- **Emitted declarations regress while source stays green**: `tsc` with React 19
  types can emit `dist/*.d.ts` that React 18 consumers reject. The dist consumer
  check (§5.2) is what catches this.
- **Hoisting**: npm may keep a nested React 19 in a workspace after
  `--no-save` downgrade. The version guard turns that into a clear failure.
- **`act` warnings** from `@testing-library/react` under React 19 could add
  noise; §5.3 sets the bar and the escalation path instead of leaving it to
  judgement.

## 8. Out of scope / follow-ups

- Dropping React 18 (later major).
- Vite 8, ESLint 10, TypeScript 7 (blocked or deferred separately).
- React Compiler and Server Components.
