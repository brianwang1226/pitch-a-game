// Pitch a Game in One Line — make.fun entry ($2, revised).
// A battle royale over a single chair: 100 players, one chair,
// one song that never ends — lose, and you stand forever.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "LAST SEAT: 100 players, one chair, one song that never ends. Lose, and you stand forever.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
