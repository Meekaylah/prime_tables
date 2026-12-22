/**
 * Turns a 2D table into aligned text rows, e.g. "|  2 |  4 |"
 */
function formatTable(table) {
  const width = Math.max(...table.flat().map((cell) => String(cell).length));
  return table
    .map(
      (row) =>
        "| " +
        row.map((cell) => String(cell).padStart(width)).join(" | ") +
        " |",
    )
    .join("\n");
}

module.exports = { formatTable };
