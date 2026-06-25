import { runMorningBatch } from "../src/orchestrator.js";

const mode = process.argv[2] || "fixtures";
const result = await runMorningBatch({ mode });
console.log(JSON.stringify(result.run, null, 2));
