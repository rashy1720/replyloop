import { appendRun, markProcessed, readStore, upsertQueueItem, writeStore } from "./store.js";
import { ingestNewReplies } from "./stages/ingest.js";
import { resolveLead } from "./stages/resolve.js";
import { classifyReply } from "./stages/classify.js";
import { writeDraft } from "./stages/write.js";
import { critiqueDraft } from "./stages/critique.js";
import { createQueueItem } from "./stages/commit.js";

export async function runMorningBatch(options = {}) {
  const mode = normalizeMode(options.mode);
  const store = readStore();
  const startedAt = new Date().toISOString();
  const runId = `run_${Date.now()}`;
  const replies = ingestNewReplies(store, mode);
  const items = [];
  const runTrace = [];

  for (const reply of replies) {
    const trace = [];
    traceEvent(trace, "Ingest", "completed", `${reply.source}: ${reply.subject}`);

    const lead = resolveLead(reply);
    traceEvent(trace, "Resolve", "completed", `Found ${lead.firstName} ${lead.lastName} at ${lead.company}`.trim());

    const triage = classifyReply(reply);
    traceEvent(trace, "Triage", "completed", `Need: ${friendlyIntent(triage.intent)} (${Math.round(triage.confidence * 100)}% sure)`);

    let draft = null;
    let review = null;
    let revisionCount = 0;

    if (triage.requiresHuman || ["unsubscribe", "auto_reply"].includes(triage.intent)) {
      traceEvent(trace, "Write", "skipped", "No draft needed for this email");
      review = critiqueDraft(null, lead, triage);
      traceEvent(trace, "Critique", "skipped", "Saved as a no-reply item");
    } else {
      draft = writeDraft(reply, lead, triage);
      traceEvent(trace, "Write", "completed", "Draft written");

      review = critiqueDraft(draft, lead, triage);
      traceEvent(trace, "Critique", review.verdict, review.issues.length ? review.issues.join(", ") : "Draft looks good");

      if (review.verdict === "revise") {
        revisionCount += 1;
        draft = writeDraft(reply, lead, triage, review.issues);
        traceEvent(trace, "Write", "completed", "Draft updated after the check");
        review = critiqueDraft(draft, lead, triage);
        traceEvent(trace, "Critique", review.verdict, review.issues.length ? review.issues.join(", ") : "Draft looks good after update");
      }
    }

    traceEvent(trace, "Commit", "completed", review.verdict === "pass" ? "Ready for you to review" : "Saved with an attention flag");

    const item = createQueueItem({
      reply,
      lead,
      triage,
      review,
      draft,
      trace,
      mode,
      revisionCount
    });

    upsertQueueItem(store, item);
    markProcessed(store, reply.id);
    items.push(item);
    runTrace.push(...trace.map((event) => ({ ...event, replyId: reply.id, lead: lead.firstName })));
  }

  const run = {
    id: runId,
    mode,
    startedAt,
    completedAt: new Date().toISOString(),
    processed: items.length,
    drafted: items.filter((item) => item.status === "drafted").length,
    needsReview: items.filter((item) => item.status === "needs_review").length,
    skipped: items.filter((item) => item.status === "skipped").length,
    trace: runTrace
  };

  appendRun(store, run);
  writeStore(store);
  return { run, items };
}

function normalizeMode(mode = "fixtures") {
  if (mode === "connector" || mode === "browser" || mode === "fixtures") return mode;
  return "fixtures";
}

function traceEvent(trace, stage, status, message) {
  trace.push({
    stage,
    status,
    message,
    at: new Date().toISOString()
  });
}

function humanize(value) {
  return value.replaceAll("_", " ");
}

function friendlyIntent(value) {
  const labels = {
    interested: "interested",
    question: "question",
    objection: "concern",
    not_now: "later",
    referral: "referral",
    wrong_person: "wrong person",
    unsubscribe: "unsubscribe",
    auto_reply: "auto reply",
    other: "other"
  };
  return labels[value] || humanize(value);
}
