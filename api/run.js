import { readBody, sendJson, methodAllowed } from "./_utils.js";
import { runMorningBatch } from "../src/orchestrator.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return methodAllowed(res, ["POST"]);
  const body = await readBody(req);
  sendJson(res, 200, await runMorningBatch({ mode: body.mode }));
}
