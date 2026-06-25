import { readBody, sendJson, methodAllowed } from "./_utils.js";
import { updateConnector } from "../src/store.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return methodAllowed(res, ["POST"]);
  const body = await readBody(req);
  const connector = updateConnector(body.id, body.action);
  if (!connector) return sendJson(res, 404, { error: "Connector not found" });
  sendJson(res, 200, connector);
}
