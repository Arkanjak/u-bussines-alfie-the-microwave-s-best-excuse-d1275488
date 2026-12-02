import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I quit heating halfway, but the turntable kept spinning so your soup could take the scenic route to room temperature.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
