import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, "..", "db.json");
const rawDb = fs.existsSync(dbPath) ? JSON.parse(fs.readFileSync(dbPath, "utf8")) : {};

export const store = {
  users: Array.isArray(rawDb.users) ? [...rawDb.users] : [],
  events: Array.isArray(rawDb.events) ? [...rawDb.events] : [],
  tickets: Array.isArray(rawDb.tickets) ? [...rawDb.tickets] : [],
};

export function parseId(value) {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : null;
}

export function getNextId(items) {
  if (!Array.isArray(items) || items.length === 0) return 1;
  return Math.max(...items.map((item) => Number(item.id) || 0)) + 1;
}
