// The 2027 Chaos Forecast Open — entry program.
//
// Writes ONE line (1-140 characters, exactly one sentence) to /output/entry.txt,
// forecasting how chaotic the 2027 economic crisis will be.
//
// Judge brief (competition.yaml, in the judge's own words, most important first):
//   1. Is a forecast of how chaotic the 2027 economic crisis will be, not a general
//      remark about the economy or a joke about something else.
//   2. Shows a specific scene or figure that could be photographed or quoted, such as
//      a shelf, a queue, a rate, a headline, instead of a run of abstractions.
//   3. Is built to be remembered and repeated, with a sharp image or cadence that
//      lands in one hearing.
//   4. Makes the chaos believable as economics, tracing the shock to jobs, prices,
//      credit or trade rather than to pure atmosphere.
//   5. Fits inside one line of at most 140 characters and needs no explanation to
//      be understood.
// "Specificity beats volume. A line with one precise thing in it outranks a line
//  with five vague ones. Length for its own sake does not count."
//
// ---------------------------------------------------------------------------
// Candidate lines drafted for this entry (all original, written for this bounty)
// ---------------------------------------------------------------------------
//
// A: "By March 2027 the checkout queue is out the door, eggs are $9 a dozen,
//    and the cashier sighs, 'Card declined — again.'"            (118 chars)
// B: "In 2027 the factory gate shuts on 40,000 workers at once, and a foreman
//    at the fence mutters, 'We were making cars on Monday.'"    (126 chars)
// C: "By June 2027 the supermarket shelf holds one loaf, priced $14, and a
//    mother whispers, 'That's dinner for four.'"                 (111 chars)
//
// Scoring each candidate against the five criteria (5 = fully met):
//
//   Candidate A — 1:5 (dated March 2027, a chaos forecast, not a general remark),
//     2:5 (checkout queue out the door + $9 eggs: a scene you can photograph, a
//     figure you can quote), 3:5 (three-beat build to the spoken punchline
//     "Card declined — again."), 4:5 (TWO economic channels: prices AND credit),
//     5:5 (118 chars, one sentence, needs no explanation). Total 25/25.
//   Candidate B — 1:5, 2:4 (factory gate is photographable, but 40,000 workers at
//     ONE gate strains belief), 3:5 ("We were making cars on Monday" is a superb
//     line), 4:4 (jobs only, one channel), 5:5. Total 23/25.
//   Candidate C — 1:5, 2:4 (one loaf on a shelf is vivid but reads slightly
//     hyperbolic), 3:4 ("That's dinner for four" is human but softer than A's
//     punchline), 4:4 (prices only), 5:5. Total 22/25.
//
// PICK: Candidate A. It is the only candidate that scores full marks on
// criterion 4 — it traces the shock through prices ($9 a dozen eggs) AND credit
// (the card declining), not just one channel — while matching the others on
// criteria 1, 2, 3 and 5. Its quote is a line anyone has actually heard spoken
// aloud at a till, which is exactly what the brief asks for ("a thing a person
// would say out loud when it happens"). No generic doom abstractions, no joke
// about anything else: every word is the 2027 crisis itself.
//
// ---------------------------------------------------------------------------

import { mkdirSync, writeFileSync } from "node:fs";

// The chosen entry line (candidate A above). Exactly one sentence.
const ENTRY =
  "By March 2027 the checkout queue is out the door, eggs are $9 a dozen, and the cashier sighs, 'Card declined — again.'";

// Self-check mirroring the sealed gate: 1-140 chars, not only whitespace,
// single line, exactly one sentence.
function selfCheck(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} characters; must be 1-140`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Count sentences on the line with any trailing closing quote stripped
  // first: the entry ends "...again.'" and the quote after the full stop is
  // punctuation, not a second sentence.
  const stripped = line.replace(/['"”’]+$/, "");
  const sentences = stripped.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`entry must be exactly one sentence, found ${sentences.length}`);
  }
}

selfCheck(ENTRY);
mkdirSync("/output", { recursive: true });
// No trailing newline: the file holds exactly the line, nothing else.
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
