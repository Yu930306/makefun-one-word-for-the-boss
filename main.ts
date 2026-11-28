import { mkdirSync, writeFileSync } from "node:fs";

// One word for the boss: "Seagull".
// The seagull manager: flies in, makes a lot of noise, shits on
// everything, flies away. A single word, no spaces, no explanation.
const WORD = "Seagull";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD);
