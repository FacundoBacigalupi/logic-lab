# Usage

The interface is in Spanish or English, following the browser; the «English» / «Español» button switches it. Button names are given in Spanish.

## Building a circuit

Drag parts from the left panel (or click them) and pull a wire from one pin to another. A wire goes from an output to an input, and an input takes a single wire: a new one replaces it. Unconnected inputs read 0.

| Action | How |
|---|---|
| Turn a switch on or off | Click |
| Press a button | Hold the click |
| Select | Click, Shift+click or drag a box; Ctrl+A for all, Esc for none |
| Delete | Middle click, or Delete / Backspace |
| Duplicate | Ctrl+D |
| Undo | Ctrl+Z (changes to parts and wires, not switch positions) |
| Rename a switch, button, light or clock | Select it and edit «Nombre» |
| Move the view | Right drag, Space+drag, or middle drag on the background |
| Zoom | Mouse wheel; «Centrar» fits the circuit |

The clock can be paused, stepped («Paso», half a cycle) and set from 0.5 to 16 Hz.

## Chips

«Guardar» adds the board to «Mis circuitos». Its switches and buttons become the inputs and its lights the outputs, ordered from top to bottom and named after them.

- «abrir» loads a chip on the board to see or edit it. Saving it again changes every circuit that uses it.
- Saving an example makes your own copy.
- A chip cannot be placed inside itself, and cannot be deleted while another one uses it.
- Double click a chip on the board to see its insides live (read only). The names at the top go back.

## Saving

The board is kept automatically and your library is stored in the browser, so clearing the site's data erases both. «Exportar» downloads the library as a JSON file (not the unsaved board) and «Importar» adds it, replacing chips with the same id.
