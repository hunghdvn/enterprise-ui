# @enterpriseui/components

React 18.3+ (including React 19) + TypeScript ERP component kit with no runtime JavaScript dependencies beyond
`@enterpriseui/tokens`. Components are presentational-only: data in via props, events
out via `onChange`/`onSort`/`onPage`. Styling is CSS Modules driven by CSS custom
properties whose token layer (`@enterpriseui/tokens`) is bundled straight into the
built stylesheet.

## Install

```bash
npm install @enterpriseui/components
```

`@enterpriseui/tokens` is installed as a dependency of `@enterpriseui/components` — you
do not have to import it yourself: the component stylesheet already carries the CSS
variables it reads at runtime. React 18.3 and later, including React 19, are supported peer dependencies.

The published types use extensionless relative imports, so use
`moduleResolution: "bundler"` (the standard for React 18/19 + Vite/Next/Remix/Astro) or set
`skipLibCheck: true`; `node16`/`nodenext` are not supported by the declaration output.

## Styles

One import is enough:

```ts
import '@enterpriseui/components/style.css';
```

`@enterpriseui/components/style.css` includes the full token set, so a consumer
importing only the component stylesheet resolves every `var(--…)`.

If you prefer to own the token layer (custom additions, separate cache lifetime,
or your own build pipeline), importing `@enterpriseui/tokens/all.css` yourself
stays supported — it re-exports `tokens.css`, `theme-light.css`,
`theme-dark.css`, `density.css` and `breakpoints.css`. It is optional and no
longer required.

## Usage

```tsx
import { Badge, Button, Icon } from '@enterpriseui/components';

export function Actions() {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Button icon={<Icon name="plus" size={14} />}>Tạo đơn</Button>
      <Button variant="secondary">Huỷ</Button>
      <Badge tone="green">Đã lưu</Badge>
    </div>
  );
}
```

## Icons

Named icon components are tree-shakeable:

```tsx
import { SearchIcon } from '@enterpriseui/components';

export function SearchButton() {
  return <SearchIcon size={16} label="Tìm kiếm" />;
}
```

`<Icon name="search" />` stays available and is convenient for dynamic names, but it
includes the full icon set. Use named components when bundle size matters.

Names in the gallery are kebab-case; the named export is PascalCase plus `Icon`
(`check-circle` → `CheckCircleIcon`, `axis-3d` → `Axis3dIcon`). `ICONS` remains a
public full-set escape hatch. `SegmentedControl` and `Timeline` accept an `IconName`
icon prop and still pull the full map.

## Theming

Wrap the app in `ThemeProvider` — it sets `data-theme`/`data-density` on the root
element (light + compact by default, persisted to localStorage). The `theme`/`density`
props are the initial values; a choice persisted in localStorage overrides them on later
loads. Toggle with `useTheme()`:

```tsx
import { ThemeProvider, useTheme } from '@enterpriseui/components';

function Toggle() {
  const { theme, setTheme } = useTheme();
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Theme: {theme}</button>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <Toggle />
    </ThemeProvider>
  );
}
```

## Documentation

Full documentation — every component with props and examples, plus theming and tokens —
is published at <https://hunghdvn.github.io/enterprise-ui/>. Source lives in
[`apps/docs`](https://github.com/hunghdvn/enterprise-ui/tree/main/apps/docs).

## Showcase

See the runnable demo — Light/Dark switching, dense table, FilterBar, Form/Modal —
in [`apps/showcase`](https://github.com/hunghdvn/enterprise-ui/tree/main/apps/showcase):

```bash
npm run dev --workspace=@enterpriseui/showcase
```

## License

MIT. Icon geometry is derived from Lucide (ISC) and Feather (MIT); see
[`THIRD_PARTY_NOTICES.md`](https://github.com/hunghdvn/enterprise-ui/blob/main/packages/components/THIRD_PARTY_NOTICES.md).
