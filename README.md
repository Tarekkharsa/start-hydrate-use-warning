# `<Hydrate>` logs React 19's "conditional use()" warning

A minimal TanStack Start app. One route renders a component inside `<Hydrate when={idle()}>`.

```sh
pnpm install
pnpm dev
```

1. Open http://localhost:5173 with the browser console open. React logs:

   > This library called use() to suspend in a previous render but did not call use() when it finished. This indicates an incorrect use of use(). Learn more: https://react.dev/warnings/conditional-use-of-use

   The stack names `HydrationGate` in `@tanstack/react-start-client` (`GenericHydrate`). The button still hydrates and works.

2. Open http://localhost:5173/plain, the same page without `<Hydrate>`. Nothing is logged.

Versions: `@tanstack/react-start` 1.169.7, `@tanstack/react-start-client` 1.168.45, `@tanstack/react-router` 1.170.46, React 19.3.1, Vite 8.3.8.
