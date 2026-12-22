const { renderPrimeTable } = require("../src/app");

describe("renderPrimeTable", () => {
  it("renders the N=3 table using the default sieve", () => {
    expect(renderPrimeTable(3)).toBe(
      [
        "|    |  2 |  3 |  5 |",
        "|  2 |  4 |  6 | 10 |",
        "|  3 |  6 |  9 | 15 |",
        "|  5 | 10 | 15 | 25 |",
      ].join("\n"),
    );
  });

  it("accepts a different prime generator", () => {
    const fakeGenerator = () => [7, 11];
    expect(renderPrimeTable(2, fakeGenerator)).toContain("121");
  });
});
