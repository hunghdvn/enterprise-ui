# Enterprise UI

[![CI](https://github.com/hunghdvn/enterprise-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/hunghdvn/enterprise-ui/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@enterpriseui/components.svg)](https://www.npmjs.com/package/@enterpriseui/components)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Docs](https://img.shields.io/badge/docs-live-blue.svg)](https://hunghdvn.github.io/enterprise-ui/)

A design-system-first React component library for enterprise admin applications:
an explicit CSS token layer, light and dark themes, compact and comfortable
densities, accessible primitives, and presentational components that slot into
any data layer.

- **Token-first styling.** Every component reads CSS custom properties from
  `@enterpriseui/tokens`. Change a token once and the whole system follows — no
  hunting through component stylesheets.
- **Themes and density built in.** `ThemeProvider` sets `data-theme` and
  `data-density` on one wrapper, persists the choice, and exposes it through
  `useTheme()`.
- **Accessible by default.** Semantic landmarks, labelled controls, visible focus
  rings, and sensible keyboard behaviour are part of the component contracts.
- **Presentational only.** Data goes in through props; events come out through
  `onChange`/`onSort`/`onPage`. Nothing fetches or owns application state.
- **Tree-shakeable icons.** Import the icons you render by name (`PlusIcon`,
  `ArrowUpIcon`, …) or use the dynamic `<Icon name>` API when names are data.
- **No runtime JavaScript dependencies** beyond the token package, which ships
  plain CSS.

Documentation, live demos, and the full API reference:
<https://hunghdvn.github.io/enterprise-ui/>

## Packages

| Package                                                                              | Description                                                           |
| ------------------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| [`@enterpriseui/tokens`](https://www.npmjs.com/package/@enterpriseui/tokens)         | Design tokens as plain CSS custom properties (colour, theme, density) |
| [`@enterpriseui/components`](https://www.npmjs.com/package/@enterpriseui/components) | React components styled with CSS Modules on top of the token layer    |

Both packages are published in a fixed version group, so their versions always
match.

## Install

```bash
npm install @enterpriseui/components
```

The `react` and `react-dom` peer range is `^18.3.0 || ^19.0.0` — React 18.3 or React 19.
`@enterpriseui/tokens` is a regular dependency of `@enterpriseui/components` and
its CSS is bundled into the component stylesheet, so you normally do not import
it yourself.

## Quick start

Import the stylesheet once at your entry point, wrap the app in
`ThemeProvider`, and use the components:

```tsx
import { ThemeProvider, Button, Badge, PlusIcon } from '@enterpriseui/components';
import '@enterpriseui/components/style.css';

export function App() {
  return (
    <ThemeProvider theme="light" density="compact">
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <Button icon={<PlusIcon size={14} />}>Tạo đơn</Button>
        <Badge tone="green">Đã lưu</Badge>
      </div>
    </ThemeProvider>
  );
}
```

`ThemeProvider` sets `data-theme` and `data-density` on a wrapping element and
persists the choice to `localStorage`. The `theme`/`density` props are the
initial values; a persisted choice overrides them on subsequent loads. Without a
provider the components still render, but theme tokens only apply to elements
carrying a `data-theme` attribute.

## Theming and density

Read and change the active theme or density from any component inside the
provider:

```tsx
import { ThemeProvider, useTheme } from '@enterpriseui/components';

function ThemeSwitch() {
  const { theme, density, setTheme, setDensity } = useTheme();

  return (
    <div>
      <button type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        {theme === 'light' ? 'Dark' : 'Light'}
      </button>
      <button
        type="button"
        onClick={() => setDensity(density === 'compact' ? 'comfortable' : 'compact')}
      >
        {density}
      </button>
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider theme="light" density="compact">
      <ThemeSwitch />
    </ThemeProvider>
  );
}
```

To customise the system itself, override the CSS custom properties from
`@enterpriseui/tokens` in your own stylesheet — components do not hardcode
colours or spacing.

## Icons

Named exports keep bundles small because only the imported geometry is
included:

```tsx
import { Button, PlusIcon } from '@enterpriseui/components';

export function SaveButton() {
  return <Button icon={<PlusIcon size={14} />}>Tạo đơn</Button>;
}
```

The gallery and docs use kebab-case names; the named export is PascalCase plus
`Icon` (`check-circle` → `CheckCircleIcon`, `axis-3d` → `Axis3dIcon`,
`a-arrow-down` → `AArrowDownIcon`).

When icon names come from data, `<Icon name={name} />` and the `ICONS` map remain
available as the full-set API. They are convenient but include the geometry of
all 1,263 icons. `SegmentedControl` and `Timeline` accept an `IconName` prop and
therefore still pull the full map; prefer named icons everywhere else.

## Components

The library covers the building blocks of an admin application:

- **Theming:** `ThemeProvider`, `useTheme`
- **Layout and navigation:** `AppShell`, `PageHeader`, `SplitView`, `Tabs`,
  `SegmentedControl`, `Accordion`, `Steps`, `Divider`, `AuthLayout`
- **Forms and inputs:** `Button`, `Input`, `Textarea`, `Select`, `Combobox`,
  `Checkbox`, `Radio`, `RadioGroup`, `Switch`, `DateRangePicker`, `FileUpload`,
  `Form`, `Field`, `LoginForm`, `ProfileForm`, `SettingsProfile`
- **Data display:** `Table`, `Pagination`, `FilterBar`, `Descriptions`,
  `Timeline`, `Tree`, `Calendar`, `Kanban`, `Avatar`, `Badge`, `KpiCard`,
  `KpiGrid`, `Progress`, `Skeleton`, `Empty`, `SavedViews`, `NotificationCenter`
- **Feedback and overlays:** `Alert`, `ToastProvider`, `useToast`, `Modal`,
  `Drawer`, `Tooltip`, `Spin`, `ErrorPage`
- **Icons:** `Icon`, `ICONS`, and one named component per icon

`Table` ships with framework-free helpers for filtering, sorting, grouping, and
CSV export (`applyColumnFilters`, `applySorts`, `buildGroups`, `toCSV`) so the
component never touches your `data`.

## Development

This repository is an npm workspaces monorepo. Node 22.22.2+ is required (Node
24.15+ also works); CI uses Node 24.

```bash
npm install                                      # install all workspaces
set -o pipefail                                  # a failed test must not look green through tee
npm test 2>&1 | tee /tmp/react19-tests.log       # log feeds the React warning gate
npm run lint                                     # eslint flat config at the repo root
npm run format:check                             # prettier check
npm run docs:snippets                            # typecheck TSX snippets in docs and READMEs
npm --workspaces run typecheck --if-present
npm run build --workspace=@enterpriseui/components
npm run build --workspace=@enterpriseui/docs
npm run check:dist-types                         # typecheck the built .d.ts as a consumer
npm run check:react18 -- /tmp/react19-tests.log  # rehearse React 18.3 (restores 19 with npm ci)
npm run dev --workspace=@enterpriseui/showcase
```

`apps/showcase` and `apps/docs` resolve `@enterpriseui/components` through its
built `dist/`, which is gitignored — run the components build before the first
`npm run dev`.

## Contributing

Issues and pull requests are welcome. Read
[CONTRIBUTING.md](./CONTRIBUTING.md) for setup, conventions and the full gate.
`main` is protected: changes land through a pull request that passes the `verify`
CI job (tests, typecheck, docs snippets, lint, formatting, all three builds, a
dist-declarations consumer check, and a React 18 compatibility pass).
Report vulnerabilities privately via [SECURITY.md](./SECURITY.md).

User-facing changes need a changeset:

```bash
npm run changeset
```

## Releases

Releases use [Changesets](https://github.com/changesets/changesets) with a fixed
group (`@enterpriseui/tokens` + `@enterpriseui/components`), so a changeset for
either package versions both. The full runbook — bootstrap, trusted publishing,
and release steps — lives in
[`docs/superpowers/specs/2026-11-18-release-01-design.md`](./docs/superpowers/specs/2026-11-18-release-01-design.md#51-one-time-bootstrap).

```bash
npm run changeset        # record a changeset
npm run version:packages # apply the bump and refresh the lockfile
npm run release          # publish the bumped packages
```

## License

MIT — see [LICENSE](./LICENSE). Icon geometry in the components package is
derived from Lucide (ISC) and Feather (MIT); see
[`packages/components/THIRD_PARTY_NOTICES.md`](./packages/components/THIRD_PARTY_NOTICES.md).
