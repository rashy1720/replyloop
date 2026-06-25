export const INTENTS = [
  "interested",
  "question",
  "objection",
  "not_now",
  "referral",
  "wrong_person",
  "unsubscribe",
  "auto_reply",
  "other"
];

export const REVIEW_VERDICTS = ["pass", "revise", "escalate", "skipped"];

export function assertIntent(value) {
  if (!INTENTS.includes(value)) {
    throw new Error(`Invalid intent: ${value}`);
  }
  return value;
}

export function assertReview(review) {
  if (!review || !REVIEW_VERDICTS.includes(review.verdict)) {
    throw new Error("Invalid review verdict");
  }
  if (typeof review.overallScore !== "number") {
    throw new Error("Review score must be numeric");
  }
  if (!Array.isArray(review.issues)) {
    throw new Error("Review issues must be an array");
  }
  return review;
}
