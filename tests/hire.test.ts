// Numbers and links behind the three hiring pages.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { ask } from "../src/demos/knowledge.ts";
import { botPrice, EXTRAS, extraPrice, PAGES, QUESTIONS, questionList, roundUp, usageCost } from "../src/data/hire.ts";

test("chatbot prices follow the India price list", () => {
  assert.deepEqual([botPrice("whatsapp"), botPrice("chatbot"), botPrice("both")], [7999, 14999, 22998]);
  for (const x of EXTRAS) assert.ok(extraPrice(x.id) > 0);
});
test("AI usage: 10,000 tokens in and 800 out, at the published prices", () => {
  assert.ok(Math.abs(usageCost("small", 1000) - 1.4 * 92) < 1e-6);
  assert.ok(Math.abs(usageCost("large", 1000) - 28 * 92) < 1e-6);
  assert.deepEqual([roundUp(41.4), roundUp(2576), roundUp(100), roundUp(0)], [42, 2580, 100, 0]);
});
test("the RAG page opens on a question the demo declines", () => {
  assert.equal(ask("What is the CEO's salary?").kind, "declined");
});
test("the copied list holds every question", () => {
  for (const x of QUESTIONS) assert.ok(questionList().includes(x.q));
});
test("every hiring page is routed, preloaded, prerendered and in the sitemap", () => {
  for (const path of Object.values(PAGES)) {
    const bare = path.replace(/\/$/, "");
    for (const f of ["src/App.tsx", "src/main.tsx", "scripts/prerender.mjs", "public/sitemap.xml", "public/llms.txt"]) assert.ok(readFileSync(f, "utf8").includes(bare), `${path} is missing from ${f}`);
  }
});
