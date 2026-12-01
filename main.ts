// main.ts — the entry gate for this make.fun submission.
//
// Its only job: copy POST.json (which holds the URL of the X post that
// carries the video) into the output directory make.fun reads from.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POST.json");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}

copyFileSync(source, join(outDir, "POST.json"));
console.log(`POST.json copied to ${join(outDir, "POST.json")}`);
