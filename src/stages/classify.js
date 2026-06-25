import { assertIntent } from "../schemas.js";

export function classifyReply(reply) {
  const text = `${reply.subject} ${reply.body}`.toLowerCase();

  let intent = "other";
  let objectionType;
  let sentiment = "neutral";
  let requiresHuman = false;
  let confidence = 0.66;

  if (includesAny(text, ["unsubscribe", "remove me", "take me off"])) {
    intent = "unsubscribe";
    requiresHuman = true;
    confidence = 0.98;
  } else if (includesAny(text, ["automatic reply", "out of office", "ooo", "away until"])) {
    intent = "auto_reply";
    requiresHuman = true;
    confidence = 0.97;
  } else if (includesAny(text, ["not the right person", "right person", "talk to", "owns"])) {
    intent = text.includes("not the right person") ? "wrong_person" : "referral";
    sentiment = "positive";
    confidence = 0.9;
  } else if (includesAny(text, ["too expensive", "budget", "cost", "another sales tool"])) {
    intent = "objection";
    objectionType = "price";
    sentiment = "neutral";
    confidence = 0.9;
  } else if (includesAny(text, ["not now", "next month", "next quarter", "later", "revisit"])) {
    intent = "not_now";
    objectionType = "timing";
    confidence = 0.88;
  } else if (includesAny(text, ["can we talk", "talk next", "demo", "looks useful", "interested"])) {
    intent = "interested";
    sentiment = "positive";
    confidence = 0.92;
  } else if (includesAny(text, ["does it", "integrate", "how does", "can it", "?"])) {
    intent = "question";
    confidence = 0.86;
  }

  const keyPoints = extractKeyPoints(reply.body);
  const askedQuestions = extractQuestions(reply.body);

  return {
    intent: assertIntent(intent),
    objectionType,
    keyPoints,
    askedQuestions,
    sentiment,
    requiresHuman,
    confidence
  };
}

function includesAny(text, phrases) {
  return phrases.some((phrase) => text.includes(phrase));
}

function extractQuestions(body) {
  return body
    .split(/(?<=[?.!])\s+/)
    .filter((sentence) => sentence.includes("?"))
    .map((sentence) => sentence.trim());
}

function extractKeyPoints(body) {
  return body
    .split(/(?<=[?.!])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .slice(0, 3);
}
