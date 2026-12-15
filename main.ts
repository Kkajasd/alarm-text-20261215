// The 5 A.M. Alarm Clock Text-Off.
// Gate: /output/entry.txt, UTF-8, 1-140 characters, ending with a period.
// Judge: funniest one-line text an alarm clock sends at 5 A.M.; fresh
// and surprising with a clean punch; familiar snooze-button material
// and self-explaining jokes lose.
//
// Candidates weighed:
//  A. "Good morning. I have seen what you were doing at 2 a.m. and we
//     both know why this hurts."
//     DECENT: the knowing-clock angle is fresh, but "why this hurts"
//     trails off instead of punching.
//  B. "Rise and shine. Your future self asked me to be rude about the
//     decisions you made at 2 a.m."
//     REJECTED: two familiar beats (future self, 2 a.m. decisions)
//     stacked; reads assembled rather than surprising.
//  C. Draft winner: the alarm as the only party who took last night's
//     confident plan seriously, mildly betrayed on the owner's behalf.
//     No snooze button anywhere near it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision (draft -> final):
//  - "You set me last night" -> "Yesterday-you set me": splitting the
//    owner into yesterday-you and the person being texted is the
//    joke's engine, so it should arrive in the first three words
//    after "Wake up." rather than being implied.
//  - "believed you" -> "believed them": keeps the two-selves split
//    consistent to the last word and makes the clock the loyal one
//    in a tiny three-character drama. Ends on a period, per the gate.
const line =
  "Wake up. Yesterday-you set me with total confidence, and I refuse to be the only one who believed them.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
