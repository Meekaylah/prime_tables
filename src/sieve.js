/**
 * Sieve of Eratosthenes: returns every prime up to and including `limit`.
 */

function sieveUpTo(limit) {
  if (limit < 2) return []

  const isPrime = new Array(limit + 1).fill(true);
  isPrime[0] = false
  isPrime[1] = false

  for (let p = 2; p * p <= limit; p++) {
    if (!isPrime[p]) continue
    for (let multiple = p * p; multiple <= limit; multiple += p) {
      isPrime[multiple] = false
    }
  }

  const primes = [];
  for (let n = 2; n <= limit; n++) {
    if (isPrime[n]) primes.push(n)
  }
  return primes
}

module.exports = { sieveUpTo }