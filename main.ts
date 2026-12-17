import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fridge is no longer just an appliance; it is a witness.
const fridgeLine =
  "Fourth opening at 2 AM and he ate Biscuit's cheese; " +
  "Biscuit is awake and I want witness protection.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), fridgeLine + "\n", "utf8");
