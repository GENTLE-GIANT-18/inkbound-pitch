// inkbound-pitch — make.fun entry for the
// "Pitch a Game in One Line" bounty
// (u-shino-pitch-a-game-in-one-line-a0014c57).
//
// The whole entry is one line pitching an original game: Inkbound, a
// platformer where every jump spends a drop of your own ink, and
// running out mid-air makes the level forget you were ever there.
//
// The program writes that line to /output/entry.txt, where the sealed
// gate checks it is UTF-8 text of 1 to 140 characters. The pitch
// names the game, states its one mechanic, and ends on a concrete
// moment of play: the jump you cannot take back.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Inkbound: a platformer where every jump spends a drop of your own ink \u2014 run out mid-air and the level forgets you were ever there.";

// Where the entry goes: /output in the grader, MAKEFUN_OUTPUT_DIR anywhere else.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${join(outDir, "entry.txt")}`);
