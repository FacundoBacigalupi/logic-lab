# Logic Lab

> 📚 Educational project, built with the help of AI.

Interactive logic circuit simulator in the browser: wire up gates, save the circuit as a chip and use it to build bigger ones. The interface is in Spanish.

## Features

- Switches, buttons, clock, lights, hex display and the seven logic gates
- Any saved circuit becomes a chip: its switches and buttons are the inputs, its lights the outputs
- Double click a chip to watch its insides running
- Built-in examples: adders, multiplexer, ALU, latches, flip-flop, register and counter
- Your library is stored in the browser and can be exported and imported as JSON

## Running it

Requires Node.js.

```
npm install
npm run dev
```

`npm test` checks the simulation engine and the examples; `npm run build` writes the static site to `dist/`.

## Layout

| Folder | Contents |
|---|---|
| `src/engine` | Circuit model, simulator and examples, with no UI code |
| `src/ui` | Drawing, wire routing and storage |
| `src/main.ts` | Editor and interaction |
