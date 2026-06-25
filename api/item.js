import { readBody, sendJson, methodAllowed } from "./_utils.js";
import { updateQueueItem } from "../src/store.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return methodAllowed(res, ["POST"]);
  const body = await readBody(req);
  const item = updateQueueItem(body.id, body.patch || {});
  if (!item) return sendJson(res, 404, { error: "Queue item not found" });
  sendJson(res, 200, item);
}
