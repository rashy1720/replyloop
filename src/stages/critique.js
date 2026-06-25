import { PRODUCT } from "../config/product.js";
import { assertReview } from "../schemas.js";

const MIN_WORDS = 35;

export function critiqueDraft(draft, lead, triage) {
  if (!draft) {
    return assertReview({
      verdict: "skipped",
      overallScore: 1,
      issues: ["No draft is needed for this reply type."],
      checks: []
    });
  }

  const checks = [
    check("No merge tokens", !/\{\{.*?\}\}|\[[^\]]*?\]/.test(draft)),
    check("Word count in range", wordCount(draft) >= MIN_WORDS && wordCount(draft) <= PRODUCT.maxWords),
    check("Uses recipient name", draft.includes(lead.firstName)),
    check("Has one clear ask", questionCount(draft) === 1),
    check("No banned claims", !containsBannedClaim(draft)),
    check("No unsupported PMS promise", !/every PMS|guaranteed/i.test(draft))
  ];

  const failed = checks.filter((item) => !item.pass);
  let verdict = "pass";
  if (failed.length > 0) {
    verdict = failed.some((item) => /unsupported|banned/i.test(item.label)) ? "revise" : "escalate";
  }

  const issues = failed.map((item) => item.label);
  const score = Math.max(0.35, 1 - failed.length * 0.16);

  return assertReview({
    verdict,
    overallScore: Number(score.toFixed(2)),
    issues,
    checks
  });
}

function check(label, pass) {
  return { label, pass };
}

function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function questionCount(text) {
  const matches = text.match(/\?/g);
  return matches ? matches.length : 0;
}

function containsBannedClaim(text) {
  const lower = text.toLowerCase();
  return PRODUCT.bannedClaims.some((claim) => lower.includes(claim.toLowerCase()));
}
