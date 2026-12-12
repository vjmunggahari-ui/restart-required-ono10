import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restart required to install updates. Your 40 unsaved tabs have been notified and are writing their wills.";

if (line.length < 1 || line.length > 199) {
  throw new Error(
    `gate check failed: entry must be 1-199 characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line without newlines");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}

writeFileSync("/output/entry.txt", line, "utf8");
