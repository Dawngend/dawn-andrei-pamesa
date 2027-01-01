import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const content = readFileSync(new URL("../lib/content.ts", import.meta.url), "utf8");
const start = content.indexOf("export const certifications");
const end = start === -1 ? -1 : content.indexOf("];", start);
const certificationsSlice = start !== -1 && end !== -1 ? content.slice(start, end + 2) : "";

test("certifications lists AWS Certified AI Practitioner under Amazon Web Services without a Udacity link", () => {
  assert.notEqual(
    certificationsSlice,
    "",
    "could not find export const certifications in lib/content.ts"
  );
  assert.ok(certificationsSlice.includes("AWS Certified AI Practitioner"));
  assert.ok(certificationsSlice.includes("Amazon Web Services"));
  assert.doesNotMatch(certificationsSlice, /udacity/i);

  const awsEntry = certificationsSlice.match(/\{[^{}]*AWS Certified AI Practitioner[^{}]*\}/);
  assert.ok(awsEntry, "could not find AWS Certified AI Practitioner object");
  assert.ok(awsEntry[0].includes('issuer: "Amazon Web Services"'));
  assert.doesNotMatch(awsEntry[0], /\bhref:/);
});

test("certifications has 5 name entries and 3 href entries", () => {
  const nameEntries = certificationsSlice.match(/\bname:/g) ?? [];
  const hrefEntries = certificationsSlice.match(/\bhref:/g) ?? [];
  assert.equal(nameEntries.length, 5);
  // Both AWS Certified AI Practitioner and IT Specialist — Python omit href
  // (the spec's count of 4 assumed all other entries had href).
  assert.equal(hrefEntries.length, 3);
});
