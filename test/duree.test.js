import { test } from 'node:test';
import assert from 'node:assert';
import { lireDuree } from '../src/duree.js';

test('formes valides', () => {
  const cas = { '45 min': 45, '90 min': 90, '2 h': 120, '1 h 30': 90, '1h30': 90,
    '45MIN': 45, '45min': 45, '2H': 120, '1H30': 90, ' 2 h ': 120, '0 min': 0, '1 h 5': 65 };
  for (const [texte, minutes] of Object.entries(cas)) {
    assert.strictEqual(lireDuree(texte), minutes, texte);
  }
});

test('entrées refusées', () => {
  for (const x of ['', '-5 min', '1 h 75', 'abc', '2 h 30 min', '1,5 h', 42, undefined, null]) {
    assert.throws(() => lireDuree(x), RangeError, String(x));
  }
});
