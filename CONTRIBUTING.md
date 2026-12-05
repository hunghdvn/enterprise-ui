# Contributing to Enterprise UI

Thanks for taking the time to contribute. This guide covers the local setup, the
quality gate, and the conventions the codebase follows.

## Setup

Requirements: Node 22.22.2+ (Node 24.15+ also works; CI uses Node 24) and npm.

```bash
npm install
npm run build --workspace=@enterpriseui/components
```

The showcase and docs apps resolve `@enterpriseui/components` through its built
`dist/`, which is gitignored, so build the library before running either app in
development.

## Workflow

`main` is protected. Every change lands through a pull request that passes the
`verify` CI job:

1. Branch from `main` (`feat/…`, `fix/…`, `docs/…`, or `chore/…`).
2. Make the change with tests.
3. Run the full gate locally.
4. Open a pull request against `main` and keep it focused on one concern.

## Local gate

Run the same commands CI runs:

```bash
npm ci
set -o pipefail                                  # a failed test must not look green through tee
npm test 2>&1 | tee /tmp/react19-tests.log       # log feeds the React warning gate
npm --workspaces run typecheck --if-present
npm run docs:snippets
npm run lint
npm run format:check
npm run build --workspace=@enterpriseui/components
npm run check:dist-types
npm run build --workspace=@enterpriseui/showcase
npm run build --workspace=@enterpriseui/docs
npm run check:react18 -- /tmp/react19-tests.log
```

`check:react18` swaps `node_modules` to React 18.3, reruns the components and
demo-shared suites plus typechecks and docs snippets, proves the React 19-built
declarations under React 18 types, and restores React 19 with `npm ci`. Run it
last.

## Code conventions

- Components are presentational: data in via props, events out via
  `onChange`/`onSort`/`onPage`. Do not fetch or own application state inside a
  component.
- Styling is CSS Modules plus `var(--…)` design tokens. Never hardcode colours or
  spacing in a component; add or reuse a token instead.
- Follow the component folder layout: `X.tsx`, `X.module.css`, `types.ts`,
  `index.ts`, and `X.test.tsx`, re-exported from `src/index.ts`. Consumers must
  not need deep imports.
- Tests live next to the component. Vitest globals are enabled; only
  `@testing-library/react` helpers need importing.
- Public types are part of the API: export them from the root barrel and keep
  them backward compatible.
- TSX/TS fences in the docs and READMEs are typechecked by `npm run
docs:snippets`. Treat them as compile-checked examples.

## Changesets

User-facing changes need a changeset:

```bash
npm run changeset
```

`@enterpriseui/tokens` and `@enterpriseui/components` are a fixed version group,
so a changeset for either package versions both. Use an empty changeset for
changes that do not affect published behaviour.

## Commits and pull requests

- Keep commits reviewable and messages descriptive (the repository history uses
  `type(scope): summary`).
- Describe the problem and the fix in the pull request; include a minimal
  reproduction or screenshots for UI changes.
- Update the docs when a public API changes.
- Do not commit generated `dist/` output, `.superpowers/` scratch files, or
  secrets.

## Security

Do not open a public issue for a security problem. Follow
[SECURITY.md](./SECURITY.md) instead.

## License

By contributing, you agree that your contributions are licensed under the MIT
License in [LICENSE](./LICENSE).
