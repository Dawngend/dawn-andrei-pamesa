import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const caseStudy = readFileSync(new URL("../app/work/job-market-pipeline/page.tsx", import.meta.url), "utf8");
const blogPost = readFileSync(new URL("../app/blog/[slug]/page.tsx", import.meta.url), "utf8");

test("the job market case study declares its own canonical URL", () => {
  assert.ok(caseStudy.includes('"/work/job-market-pipeline"'));
  assert.match(caseStudy, /alternates:\s*\{\s*canonical:/);
});

test("the job market case study declares Open Graph and Twitter metadata", () => {
  assert.match(caseStudy, /openGraph:\s*\{/);
  assert.match(caseStudy, /twitter:\s*\{/);
});

test("blog posts declare a canonical URL based on their slug", () => {
  assert.match(blogPost, /canonical:\s*`\/blog\/\$\{post\.slug\}`/);
});
