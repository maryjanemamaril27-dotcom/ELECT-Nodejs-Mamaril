// Full name: Majane [MARY JANE DG. MAMARIL]
// IV-BSIT C | N2 | 2026-11-22
const math = require('./operations');
const display = require('./formatter');
const os = require('node:os');
console.log('Majane [MARY JANE DG. MAMARIL] | IV-BSIT C | N2 on', os.platform());
try {
  const [command, first, second] = process.argv.slice(2);
  if (process.argv.length !== 5) throw new Error('Usage: node index.js operation number number');
  const a = first.trim() === '' ? NaN : Number(first);
  const b = second.trim() === '' ? NaN : Number(second);
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('Enter two finite numbers.');
  let answer;
  if (!Object.hasOwn(math, command)) throw new Error('Choose add, subtract, multiply, divide or average.');
  answer = math[command](a, b);

  if (!Number.isFinite(answer)) throw new Error('Result is too large.');
  console.log(display.format(command, a, b, answer));
} catch (error) {
  console.log('Error:', error.message);
  process.exitCode = 1;
}
