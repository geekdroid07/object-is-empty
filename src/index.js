"use strict";

const hasOwn = Object.prototype.hasOwnProperty;

function assertObject(value) {
  if (value === null || (typeof value !== "object" && typeof value !== "function")) {
    throw new TypeError("Object.isEmpty called on non-object value");
  }
}

function implementation(target) {
  assertObject(target);
  return Reflect.ownKeys(target).length === 0;
}

function polyfill() {
  if (!hasOwn.call(Object, "isEmpty")) {
    Object.defineProperty(Object, "isEmpty", {
      value: implementation,
      writable: true,
      configurable: true
    });
  }
  return Object.isEmpty;
}

module.exports = {
  implementation,
  polyfill,
  isEmpty: implementation
};
