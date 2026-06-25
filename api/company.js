import { sendJson, methodAllowed } from "./_utils.js";
import { readStore } from "../src/store.js";

export default function handler(req, res) {
  if (req.method !== "GET") return methodAllowed(res, ["GET"]);
  sendJson(res, 200, readStore().company);
}
