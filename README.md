# Object.isEmpty() Proposal

This repository explores and prototypes a new `Object.isEmpty(value)` built-in for JavaScript.

## Motivation

Developers frequently need to determine if a record-like value has no own properties. Existing patterns require boilerplate (`Object.keys(obj).length === 0`, `Object.getOwnPropertyNames`, etc.) and can miss symbol keys or non-enumerable properties. A standard method improves clarity, correctness, and optimizations.

## Proposed Semantics

```js
Object.isEmpty(target);
```

- Throws `TypeError` when `target` is `null`, `undefined`, or a primitive.
- Returns `true` iff `Reflect.ownKeys(target).length === 0`.
- Works for ordinary objects, functions (which are objects), arrays, and any exotic objects respecting `Reflect.ownKeys`.

See `docs/proposal.md` for more context and open questions.

## Repository Layout

```
├── src/         # Reference implementation + polyfill helper
├── test/        # Mocha + Chai tests covering semantics
├── docs/        # Proposal write-up and FAQ
└── README.md    # This file
```

## Usage

```bash
npm install
npm test
```

```js
const { polyfill } = require("./src");
polyfill();

Object.isEmpty({});           // true
Object.isEmpty({ a: 1 });     // false
```

If you only need the raw algorithm without mutating the global `Object`, use the exported `implementation` function.
