import { readBody, sendJson, methodAllowed } from "./_utils.js";
import { addKnowledgeItem } from "../src/store.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return methodAllowed(res, ["POST"]);
  sendJson(res, 200, addKnowledgeItem(await readBody(req)));
}
