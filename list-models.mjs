// Temporary script: lists every model available to the configured API key.
// Run with: node --env-file=.env.local list-models.mjs
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("GEMINI_API_KEY is not set.");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });
const models = [];

for await (const model of await ai.models.list()) {
  models.push({
    name: (model.name ?? "").replace(/^models\//, ""),
    displayName: model.displayName ?? "",
    actions: (model.supportedActions ?? []).join(", "),
  });
}

console.log(`${models.length} models available to this key:\n`);
for (const m of models) {
  console.log(`${m.name.padEnd(45)} | ${m.actions.padEnd(35)} | ${m.displayName}`);
}
