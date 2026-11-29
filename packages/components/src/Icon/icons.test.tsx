import { render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { ComponentType } from 'react';
import { Icon } from './Icon';
import * as iconExports from './icons';
import { ICONS } from './icons';
import type { IconComponentProps, IconName } from './types';

const iconComponentName = (name: string) =>
  `${name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')}Icon`;

const namedIcon = (name: string) =>
  (iconExports as Record<string, unknown>)[iconComponentName(name)] as
    ComponentType<IconComponentProps> | undefined;

test.each(['plus', 'arrow-up', 'check-circle', 'axis-3d', 'a-arrow-down'] as const)(
  'named %s icon renders the same markup as Icon',
  (name) => {
    const Named = namedIcon(name);
    expect(typeof Named).toBe('function');
    const NamedComponent = Named!;
    const namedMarkup = renderToStaticMarkup(<NamedComponent />);
    const legacyMarkup = renderToStaticMarkup(<Icon name={name} />);
    expect(namedMarkup).toBe(legacyMarkup);
  },
);

test('named icons keep the accessibility and size contract', () => {
  const PlusIcon = namedIcon('plus')!;
  render(<PlusIcon size={24} label="Thêm" className="my-icon" />);
  const svg = screen.getByRole('img', { name: 'Thêm' });
  expect(svg).toHaveAttribute('width', '24');
  expect(svg).toHaveAttribute('height', '24');
  expect(svg).toHaveClass('my-icon');
  expect(svg.querySelector('title')).toHaveTextContent('Thêm');
});

test('every registered icon has a named component with matching markup', () => {
  for (const name of Object.keys(ICONS)) {
    const Named = namedIcon(name);
    expect(typeof Named, `${name} has no ${iconComponentName(name)}`).toBe('function');
    const NamedComponent = Named!;
    expect(renderToStaticMarkup(<NamedComponent />), `${name} named markup differs`).toBe(
      renderToStaticMarkup(<Icon name={name as IconName} />),
    );
  }
});

test('named icon exports are unique', () => {
  const names = Object.keys(ICONS).map(iconComponentName);
  expect(new Set(names).size).toBe(names.length);
});

test('named icons are exported from the package root', async () => {
  const root = await import('../index');
  expect(root.PlusIcon).toBe(namedIcon('plus'));
});
