import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runMorningBatch } from "./orchestrator.js";
import { getInbox } from "./inbox.js";
import { addKnowledgeItem, deleteKnowledgeItem, readStore, resetStore, updateConnector, updateQueueItem } from "./store.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
const publicDir = path.join(repoRoot, "public");
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml"
};

const server = http.createServer(async (req, res) => {
  try {
    if (req.url.startsWith("/api/")) {
      await handleApi(req, res);
      return;
    }
    serveStatic(req, res);
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { error: "Internal server error" });
  }
});

server.listen(port, host, () => {
  console.log(`Replyloop running at http://${host}:${port}`);
});

async function handleApi(req, res) {
  if (req.method === "GET" && req.url === "/api/store") {
    sendJson(res, 200, readStore());
    return;
  }

  if (req.method === "GET" && req.url === "/api/company") {
    sendJson(res, 200, readStore().company);
    return;
  }

  if (req.method === "GET" && req.url.startsWith("/api/inbox")) {
    const url = new URL(req.url, "http://localhost");
    sendJson(res, 200, getInbox(url.searchParams.get("mode") || "fixtures"));
    return;
  }

  if (req.method === "POST" && req.url === "/api/run") {
    const body = await readBody(req);
    const result = await runMorningBatch({ mode: body.mode });
    sendJson(res, 200, result);
    return;
  }

  if (req.method === "POST" && req.url === "/api/reset") {
    sendJson(res, 200, resetStore());
    return;
  }

  if (req.method === "POST" && req.url === "/api/item") {
    const body = await readBody(req);
    const item = updateQueueItem(body.id, body.patch || {});
    if (!item) {
      sendJson(res, 404, { error: "Queue item not found" });
      return;
    }
    sendJson(res, 200, item);
    return;
  }

  if (req.method === "POST" && req.url === "/api/connector") {
    const body = await readBody(req);
    const connector = updateConnector(body.id, body.action);
    if (!connector) {
      sendJson(res, 404, { error: "Connector not found" });
      return;
    }
    sendJson(res, 200, connector);
    return;
  }

  if (req.method === "POST" && req.url === "/api/knowledge") {
    const body = await readBody(req);
    sendJson(res, 200, addKnowledgeItem(body));
    return;
  }

  if (req.method === "POST" && req.url === "/api/knowledge/delete") {
    const body = await readBody(req);
    const deleted = deleteKnowledgeItem(body.id);
    sendJson(res, deleted ? 200 : 404, { deleted });
    return;
  }

  sendJson(res, 404, { error: "Not found" });
}

function serveStatic(req, res) {
  const cleanPath = req.url.split("?")[0] === "/" ? "/index.html" : req.url.split("?")[0];
  const filePath = path.normalize(path.join(publicDir, cleanPath));
  if (!filePath.startsWith(publicDir)) {
    sendJson(res, 403, { error: "Forbidden" });
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    sendJson(res, 404, { error: "Not found" });
    return;
  }

  const ext = path.extname(filePath);
  res.writeHead(200, { "content-type": mimeTypes[ext] || "application/octet-stream" });
  fs.createReadStream(filePath).pipe(res);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}
