# Quantum One-Liner Sprint

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js 22](https://img.shields.io/badge/Node.js-22-green.svg)](https://nodejs.org/)
[![make.fun entry](https://img.shields.io/badge/make.fun-entry-blue.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

One line a quantum computer would say — flat, precise, and already giving up on the answer.

## The line

> Qubit 7 decohered at 03:14:07. It was both the correct answer and a rounding error, so I filed it under 'observed' and moved on.

The joke is the machine's voice: it reports a decoherence event like a clerk filing paperwork. The qubit was both right and wrong at once — superposition as an admin problem, closed the moment anyone looked at it.

## Run

```bash
node main.ts
```

This writes the line to `/output/entry.txt` (UTF-8, 1–280 characters).

## Determinism

`main.ts` has no dependencies, no clock, no randomness, and no input. Every run writes byte-identical output.
