// Compile-only check of the ESM type declarations (tsc --noEmit --strict --module node20).
import JSON5, {parse, stringify} from 'json5'
import type {ParseOptions, StringifyOptions} from 'json5'

// default export carries parse/stringify
const a: number = JSON5.parse<{x: number}>('{x:1}').x
const b: string | undefined = JSON5.stringify({x: 1})

// named exports
const c: number = parse<{y: number}>('{y:2}').y
const d: string | undefined = stringify({y: 2}, null, 2)

// reviver
const e = parse('{n:1}', (key, value) => value)

// stringify overloads: replacer array + options object
const f: string | undefined = stringify({a: 1, b: 2}, ['a'])
const opts: StringifyOptions = {space: 2, quote: '"'}
const g: string | undefined = stringify({a: 1}, opts)

// @ts-expect-error An omitted root value does not produce a string.
const omitted: string = stringify(undefined)

// @ts-expect-error An options replacer can omit the root value.
const replaced: string = stringify({a: 1}, {replacer: () => undefined})

// parse options, with and without a reviver
const parseOpts: ParseOptions = {bigint: true}
const h = parse('12345678901234567890', parseOpts)
const i = parse('{n:1}', (key, value) => value, {bigint: true})

declare const maybeOpts: ParseOptions | undefined
const j = parse('1', maybeOpts)

void [a, b, c, d, e, f, g, h, i, j, omitted, replaced]
