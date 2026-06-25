import path from "node:path";
import { fileURLToPath } from "node:url";
import { readJson } from "../lib/json.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const leadsPath = path.resolve(__dirname, "..", "fixtures", "leads.json");

export function resolveLead(reply) {
  const leads = readJson(leadsPath, []);
  const lead = leads.find((row) => row.email.toLowerCase() === reply.from.toLowerCase());
  if (lead) return lead;

  const [firstName] = reply.from.split("@")[0].split(".");
  return {
    email: reply.from,
    firstName: capitalize(firstName || "there"),
    lastName: "",
    title: "Unknown",
    company: "Unknown company",
    companySize: "Unknown",
    industry: "Unknown",
    specificDetail: "We only have the inbound reply and prior outreach context."
  };
}

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
