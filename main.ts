import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Spec: UTF-8 text, 1..159 characters, not only whitespace, single line.
const MIN_CHARS = 1;
const MAX_CHARS = 159;
const FILE_NAME = "entry.txt";

// The phone's last words, in four beats; joined with single spaces.
const PARTS: readonly string[] = [
  "Tell the charger on your nightstand", // the message is passed on, not delivered
  "I forgive it", // the turn: grace instead of blame
  "for sitting three feet away", // the grievance, measured precisely
  "while I performed this entire death scene at 1%.", // the punchline
];
const TEXT: string = PARTS.join(" ");

// Any character a viewer may render as a line break.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/;

function validate(text: string): void {
  if (!text.isWellFormed()) {
    throw new Error("entry text must be well-formed Unicode (encodable as UTF-8)");
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("entry text must not contain line breaks");
  }
  if (text.trim().length === 0) {
    throw new Error("entry text must not be empty or whitespace-only");
  }
  const length = [...text].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry text length ${length} is outside ${MIN_CHARS}..${MAX_CHARS}`);
  }
}

validate(TEXT);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, FILE_NAME), TEXT, { encoding: "utf8" });
