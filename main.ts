import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line to sell a publisher: name the game, show the hook, and leave
// a concrete moment of play (dying to teach, then facing your own habits).
const pitch =
  "Copycat Hero: you are the tutorial, dying to teach a clumsy AI hero to jump, and it copies your worst habits into the boss fight.";

const MAX_CHARACTERS = 140;

function characterCount(text: string): number {
  // Count Unicode code points, matching the gate's character limit.
  return [...text].length;
}

function validatePitch(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
  if (text.trim() !== text || text.trim().length === 0) {
    throw new Error("pitch must be trimmed and not only white space");
  }
  const count = characterCount(text);
  // Reserve one character for the trailing newline written to the file,
  // so the whole file stays inside the 1-140 character gate.
  if (count < 1 || count + 1 > MAX_CHARACTERS) {
    throw new Error(
      `pitch is ${count} characters; with its newline it must fit ${MAX_CHARACTERS}`,
    );
  }
  if (!text.includes(":")) {
    throw new Error("pitch must name the game before its hook");
  }
}

function writePitch(text: string): void {
  validatePitch(text);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${text}\n`, "utf8");
}

writePitch(pitch);
