import { sendJson, methodAllowed } from "./_utils.js";
import { getInbox } from "../src/inbox.js";

export default function handler(req, res) {
  if (req.method !== "GET") return methodAllowed(res, ["GET"]);
  const url = new URL(req.url, "http://localhost");
  sendJson(res, 200, getInbox(url.searchParams.get("mode") || "fixtures"));
}
