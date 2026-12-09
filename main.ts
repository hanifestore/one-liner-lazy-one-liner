// The Funniest Lazy One-Liner — entry program (Node 22, main.ts)
//
// Machine (makefun-winning-patterns §1.12): ONE incident with ONE named
// object — the alarm clock moved across the room. The joke's engine is the
// productivity hack itself: the setup is a real thing lazy people actually
// do, and the payoff is a NEW FACT (§1.4), not an echo — I did not get up,
// I relocated my whole night to the floor next to the alarm. First person,
// likably lazy voice (§1.5/§1.6); no numbers forced in (§1.3 — the line
// needs no number, the alarm is the specific artefact); ~90 chars, tight
// (§1.8 — a short joke wants 82–101). Deliberate deviation (§6): no
// setup→escalation→punchline stack, no big numbers, one em-dash turn.
//
// QA (§1.13, "happened vs assembled"): (a) retellable tomorrow without
// re-reading — yes, one image: alarm across the room, me on the floor.
// (b) one thing only in this line — the alarm across the room, and the
// floor next to it. (c) last clause is a new fact, not an echo: sleeping on
// the floor was never in the setup. Blind bounty, no leaderboard to check
// (§1.10 blind path) — the 3 answers above are the QA.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I put my alarm across the room so I'd have to get up — now I sleep on the floor next to it.";

// Self-checks matching the bounty gate: one line, 1–200 characters,
// not only whitespace. If any check fails, fail loudly instead of
// writing a file the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, gate allows 1–200`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what landed on disk must be byte-for-byte the line
// above — no trailing newline, no encoding surprise. If the grader runs
// this twice, both runs must produce the identical file.
const onDisk = readFileSync("/output/entry.txt", "utf8");
if (onDisk !== LINE) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from LINE");
}
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
