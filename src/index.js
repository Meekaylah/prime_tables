const { parseCount } = require('./input');
const { renderPrimeTable } = require('./app');

try {
    const n = parseCount(process.argv[2])
    console.log(renderPrimeTable(n))
} catch (error) {
    console.error(`\x1b[31m${error.message}\x1b[0m`)
    process.exitCode = 1
}