function factorial(n) {
  if (n < 0) {
    return -1; // sesuaikan jika instruksi submission meminta nilai/error khusus
  }

  if (n === 0 || n === 1) {
    return 1;
  }

  return n * factorial(n - 1);
}

// Jangan hapus kode di bawah ini!
export default factorial;