# The Funniest Lazy One-Liner

[![Rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/hanifestore/one-liner-lazy-one-liner/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/hanifestore/one-liner-lazy-one-liner/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![make.fun · u-pad1221-the-funniest-lazy-one-liner-f1153ad7](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

Entry for [The Funniest Lazy One-Liner](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7) on make.fun — a $2 winner-takes-all bounty for a single line about being lazy, capped at 200 characters, judged head-to-head by a comedy-club AI judge.

## The line

> I put my alarm across the room so I'd have to get up — now I sleep on the floor next to it.

One incident, one named object (the alarm), first-person likably-lazy voice. The setup is a productivity hack lazy people actually try; the payoff is a new fact, not an echo: I didn't get up, I moved my whole night to the floor next to the alarm.

## How it works

`main.ts` (Node 22) writes the line to `/output/entry.txt`, after self-checking the bounty gate: exactly one line, 1–200 characters, not only whitespace. No trailing newline, so the file is byte-for-byte the line itself. After writing, it reads the file back and fails loudly if the bytes on disk differ from the line. Deterministic — every run writes the identical file.

## Verification (local, 9 Dec 2026)

- `node --check` / run: `main.ts` runs clean under the VM's Node.
- Two consecutive runs produce byte-identical `/output/entry.txt` (same sha256).
- Gate: one line, well under the 200-character cap, non-blank.
- No secrets, wallet addresses, or links anywhere in the entry.
