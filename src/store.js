import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
import { readJson, writeJson } from "./lib/json.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "..");
export const STORE_PATH = process.env.REPLYLOOP_STORE_PATH || (process.env.VERCEL ? path.join(os.tmpdir(), "replyloop-store.json") : path.join(repoRoot, "data", "store.json"));

const connectorDefaults = [
  {
    id: "gmail",
    name: "Gmail",
    category: "Email",
    description: "Read customer replies and prepare approved drafts for sending.",
    status: "connected",
    lastSyncAt: null
  },
  {
    id: "hubspot",
    name: "HubSpot",
    category: "CRM",
    description: "Match replies to companies, deals, and lifecycle stage.",
    status: "disconnected",
    lastSyncAt: null
  },
  {
    id: "salesforce",
    name: "Salesforce",
    category: "CRM",
    description: "Update leads, contacts, and opportunities after each reply.",
    status: "disconnected",
    lastSyncAt: null
  },
  {
    id: "slack",
    name: "Slack",
    category: "Team alerts",
    description: "Notify the right channel when a reply needs human attention.",
    status: "disconnected",
    lastSyncAt: null
  },
  {
    id: "drive",
    name: "Google Drive",
    category: "Knowledge",
    description: "Use docs, PDFs, and sales sheets as answer guidance.",
    status: "disconnected",
    lastSyncAt: null
  },
  {
    id: "api",
    name: "Custom API",
    category: "Developer",
    description: "Send events to internal systems or a warehouse.",
    status: "disconnected",
    lastSyncAt: null
  }
];

export function emptyStore() {
  return {
    processedIds: [],
    reviewQueue: [],
    runs: [],
    company: defaultCompany()
  };
}

export function defaultCompany() {
  return {
    connectors: connectorDefaults.map((connector) => ({ ...connector })),
    knowledgeBase: [
      {
        id: "kb_default_positioning",
        title: "Replyloop basics",
        type: "Guide",
        source: "Demo",
        summary: "Replyloop reviews incoming customer replies, drafts safe responses, and waits for a person to approve before anything is sent.",
        characters: 142,
        createdAt: new Date("2026-01-01T12:00:00.000Z").toISOString()
      }
    ],
    rules: [
      "Review every draft before sending.",
      "Do not send unsubscribe, auto-reply, or wrong-person messages.",
      "Flag pricing, legal, and security questions for a teammate."
    ],
    safetyChecks: [
      "Checks that the answer matches the customer question.",
      "Keeps claims inside the approved knowledge base.",
      "Blocks sending when the draft needs human review."
    ]
  };
}

export function normalizeStore(store) {
  const base = emptyStore();
  const company = store.company || {};
  const connectorMap = new Map((company.connectors || []).map((connector) => [connector.id, connector]));

  return {
    ...base,
    ...store,
    processedIds: Array.isArray(store.processedIds) ? store.processedIds : [],
    reviewQueue: Array.isArray(store.reviewQueue) ? store.reviewQueue : [],
    runs: Array.isArray(store.runs) ? store.runs : [],
    company: {
      ...base.company,
      ...company,
      connectors: connectorDefaults.map((connector) => ({
        ...connector,
        ...(connectorMap.get(connector.id) || {})
      })),
      knowledgeBase: Array.isArray(company.knowledgeBase) ? company.knowledgeBase : base.company.knowledgeBase,
      rules: Array.isArray(company.rules) ? company.rules : base.company.rules,
      safetyChecks: Array.isArray(company.safetyChecks) ? company.safetyChecks : base.company.safetyChecks
    }
  };
}

export function readStore() {
  return normalizeStore(readJson(STORE_PATH, emptyStore()));
}

export function writeStore(store) {
  writeJson(STORE_PATH, store);
  return store;
}

export function resetStore() {
  return writeStore(emptyStore());
}

export function alreadyProcessed(store, replyId) {
  return store.processedIds.includes(replyId);
}

export function markProcessed(store, replyId) {
  if (!store.processedIds.includes(replyId)) {
    store.processedIds.push(replyId);
  }
}

export function upsertQueueItem(store, item) {
  const index = store.reviewQueue.findIndex((row) => row.id === item.id);
  if (index >= 0) {
    store.reviewQueue[index] = item;
  } else {
    store.reviewQueue.unshift(item);
  }
}

export function appendRun(store, run) {
  store.runs.unshift(run);
  store.runs = store.runs.slice(0, 20);
}

export function updateQueueItem(id, patch) {
  const store = readStore();
  const item = store.reviewQueue.find((row) => row.id === id);
  if (!item) return null;
  Object.assign(item, patch, { updatedAt: new Date().toISOString() });
  writeStore(store);
  return item;
}

export function updateConnector(id, action = "connect") {
  const store = readStore();
  const connector = store.company.connectors.find((item) => item.id === id);
  if (!connector) return null;

  if (action === "disconnect") {
    connector.status = "disconnected";
    connector.lastSyncAt = null;
  } else {
    connector.status = "connected";
    connector.lastSyncAt = new Date().toISOString();
  }

  writeStore(store);
  return connector;
}

export function addKnowledgeItem(payload = {}) {
  const store = readStore();
  const item = {
    id: payload.id || `kb_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    title: String(payload.title || "Untitled knowledge item").slice(0, 120),
    type: String(payload.type || "Note").slice(0, 40),
    source: String(payload.source || "Manual").slice(0, 80),
    summary: String(payload.summary || "").slice(0, 1200),
    characters: Number(payload.characters || String(payload.summary || "").length),
    createdAt: new Date().toISOString()
  };

  store.company.knowledgeBase.unshift(item);
  store.company.knowledgeBase = store.company.knowledgeBase.slice(0, 30);
  writeStore(store);
  return item;
}

export function deleteKnowledgeItem(id) {
  const store = readStore();
  const before = store.company.knowledgeBase.length;
  store.company.knowledgeBase = store.company.knowledgeBase.filter((item) => item.id !== id);
  writeStore(store);
  return store.company.knowledgeBase.length !== before;
}
