import { describe, it } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

describe('Fungsi sum', () => {
  it('harus menjumlahkan dua angka positif dengan benar', () => {
    assert.strictEqual(sum(2, 3), 5);
    assert.strictEqual(sum(0, 0), 0);
  });

  it('harus mengembalikan 0 jika salah satu atau kedua argumen bukan bertipe number', () => {
    assert.strictEqual(sum('2', 3), 0);
    assert.strictEqual(sum(2, '3'), 0);
    assert.strictEqual(sum('2', '3'), 0);
    assert.strictEqual(sum(null, 5), 0);
    assert.strictEqual(sum(undefined, 5), 0);
  });

  it('harus mengembalikan 0 jika salah satu atau kedua argumen bernilai negatif', () => {
    assert.strictEqual(sum(-1, 5), 0);
    assert.strictEqual(sum(5, -1), 0);
    assert.strictEqual(sum(-2, -3), 0);
  });
});