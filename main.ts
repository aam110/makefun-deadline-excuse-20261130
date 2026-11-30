import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The lift died between floors 4 and 5 with my laptop, my deadline, and a man practising the trombone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
