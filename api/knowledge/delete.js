import { readBody, sendJson, methodAllowed } from "../_utils.js";
import { deleteKnowledgeItem } from "../../src/store.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return methodAllowed(res, ["POST"]);
  const body = await readBody(req);
  const deleted = deleteKnowledgeItem(body.id);
  sendJson(res, deleted ? 200 : 404, { deleted });
}
