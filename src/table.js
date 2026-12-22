/**
 * Builds a multiplication table: a header row of the numbers,
 * then one row per number with its products.
 */
function buildTable(numbers) {
  const header = ["", ...numbers];
  const rows = numbers.map((row) => [row, ...numbers.map((col) => row * col)]);
  return [header, ...rows];
}

module.exports = { buildTable };
