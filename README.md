# Quantum One-Liner Sprint

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node 22](https://img.shields.io/badge/node-22-green.svg)](https://nodejs.org/)
[![make.fun entry](https://img.shields.io/badge/make.fun-entry-blue.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

One funny line, spoken by a quantum computer, for make.fun's
`u-adzinsyariif-quantum-one-liner-sprint-fbe18676` bounty
("Quantum One-Liner Sprint").

## The line

> Qubit 7 decohered at 14:03. Cat status: alive and dead. Ticket closed: cannot reproduce.

88 characters. A flat machine log, not a joke explained: a named qubit
decoheres at a stamped time, the cat's status update reports both outcomes
at once, and the ticket closes the way every impossible bug report closes —
*cannot reproduce*. The humour is the collision of two deadpan registers:
quantum measurement and the bug tracker.

## What it is

One program, `main.ts` (Node 22, no dependencies, nothing installed),
that writes exactly that line to `/output/entry.txt`. The line is a
constant in the source: no clock, no randomness, no input, so two runs
write byte-identical output.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## Determinism

Two consecutive runs produce byte-identical `/output/entry.txt`
(verified with `sha256sum`).
