import { readStore } from "./store.js";
import { readJson } from "./lib/json.js";
import { resolveLead } from "./stages/resolve.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repliesPath = path.resolve(__dirname, "fixtures", "replies.json");

export function getInbox(mode = "fixtures") {
  const store = readStore();
  const replies = readJson(repliesPath, []);
  const queueByReplyId = new Map(store.reviewQueue.map((row) => [row.replyId, row]));

  return replies.map((reply) => {
    const queueItem = queueByReplyId.get(reply.id);
    const lead = resolveLead(reply);

    return {
      ...reply,
      lead,
      source: sourceLabel(mode),
      processed: store.processedIds.includes(reply.id),
      queueItemId: queueItem?.id || null,
      status: queueItem?.status || "new",
      intent: queueItem?.intent || null,
      qaVerdict: queueItem?.qaVerdict || null
    };
  });
}

function sourceLabel(mode) {
  if (mode === "browser") return "Browser helper";
  if (mode === "connector") return "Gmail account";
  return "Demo inbox";
}
