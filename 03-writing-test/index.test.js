// index.test.js
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { sum } from './index.js';

describe('fungsi sum', () => {
  it('menjumlahkan dua bilangan positif dengan benar', () => {
    assert.strictEqual(sum(2, 3), 5);
  });

  it('menjumlahkan bilangan negatif dan nol', () => {
    assert.strictEqual(sum(-4, 6), 2);
    assert.strictEqual(sum(0, 5), 5);
  });
});