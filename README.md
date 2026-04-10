# shared-components-library

A shared, **headless** React component library built with [MUI Base](https://mui.com/base-ui/getting-started/) and TypeScript.

Components ship with **zero styles** — you have full control over styling via `className`, Tailwind, CSS Modules, or any approach you prefer.

---

## Installation

```bash
npm install @shared/components @mui/base react react-dom
```

---

## Components

### `Button`

A fully accessible, headless button built on MUI Base's `useButton` hook.

#### Props

| Prop        | Type                                         | Default     | Description                                                          |
|-------------|----------------------------------------------|-------------|----------------------------------------------------------------------|
| `children`  | `React.ReactNode`                            | —           | Button content                                                       |
| `className` | `string`                                     | —           | CSS class(es) to apply — this is how you style the button            |
| `disabled`  | `boolean`                                    | `false`     | Disables the button                                                  |
| `onClick`   | `React.MouseEventHandler<HTMLButtonElement>` | —           | Click handler                                                        |
| `variant`   | `'primary' \| 'secondary' \| 'ghost'`         | —           | Styling hint — sets `data-variant` attribute, no styles applied      |
| `size`      | `'sm' \| 'md' \| 'lg'`                       | —           | Sizing hint — sets `data-size` attribute, no styles applied          |

All standard HTML `<button>` attributes are also supported.

#### Usage

```tsx
import { Button } from '@shared/components';

// With Tailwind CSS
function App() {
  return (
    <Button
      variant="primary"
      size="md"
      className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors"
      onClick={() => alert('Hello!')}
    >
      Click me
    </Button>
  );
}
```

```tsx
// With CSS Modules
import styles from './MyComponent.module.css';

<Button className={styles.primaryButton} variant="primary" size="lg">
  Submit
</Button>
```

```tsx
// Disabled state
<Button disabled className="opacity-50 cursor-not-allowed ...">
  Unavailable
</Button>
```

#### Styling with `data-*` attributes

The `variant` and `size` props are exposed as `data-variant` and `data-size` HTML attributes, so you can target them in CSS:

```css
button[data-variant='primary'] {
  background-color: blue;
  color: white;
}

button[data-size='lg'] {
  padding: 12px 24px;
  font-size: 1.125rem;
}
```

---

## Development

```bash
npm install
npm run build   # compile to dist/
npm run dev     # watch mode
```

---

## Philosophy

- **Headless** — zero built-in styles; you own the UI
- **Accessible** — powered by MUI Base hooks (keyboard nav, ARIA, focus management)
- **TypeScript-first** — fully typed props and ref forwarding
- **Composable** — extend with `className`, `data-*` attributes, or wrap components
