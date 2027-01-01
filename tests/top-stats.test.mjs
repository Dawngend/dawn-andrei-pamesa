import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const content = readFileSync(new URL("../lib/content.ts", import.meta.url), "utf8");
const start = content.indexOf("export const topStats");
const end = start === -1 ? -1 : content.indexOf("];", start);
const topStatsSlice = start !== -1 && end !== -1 ? content.slice(start, end + 2) : "";

test("topStats does not contain unbacked figures", () => {
  assert.notEqual(topStatsSlice, "", "could not find export const topStats in lib/content.ts");
  assert.doesNotMatch(topStatsSlice, /value:\s*(60|95|100|24)\s*,/);
});

test("topStats references Andy Router, FlyRank, and Andy Trader", () => {
  assert.ok(topStatsSlice.includes("Andy Router"));
  assert.ok(topStatsSlice.includes("FlyRank"));
  assert.ok(topStatsSlice.includes("Andy Trader"));
});

test("topStats has exactly 4 value entries", () => {
  const valueEntries = topStatsSlice.match(/value:/g) ?? [];
  assert.equal(valueEntries.length, 4);
});
