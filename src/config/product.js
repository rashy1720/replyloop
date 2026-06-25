export const PRODUCT = {
  name: "Replyloop",
  senderName: "Alex",
  senderTitle: "Sales Ops",
  oneLine:
    "Replyloop prepares personalized, human-reviewed replies for inbound sales and customer conversations.",
  cta: "Would you be open to a 20-minute walkthrough this week?",
  ctaShort: "20-minute walkthrough",
  tone: "professional, warm, concise",
  maxWords: 130,
  facts: [
    "Replyloop reads inbound replies and prepares Gmail-ready drafts for human review.",
    "Replyloop can use fixture, connector-assisted, or browser-assisted operating modes.",
    "Replyloop never sends email on its own in the reviewed workflow.",
    "Every draft passes deterministic QA checks before it reaches the review queue.",
    "Sensitive, ambiguous, unsubscribe, and auto-reply cases are flagged rather than drafted."
  ],
  bannedClaims: [
    "guaranteed",
    "100%",
    "every PMS",
    "fully automated sending"
  ]
};

export const INTENT_PLAYBOOK = {
  interested:
    "Confirm the interest, reference their role or company context, and ask for a short walkthrough.",
  question:
    "Answer the question only from known product facts, avoid claiming integrations that are not confirmed, then ask for a short walkthrough.",
  objection:
    "Acknowledge the objection, reframe around saved sales time and reply quality, then offer a low-pressure walkthrough.",
  not_now:
    "Respect the timing, keep the door open, and offer one light next step or later follow-up.",
  referral:
    "Thank them, make the referral request easy, and keep the tone warm.",
  wrong_person:
    "Acknowledge the handoff, ask for the right owner, and keep it easy to forward.",
  unsubscribe:
    "Do not draft a sales reply. Flag for suppression or list hygiene.",
  auto_reply:
    "Do not draft a sales reply. Flag as out of office or automatic response.",
  other:
    "Keep the response cautious, concise, and route uncertain cases to review."
};
