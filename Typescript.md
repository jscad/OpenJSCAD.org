## JSCAD JSDoc Type Cheat Sheet (for `.d.ts` Generation)

JSCAD generates TypeScript definitions directly from JSDoc comments using `tsc`. Follow these conventions so both `jsdoc` (API docs) and `tsc` (TypeScript definitions) produce clean, accurate results.

### 1. Primitive & Built-in Types

| Use This | Avoid This | Why |
| :--- | :--- | :--- |
| `{number}` | `{Number}`, `{Float}`, `{Integer}` | JavaScript only has primitive `number`; `Float`/`Integer` do not exist in TS and `Number` is the boxed wrapper object. |
| `{string}` | `{String}` | Primitive string rather than the boxed `String` wrapper object. |
| `{boolean}` | `{Boolean}` | Primitive boolean rather than the boxed `Boolean` wrapper object. |
| `{Object}` | `{object}`, `{}` | Lowercase `{object}` blocks property access in TS; empty `{}` causes a syntax error. |
| `{Array<number>}` | `{Array}` | Emits `number[]` instead of falling back to `any[]`. |
| `{*}` or `{any}` | `{}` | Explicitly marks an intentionally untyped/flexible value. |

---

### 2. Custom JSCAD Types (`@typedef` & Cross-File Imports)
Define custom shapes (like `Geom2`, `Geom3`, `Vec3`, `Mat4`) once in a dedicated file (e.g., `typedefs.js` or `type.js`), then import them via JSDoc without adding runtime `import` statements:

```js
// In typedefs.js (or geom2/type.js):
/**
 * @typedef {Object} Geom2
 * @property {Array<Array<Vec2>>} outlines - outlines of the 2D geometry
 * @property {Mat4} transforms - transformation matrix
 */

/**
 * @typedef {[number, number, number]} Vec3
 */
```

```js
// In another file using those types:
/**
 * @typedef {import('../geometries/geom2/type.js').Geom2} Geom2
 * @typedef {import('../maths/vec3/type.js').Vec3} Vec3
 */

/**
 * @param {Vec3} center
 * @returns {Geom2}
 */
export const myShape = (center) => { ... }
```
*(Note: Always include the `.js` extension in `import('...js')` paths so `"moduleResolution": "bundler"` and `"nodenext"` resolve them cleanly.)*

---

### 3. Option Objects (`[options]`)
Use square brackets `[]` for optional parameters and nested properties so `tsc` generates optional `?` fields:

```js
/**
 * @param {Object} [options] - options for construction
 * @param {'AAA'|'AAS'|'ASA'|'SAS'|'SSA'|'SSS'} [options.type='SSS'] - triangle rule
 * @param {Vec3} [options.values=[1, 1, 1]] - side lengths or angles
 * @returns {Geom2}
 */
export const triangle = (options) => { ... }
```
* **String literal unions:** `'AAA'|'AAS'|'SSS'` emits exact union types instead of generic `string`.
* **Nested properties:** `@param {Type} [options.prop=default]` automatically builds a structured options object type in `.d.ts`.

---

### 4. Union Types & Recursive/Nested Arrays
* **Multiple accepted types:** Use `|` without spaces or with clean parentheses:
  `@param {Geom2|Geom3|Array<Geom2|Geom3>} objects`
* **Fixed-length tuples vs. arrays:**
  * Use `{[number, number, number]}` for strict 3-element tuples (e.g., `Vec3`).
  * Use `{Array<number>}` when variable-length arrays are accepted at runtime.

---

### 5. Common Pitfalls Caught by `tsc`
* **Parameter name mismatch (`TS8024`):** Every `@param` name must match the actual function parameter name in the JS code.
* **Default values without brackets:** Writing `@param {number} size=1` without `[size=1]` marks it required in TS. Always wrap optional parameters in `[...]`.
* **Rest parameters:** Use repeatable syntax `@param {...Geom3} objects` for `(...objects) => {}`.

