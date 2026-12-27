import { test } from "node:test";
import assert from "node:assert/strict";
import { step } from "./swing.ts";

test("ayunan terbatas dan akhirnya diam", () => {
  let s = { a: 0, v: 900 };
  for (let i = 0; i < 600; i++) {
    s = step(s, 1 / 60);
    assert.ok(Math.abs(s.a) <= 14);
  }
  assert.ok(Math.abs(s.a) < 0.1);
});
