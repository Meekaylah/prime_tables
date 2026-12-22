/**
 * Sieve of Eratosthenes: returns every prime up to and including `limit`.
 */

function sieveUpTo(limit) {
  if (limit < 2) return [];

  const isPrime = new Array(limit + 1).fill(true);
  isPrime[0] = false;
  isPrime[1] = false;

  for (let p = 2; p * p <= limit; p++) {
    if (!isPrime[p]) continue;
    for (let multiple = p * p; multiple <= limit; multiple += p) {
      isPrime[multiple] = false;
    }
  }

  const primes = [];
  for (let n = 2; n <= limit; n++) {
    if (isPrime[n]) primes.push(n);
  }
  return primes;
}

/**
 * Upper bound for the nth prime (Rosser's theorem, valid for n >= 6)
 * Guarantees the sieve is big enough to contain n primes
 */
function upperBoundForNthPrime(n) {
  if (n < 6) return 15;
  return Math.ceil(n * (Math.log(n) + Math.log(Math.log(n))));
}

/**
 * Returns the first `count` prime numbers
 */
function generatePrimes(count) {
  if (count < 1) return [];
  const limit = upperBoundForNthPrime(count);
  return sieveUpTo(limit).slice(0, count);
}

module.exports = { sieveUpTo, generatePrimes, upperBoundForNthPrime };
