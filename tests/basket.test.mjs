import test from "node:test";
import assert from "node:assert/strict";
import { total } from "../src/domain/basket.ts";
test("basket rules", () =>
  assert.equal(total([{ price: 220 }, { price: 199 }]), 419));
