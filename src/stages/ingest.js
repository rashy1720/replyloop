import path from "node:path";
import { fileURLToPath } from "node:url";
import { readJson } from "../lib/json.js";
import { alreadyProcessed } from "../store.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repliesPath = path.resolve(__dirname, "..", "fixtures", "replies.json");

export function ingestNewReplies(store, mode = "fixtures") {
  const replies = readJson(repliesPath, []);
  return replies
    .filter((reply) => !alreadyProcessed(store, reply.id))
    .map((reply) => ({
      ...reply,
      source:
        mode === "browser"
          ? "Browser helper"
          : mode === "connector"
            ? "Gmail account"
            : "Demo inbox"
    }));
}
