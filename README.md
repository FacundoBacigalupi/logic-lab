# <img src="public/icon.svg" alt="" width="34" align="top"> Logic Lab

> 📚 Educational project, built with the help of AI.

Interactive logic circuit simulator in the browser: wire up gates, save the circuit as a chip and use it to build bigger ones, from a half adder to a 4-bit ALU. The interface is available in Spanish and English, with dark and light themes.

![4-bit ALU](Docs/img/alu.png)

## Screenshots

<table>
<tr>
<td align="center"><img src="Docs/img/counter.png" alt="4-bit counter made of D flip-flops, with a hex display" width="420"><br>Counter</td>
<td align="center"><img src="Docs/img/inside.png" alt="Inside one bit of the ALU: gates, a full adder and a multiplexer" width="420"><br>Inside a chip</td>
</tr>
<tr>
<td align="center" colspan="2"><img src="Docs/img/light.png" alt="4-bit ALU in the light theme" width="420"><br>Light theme</td>
</tr>
</table>

## Features

- Switches, buttons, clock, lights, hex display and the seven logic gates
- Any saved circuit becomes a chip: its switches and buttons are the inputs, its lights the outputs
- Double click a chip to watch its insides running
- Built-in examples: adders, multiplexer, ALU, latches, flip-flop, register and counter
- Right-angled wires routed around the parts
- Your library is stored in the browser and can be exported and imported as JSON

## Running it

Requires Node.js 22 or later.

```
npm install
npm run dev
```

`npm test` checks the simulation engine and the examples; `npm run build` writes the static site to `dist/`.

## Technology

TypeScript and Vite, drawing in SVG, with no runtime dependencies. Tests with Vitest.

## Documentation

[Usage](Docs/usage.md) · [Architecture](Docs/architecture.md) · [Development](Docs/development.md) · [TODO](TODO.md)

## License

[MIT](LICENSE) © 2026 Facundo Bacigalupi.
