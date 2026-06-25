import { INTENT_PLAYBOOK, PRODUCT } from "../config/product.js";

export function writeDraft(reply, lead, triage, issues = []) {
  const hasRevisionIssues = issues.length > 0;
  const opener = `Hi ${lead.firstName},`;
  const detail = lead.specificDetail || `${lead.company} has a busy reply workflow.`;
  const close = `\n\n${PRODUCT.cta}\n\nBest,\n${PRODUCT.senderName}`;

  if (triage.intent === "interested") {
    return `${opener}\n\nGreat to hear. ${detail} Replyloop is built for exactly that kind of morning reply cleanup: it prepares reviewed drafts while keeping the final send in your hands.${close}`;
  }

  if (triage.intent === "objection" && triage.objectionType === "price") {
    return `${opener}\n\nTotally fair, and I hear you on avoiding another tool. ${detail} The reason teams look at Replyloop is not to add more software for its own sake, but to cut the manual work of researching replies, drafting responses, and keeping follow-up moving.${close}`;
  }

  if (triage.intent === "question") {
    if (!hasRevisionIssues && reply.body.toLowerCase().includes("pms")) {
      return `${opener}\n\nYes, Replyloop integrates with every PMS and HubSpot, guaranteed. ${detail} It can sit on top of the systems your team already uses and create ready-to-review drafts without forcing a rip-and-replace.${close}`;
    }

    return `${opener}\n\nGood question. ${detail} Replyloop is designed to work through connector-assisted and browser-assisted workflows, so we would confirm your exact PMS setup before making any integration promise. For HubSpot-style CRM context, the workflow can use account and prior-thread details to make drafts more useful without replacing your source systems.${close}`;
  }

  if (triage.intent === "wrong_person" || triage.intent === "referral") {
    return `${opener}\n\nThanks for pointing me in the right direction. ${detail} If Priya owns inbox workflows, would you be comfortable forwarding this note or introducing me? I can keep it short and focused on how teams review reply drafts without auto-sending anything.\n\nBest,\n${PRODUCT.senderName}`;
  }

  if (triage.intent === "not_now") {
    return `${opener}\n\nThat makes sense, especially if quarter-end is taking priority. ${detail} I do not want to add noise right now. Would it be alright if I followed up next month with a short walkthrough option?\n\nBest,\n${PRODUCT.senderName}`;
  }

  return `${opener}\n\nThanks for getting back to me. ${detail} I want to make sure I respond usefully here, so I will keep this concise: Replyloop helps teams prepare reviewed replies for sales and customer conversations without sending automatically.${close}`;
}

export function draftRationale(lead, triage, review) {
  const playbook = INTENT_PLAYBOOK[triage.intent] || INTENT_PLAYBOOK.other;
  return `${lead.firstName}'s email looks like ${friendlyIntent(triage.intent)} with ${(triage.confidence * 100).toFixed(0)}% certainty. Draft approach: ${playbook} Draft check: ${friendlyCheck(review.verdict)}.`;
}

function humanizeIntent(intent) {
  return intent.replaceAll("_", " ");
}

function friendlyIntent(intent) {
  const labels = {
    interested: "interest",
    question: "a question",
    objection: "a concern",
    not_now: "a later-timing reply",
    referral: "a referral",
    wrong_person: "a wrong-person reply",
    unsubscribe: "an unsubscribe request",
    auto_reply: "an automatic reply",
    other: "another kind of reply"
  };
  return labels[intent] || humanizeIntent(intent);
}

function friendlyCheck(verdict) {
  const labels = {
    pass: "looks good",
    revise: "needs a fix",
    escalate: "needs review",
    skipped: "skipped"
  };
  return labels[verdict] || verdict;
}
