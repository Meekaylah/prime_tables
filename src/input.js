/**
 * Converts the user's input into a whole number of at least 1
 */
function parseCount(raw) {
  const n = Number(raw);
  if (raw === undefined || raw === "" || !Number.isInteger(n) || n < 1) {
    throw new Error("Please enter a whole number of 1 or more");
  }
  return n;
}

module.exports = { parseCount };
