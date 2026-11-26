import { mkdirSync, writeFileSync } from "node:fs";

const bandName = "Ctrl+Alt+Defeat";
const hitSingle = "Reboot My Heart (404 Mix)";
const entryText = `${bandName} — hit single: '${hitSingle}'.`;

function assertGateValid(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry length ${chars} outside gate range 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) {
    throw new Error("entry does not survive UTF-8 round-trip");
  }
}

assertGateValid(entryText);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
