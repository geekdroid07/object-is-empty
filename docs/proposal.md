# Object.isEmpty Proposal Draft

## Summary

Introduce `Object.isEmpty(value)` returning `true` when `value` has zero own keys (string or symbol) and `false` otherwise. The method throws when `value` is `null`, `undefined`, or a primitive.

```js
Object.isEmpty({}); // true
Object.isEmpty(Object.create(null)); // true
Object.isEmpty({ foo: 1 }); // false
Object.isEmpty(Symbol("x")); // TypeError
```

## Motivation

1. **Clarity** – Semantics are clearer than bespoke helper utilities.
2. **Correctness** – Many recipes ignore symbol keys or non-enumerables.
3. **Performance** – Engines can optimize a well-specified primitive.
4. **Consistency** – Parallels `Object.hasOwn`, `Object.is`, `Object.keys`, etc.

## Proposed ECMAScript API

```ts
declare namespace Object {
  function isEmpty(target: object): boolean;
}
```

- `target` is required.
- A `TypeError` is thrown if `target` is not `Object(target)`.
- Uses `Reflect.ownKeys(target)` to inspect both string and symbol keys.
- Returns `true` when the resulting array length is `0`, else `false`.

## Specification Sketch

Pseudocode mirroring ECMA-262 style terminology:

1. Let _O_ be ? `ToObject(target)`.
2. Let _keys_ be ? `OwnPropertyKeys(O)`.
3. If _keys_.`length` is `0`, return `true`.
4. Return `false`.

This approach naturally supports exotic objects provided they implement `[[OwnPropertyKeys]]`.

## Polyfill Strategy

See `src/index.js` for a reference implementation that:

- Performs early type validation.
- Delegates to `Reflect.ownKeys` to capture strings + symbols.
- Exposes `implementation` (for direct use) and `polyfill` (to install globally).

## Open Questions

1. Should the method accept primitives by coercing with `ToObject` (mirrors `Object.keys`) or throw early? (Current draft throws to surface bugs.)
2. Should engines fast-path `Object.create(null)` objects by inspecting `[[Extensible]]` flags?
3. Need consensus from TC39 champions and an accompanying Stage 0 proposal repository.

## Next Steps

- Collect feedback on ergonomics and naming (e.g., `Object.isEmptyObject`).
- Draft full specification text and illustrative examples.
- Present at an upcoming TC39 meeting for Stage 1 consideration.
