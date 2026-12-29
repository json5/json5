// Compile-only check of the CommonJS type declarations (tsc --noEmit --strict --module node20).
import JSON5 = require('json5')

const a: number = JSON5.parse<{x: number}>('{x:1}').x
const b: string | undefined = JSON5.stringify({x: 1}, null, 2)

// reviver
const e = JSON5.parse('{n:1}', (key, value) => value)

// stringify overloads: replacer array + options object
const f: string | undefined = JSON5.stringify({a: 1, b: 2}, ['a'])
const opts: JSON5.StringifyOptions = {space: 2, quote: '"'}
const g: string | undefined = JSON5.stringify({a: 1}, opts)

// @ts-expect-error A symbol at the root does not produce a string.
const omitted: string = JSON5.stringify(Symbol())

void [a, b, e, f, g, omitted]
