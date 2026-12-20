// thinking: The prompt wants the worst advice actually followed, plus the cost, in one confessional line.
// thinking: A presentation disaster is specific and relatable; the cost should be time/trust, not vague embarrassment.
// thinking: Keep it under 140 characters, one line, with the advice quoted up front for instant clarity.
// thinking_revised: Tightened the cost to a contrast — three months of rebuilding versus four minutes of damage — so the consequence lands as the punchline.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "'Just wing the presentation' — I did, blanked on slide two, and spent three months rebuilding the trust I lost in four minutes.";

const limit = 140;
if (entry.length > limit) throw new Error(`entry too long: ${entry.length}/${limit}`);
if (entry.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
console.log(`chars: ${entry.length}/${limit}`);
