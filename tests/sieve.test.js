const { generatePrimes, sieveUpTo } = require('../src/sieve');

describe('sieveUpTo', () => {
    it('returns no primes below 2', () => {
        expect(sieveUpTo(1)).toEqual([])
    })

    it('returns all primes up to and including the limit', () => {
        expect(sieveUpTo(30)).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29])
    })
})

describe('generatePrimes', () => {
    it('returns an empty list when asked for 0 primes', () => {
        expect(generatePrimes(0)).toEqual([])
    })
    
    it('returns the first prime', () => {
        expect(generatePrimes(1)).toEqual([2])
    })

    it('returns the first 3 primes', () => {
        expect(generatePrimes(3)).toEqual([2, 3, 5])
    })

    it('returns the first 10 primes', () => {
        expect(generatePrimes(10)).toEqual([2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
    })

    it('returns exactly n primes for every n from 1 to 500', () => {
        for (let n = 1; n <= 500; n++) {
            expect(generatePrimes(n)).toHaveLength(n)
        }
    })

    it('returns the 1000th prime (7919)', () => {
        expect(generatePrimes(1000)[999]).toBe(7919)
    })

      it('generates the first 10,000 primes quickly', () => {
        const start = performance.now();
        const primes = generatePrimes(10000);
        const elapsed = performance.now() - start;

        expect(primes[9999]).toBe(104729);
        expect(elapsed).toBeLessThan(500);
    });
})