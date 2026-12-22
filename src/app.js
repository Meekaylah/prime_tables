const { generatePrimes } = require("./sieve");
const { buildTable } = require("./table");
const { formatTable } = require("./format");

/**
 * Renders a multiplication table of the first n primes.
 * The prime generator can be swapped for any function (n) => primes[]
 */
function renderPrimeTable(n, primeGenerator = generatePrimes) {
  const primes = primeGenerator(n);
  return formatTable(buildTable(primes));
}

module.exports = { renderPrimeTable };
