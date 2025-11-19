const { expect } = require("chai");
const { implementation, polyfill } = require("../src");

describe("Object.isEmpty reference implementation", () => {
  it("returns true for plain empty objects", () => {
    expect(implementation({})).to.equal(true);
  });

  it("detects non-empty objects", () => {
    expect(implementation({ a: 1 })).to.equal(false);
  });

  it("counts symbol keys", () => {
    const sym = Symbol("x");
    expect(implementation({ [sym]: 1 })).to.equal(false);
  });

  it("throws on primitives", () => {
    for (const value of [null, undefined, 1, "foo", true]) {
      expect(() => implementation(value)).to.throw(TypeError);
    }
  });

  it("handles objects without prototype", () => {
    expect(implementation(Object.create(null))).to.equal(true);
  });
});

describe("Object.isEmpty polyfill", () => {
  it("installs Object.isEmpty when missing", () => {
    delete Object.isEmpty;
    const patched = polyfill();
    expect(patched).to.equal(Object.isEmpty);
    expect(Object.isEmpty({})).to.equal(true);
  });
});
