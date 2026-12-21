# Logic Lab

Web logic circuit simulator where saved circuits are reused as chips. A later stage adds a simulated microcontroller (Arduino) that compiles and runs code with components connected to it.

## Project rules

- Commits, code comments and repository files go in **English**. The app's interface is in **Spanish and English**: add every text to both in `src/ui/i18n.ts`.
- `src/engine` has no UI or DOM code, so it can be tested alone and grow other kinds of parts.
- A part is "something with pins". Keep new components (and the future microcontroller) within that model.
- No runtime dependencies so far; say why before adding one.
- The gates part runs entirely in the browser, with no server.

## Where things are

| Document | Contents |
|---|---|
| [Docs/usage.md](Docs/usage.md) | Controls and behaviour, from the user's side |
| [Docs/architecture.md](Docs/architecture.md) | Modules, simulation, chips, routing and storage |
| [Docs/development.md](Docs/development.md) | Commands, tests and how to add parts or examples |
| [TODO.md](TODO.md) | Pending work and what has not been verified |

## Commands

```bash
npm run dev       # dev server
npm test          # engine, examples and router
npm run build     # type check and static build
```

## When changing something

- Run `npm test` and `npm run build`; try interface changes in a browser.
- Pins of the built-in examples are wired by index, also in circuits users have saved: do not reorder or remove them.
- Saved libraries live in users' browsers: keep old data loading when the model changes.
- Update the matching document and `TODO.md`.
- Small commits, one per topic.
