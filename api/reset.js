import { sendJson, methodAllowed } from "./_utils.js";
import { resetStore } from "../src/store.js";

export default function handler(req, res) {
  if (req.method !== "POST") return methodAllowed(res, ["POST"]);
  sendJson(res, 200, resetStore());
}
