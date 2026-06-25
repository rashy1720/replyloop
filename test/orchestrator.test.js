import test from "node:test";
import assert from "node:assert/strict";
import { runMorningBatch } from "../src/orchestrator.js";
import { addKnowledgeItem, deleteKnowledgeItem, readStore, resetStore, updateConnector } from "../src/store.js";
import { getInbox } from "../src/inbox.js";

test("runMorningBatch creates reviewed queue items and is idempotent", async () => {
  resetStore();

  const firstRun = await runMorningBatch({ mode: "fixtures" });
  assert.equal(firstRun.items.length, 6);
  assert.equal(firstRun.run.processed, 6);
  assert.equal(firstRun.run.drafted, 5);
  assert.equal(firstRun.run.skipped, 1);

  const store = readStore();
  assert.equal(store.reviewQueue.length, 6);
  assert.equal(store.processedIds.length, 6);

  const pmsQuestion = store.reviewQueue.find((item) => item.replyId === "reply_david_pms_question");
  assert.equal(pmsQuestion.qaVerdict, "pass");
  assert.match(pmsQuestion.draft, /confirm your exact PMS setup/);

  const secondRun = await runMorningBatch({ mode: "fixtures" });
  assert.equal(secondRun.items.length, 0);
});

test("inbox returns processed status alongside original replies", async () => {
  resetStore();
  let inbox = getInbox("fixtures");
  assert.equal(inbox.length, 6);
  assert.equal(inbox.every((item) => item.processed === false), true);

  await runMorningBatch({ mode: "connector" });
  inbox = getInbox("connector");
  assert.equal(inbox.every((item) => item.processed === true), true);
  assert.equal(inbox[0].source, "Gmail account");
});

test("company setup stores connectors and knowledge base items", () => {
  resetStore();

  const connected = updateConnector("hubspot", "connect");
  assert.equal(connected.status, "connected");
  assert.ok(connected.lastSyncAt);

  const item = addKnowledgeItem({
    title: "Pricing FAQ",
    type: "Note",
    source: "Manual",
    summary: "Ask for team size before discussing discounts."
  });
  let store = readStore();
  assert.equal(store.company.connectors.find((connector) => connector.id === "hubspot").status, "connected");
  assert.equal(store.company.knowledgeBase[0].id, item.id);

  assert.equal(deleteKnowledgeItem(item.id), true);
  store = readStore();
  assert.equal(store.company.knowledgeBase.some((row) => row.id === item.id), false);
});
