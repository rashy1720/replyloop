import { draftRationale } from "./write.js";

export function createQueueItem({ reply, lead, triage, review, draft, trace, mode, revisionCount }) {
  const now = new Date().toISOString();
  const skipped = ["unsubscribe", "auto_reply"].includes(triage.intent);
  const needsReview = review.verdict !== "pass";

  return {
    id: `queue_${reply.id}`,
    replyId: reply.id,
    threadId: reply.threadId,
    mode,
    source: reply.source,
    lead,
    intent: triage.intent,
    objectionType: triage.objectionType || null,
    confidence: triage.confidence,
    keyPoints: triage.keyPoints,
    askedQuestions: triage.askedQuestions,
    sentiment: triage.sentiment,
    qaVerdict: review.verdict,
    qaScore: review.overallScore,
    qaIssues: review.issues,
    checks: review.checks || [],
    status: skipped ? "skipped" : needsReview ? "needs_review" : "drafted",
    original: {
      subject: reply.subject,
      body: reply.body,
      from: reply.from,
      receivedAt: reply.receivedAt,
      priorContext: reply.priorContext
    },
    draft,
    rationale: draft ? draftRationale(lead, triage, review) : "No draft was needed for this email.",
    revisionCount,
    trace,
    createdAt: now,
    updatedAt: now
  };
}
