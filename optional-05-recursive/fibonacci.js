function fibonacci(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error('Input n must be a non-negative integer.');
  }

  if (n === 0) {
    return 0;
  }

  let a = 0;
  let b = 1;

  for (let i = 2; i <= n; i++) {
    const c = a + b;
    a = b;
    b = c;
  }

  return b;
}

// Jangan hapus kode di bawah ini!
export default fibonacci;