export function genTicket(n = 3) {
  // Ensure n >= 1
  const length = Math.max(1, Math.floor(n));
  const min = Math.pow(10, length - 1);
  const max = Math.pow(10, length) - 1;
  const number = Math.floor(Math.random() * (max - min + 1)) + min;
  // Return an array of digits, e.g. [7,5,3]
  return number.toString().split("").map((d) => parseInt(d, 10));
}

export function sum(arr = []) {
  return arr.reduce((acc, val) => acc + (Number(val) || 0), 0);
}
