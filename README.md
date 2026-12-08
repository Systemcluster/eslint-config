# @systemcluster/eslint-config

For development in this repository, run `pnpm format` to apply dprint and
`pnpm test` to check formatting alongside the tests, type checker, and linter.

## Formatting with dprint

Use the `dprint` preset **instead of** `prettier`, after your other ESLint
presets. It disables formatting rules for JavaScript and TypeScript, including
import ordering. It does not load a formatter or run dprint during `eslint --fix`.

```js
import { base, dprint } from '@systemcluster/eslint-config'

export default [base, dprint]
```

In the consuming project, install the official CLI with `pnpm add -D dprint`.
Run `pnpm exec dprint init` and select the TypeScript plugin (it also formats
JavaScript). Configure file exclusions in `dprint.json`; the CLI does not read
ESLint ignores. Use `pnpm exec dprint fmt` locally and `pnpm exec dprint check`
alongside ESLint in CI.
