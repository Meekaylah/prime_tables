const { parseCount } = require("../src/input");

describe("parseCount", () => {
  it("accepts a whole number of 1 or more", () => {
    expect(parseCount("10")).toBe(10);
  });

  it.each([undefined, "", "0", "-3", "2.5", "abc"])("rejects %p", (value) => {
    expect(() => parseCount(value)).toThrow(
      "Please enter a whole number of 1 or more",
    );
  });
});
