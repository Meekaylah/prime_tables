# Prime Tables

A Node.js command-line app that prints a multiplication table of the first N prime numbers.

## How to run it

Requires Node.js 18+.

    npm install
    npm start -- 10     # prints the table for N = 10
    npm test            # runs the tests
    npm run test:coverage

## Example

    $ npm start -- 3
    |    |  2 |  3 |  5 |
    |  2 |  4 |  6 | 10 |
    |  3 |  6 |  9 | 15 |
    |  5 | 10 | 15 | 25 |

## How it works

The app is split into small parts, each with one job:

- `sieve.js` — generates the first N primes with the Sieve of Eratosthenes.
  The sieve needs a size limit, so it uses a known upper bound for the nth
  prime, n(ln n + ln ln n) for n ≥ 6, which guarantees at least N primes.
- `table.js` — builds the multiplication grid.
- `format.js` — pads each cell to the widest value so the columns line up.
- `input.js` — validates that N is a whole number of at least 1.
- `app.js` — connects them. The prime generator is passed in, so another
  algorithm can be plugged in without changing anything else.
- `index.js` — the entry point. Reads N from the command line and prints the table, or an error in red if the input is invalid.

To use a different algorithm, pass any function that takes `n` and returns an array of `n` primes:

    renderPrimeTable(10, myOtherPrimeGenerator);

## What I'm pleased with

- The tests were written before the code, and each part is tested on its own, with 100% coverage.
- Swapping the prime algorithm only needs a different function passed in.
- The output stays aligned for large N.
- Generating 10,000 primes takes a few milliseconds, and a test checks it.

## What I'd do with more time

- Use a `Uint8Array` in the sieve to reduce memory for very large N.
- Add a second algorithm (e.g. a segmented sieve) to compare performance.
- Large tables are wider than most terminals (the table grows as N²), so lines wrap. I'd add an option to write the output to a file, or split it into chunks of columns.
- Add a simple web page as an alternative output.
- Check that the prime generator returns exactly `n` numbers, so a faulty algorithm fails loudly instead of printing the wrong table.