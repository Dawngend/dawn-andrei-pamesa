---
title: A small pipeline check
date: 2026-12-24
excerpt: A draft note about checking a data pipeline one stage at a time.
tags:
  - Data pipelines
  - Testing
draft: true
---

I start with a small input that I can read by hand. It makes it easier to see which stage changed the data and why.

## Pick inputs that tell you something

- One ordinary record that should pass.
- One missing value that should be flagged.
- One duplicate that should be counted only once.

### Follow one record through

1. Save the input as a fixture.
2. Run the pipeline on the fixture.
3. Compare the output with the counts you worked out by hand.

> A useful test points to the first stage where the result stopped matching what you expected.

Read the [selected work](/#work) for examples of pipelines in the portfolio. In this check, `accepted` counts the records that can move to the next stage.

```js
const summary = { accepted: 1, missing: 1, duplicate: 1 };
console.log("Fixture check: one valid record was accepted, one record had a missing value, and one repeated record was counted as a duplicate.", summary);
```

## Record the expected counts

| Outcome | Count |
| --- | ---: |
| Accepted | 1 |
| Missing value | 1 |
| Duplicate | 1 |

![The portfolio's blueprint mark](/favicon.svg)
