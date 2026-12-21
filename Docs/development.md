# Development

Requires Node.js 22 or later.

```bash
npm install
npm run dev       # dev server
npm test          # Vitest
npm run build     # type check and build to dist/
npm run preview   # serve the build
```

## Tests

`tests/engine.test.ts` covers the adder and ALU over all inputs, the memories, the counter, oscillation, state kept across rebuilds and the router going around a part. The editor has no automated tests: try interface changes in a browser.

## Adding a gate

1. Add its name to `GateType` in `types.ts` and its function to `GATES` in `parts.ts`.
2. Add its shape to `gateShape` and its name to `NAMES` in `draw.ts`.
3. List it in the gates group of `renderPalette` in `main.ts`.

## Adding an example

In `examples.ts`, list each part with what feeds its inputs; the layout is automatic. Use `place` to position the parts by hand, add the chip to `EXAMPLES` and add a test.
