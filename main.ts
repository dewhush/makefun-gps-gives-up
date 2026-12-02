// Where the GPS Finally Gives Up — writes the surrender line to the output dir
import { mkdirSync, writeFileSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, "You have arrived at wherever this is. Honestly, I have no idea where we are either.\n");
