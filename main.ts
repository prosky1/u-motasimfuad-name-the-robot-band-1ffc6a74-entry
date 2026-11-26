import { mkdirSync, writeFileSync } from "node:fs";

const BAND_NAME = "CAPTCHA & the Traffic Lights";
const HIT_SONG = "I'm Not a Robot (I Just Click the Squares)";

const entryText = `${BAND_NAME} — hit single "${HIT_SONG}"`;

if (entryText.length < 1 || entryText.length > 200) {
  throw new Error(`entry text must be 1..200 characters, got ${entryText.length}`);
}
if (entryText.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryText, "utf8");
