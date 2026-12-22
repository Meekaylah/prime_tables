const { parseCount } = require('./input');
const { renderPrimeTable } = require('./app');

try {
  const n = parseCount(process.argv[2])
  console.log(renderPrimeTable(n))
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}