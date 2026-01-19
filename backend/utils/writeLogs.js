import fs from "fs";
import path from "path";

const LOG_DIR = path.join(process.cwd(), "logs");
const LOG_FILE = path.join(LOG_DIR, "app-log.jsonl");

function ensureLogDir() {
  if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
  }
}

/**
 * Append a JSON log entry to logs/app-log.jsonl
 * @param {string} type - log type, e.g. "info" | "error"
 * @param {object} payload - any JSON-serializable data
 */
export function writeJsonLog(type, payload = {}) {
  try {
    ensureLogDir();

    const entry = {
      timestamp: new Date().toISOString(),
      type,
      ...payload,
    };

    const line = JSON.stringify(entry) + "\n";

    // Asynchronous append, creates file if it doesn't exist
    fs.appendFile(LOG_FILE, line, "utf8", (err) => {
      if (err) {
        console.error("Failed to write log:", err);
      }
    });
  } catch (err) {
    console.error("Unexpected error in writeJsonLog:", err);
  }
}
