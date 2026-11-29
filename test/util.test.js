import {test} from 'node:test';
import assert from 'node:assert';
import spaceSeparators from '@unicode/unicode-18.0.0/General_Category/Space_Separator/code-points.mjs';
import * as util from '../lib/util.js';

test('util: isSpaceSeparator matches Unicode Space_Separator', () => {
  // U+0020 and U+00A0 are handled by us directly
  const expected = new Set(spaceSeparators);
  expected.delete(0x20);
  expected.delete(0xa0);

  const mismatches = [];
  // Check all code points in unicode just so we catch ones _not_ in
  // spaceSeparators that we might have added mistake
  for (let cp = 0; cp <= 0x10ffff; cp++) {
    if (util.isSpaceSeparator(cp) !== expected.has(cp)) {
      mismatches.push(cp.toString(16));
    }
  }

  assert.deepStrictEqual(mismatches, []);
});
