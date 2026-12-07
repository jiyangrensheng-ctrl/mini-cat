// Cat's Review entry: emits the cat's verdict into entry.txt. Deterministic, offline, no randomness.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
function emitCatReview(): void {
  const catOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(catOutDir, { recursive: true });
  const review = "Two stars: the food is late, the lap is bony, and he keeps closing doors like he pays rent.";
  writeFileSync(join(catOutDir, 'entry.txt'), review + '\n');
}
emitCatReview();
