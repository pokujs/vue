<div align="center">
<img height="180" alt="Poku's Logo" src="https://raw.githubusercontent.com/wellwelwel/poku/main/.github/assets/readme/poku.svg">

# @pokujs/vue

Enjoying **Poku**? [Give him a star to show your support](https://github.com/wellwelwel/poku) 🌟

---

📘 [**Documentation**](https://github.com/pokujs/vue#readme)

</div>

---

🧪 [**@pokujs/vue**](https://github.com/pokujs/vue) is a **Poku** plugin for Vue component testing with DOM adapters.

> [!TIP]
>
> Render Vue components in isolated test files — automatic TSX loader injection, DOM environment setup, and optional render metrics included.

---

## Quickstart

### Install

Start in a Vue project with `vue` installed. On Node.js, install `tsx` in
the project root. The plugin loads it in both isolation modes.

<table>
<tr>
<td width="225">

```bash
# Node.js
npm i -D poku tsx @pokujs/vue
```

</td>
<td width="225">

```bash
# Bun
bun add -d @pokujs/vue
```

</td>
<td width="225">

```bash
# Deno (optional)
deno add npm:@pokujs/vue
```

</td>
</tr>
</table>

Install a DOM adapter (at least one is required):

<table>
<tr>
<td width="225">

```bash
# happy-dom (recommended)
npm i -D happy-dom \
  @happy-dom/global-registrator
```

</td>
<td width="225">

```bash
# jsdom
npm i -D jsdom
```

</td>
</tr>
</table>

### Enable the Plugin

These examples use ES modules (`"type": "module"` in `package.json`).

```js
// poku.config.js
import { vueTestingPlugin } from '@pokujs/vue/plugin';
import { defineConfig } from 'poku';

export default defineConfig({
  plugins: [
    vueTestingPlugin({
      dom: 'happy-dom',
    }),
  ],
});
```

### Write Tests

```ts
// tests/my-component.test.ts
import { cleanup, render, screen } from '@pokujs/vue';
import { afterEach, assert, test } from 'poku';
import { h } from 'vue';

afterEach(cleanup);

test('renders a heading', () => {
  render(h('h1', 'Hello'));
  assert.strictEqual(screen.getByRole('heading').textContent, 'Hello');
});
```

Run `npx poku tests`. This example does not require JSX configuration.
You can also import a `.vue` component and pass it to `render` with its props.

---

## Compatibility

### Library Support

| Package     | Supported range |
| ----------- | :-------------: |
| `vue`       |     `>=3.4`     |
| `poku`      |    `>=4.6.0`    |
| `happy-dom` |     `>=20`      |
| `jsdom`     |     `>=22`      |

### Isolation Support

| Isolation mode | Node validation |
| -------------- | :-------------: |
| `none`         |       ✅        |
| `process`      |       ✅        |

Scoped cleanup now mirrors the React and Angular adapters, which means Vue component trees mounted in one concurrent test no longer share a global cleanup set with sibling tests.

### Multi-Major Suite

Use this suite to verify Vue major compatibility locally:

```bash
npm run test:multi-major
```

It executes the full adapter tests twice, pinning Vue 3.4 and Vue 3.5 (with matching `@vue/compiler-sfc`).

### Runtime × DOM Adapter

|                  | Node.js ≥ 20 | Bun ≥ 1 | Deno ≥ 2 |
| ---------------- | :----------: | :-----: | :------: |
| **happy-dom**    |      ✅      |   ✅    |    ✅    |
| **jsdom**        |      ✅      |   ✅    |    ⚠️    |
| **custom setup** |      ✅      |   ✅    |    ✅    |

> [!NOTE]
>
> `jsdom` under Deno may be unstable depending on Deno's npm compatibility layer for the current `jsdom` version. For Deno projects, prefer `happy-dom`.

---

## Options

```ts
vueTestingPlugin({
  /**
   * DOM adapter to use. Defaults to 'happy-dom'.
   * - 'happy-dom'       — fast, recommended for most tests
   * - 'jsdom'           — broader browser API coverage
   * - { setupModule }   — path to a custom DOM setup module
   */
  dom: 'happy-dom',

  /** Base URL assigned to the DOM environment. */
  domUrl: 'http://localhost:3000/',

  /**
   * Render metrics. Disabled by default.
   * Pass `true` for defaults, or an object for fine-grained control.
   */
  metrics: {
    enabled: true,
    topN: 5,
    minDurationMs: 0,
    reporter(summary) {
      console.log(summary.topSlowest);
    },
  },
});
```

---

## License

[MIT](./LICENSE)
