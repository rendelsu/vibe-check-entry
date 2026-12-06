import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const line =
  "My codebase is grandma's junk drawer with a build pipeline: three date libraries, a file named doNotTouch.js, and a 2021 comment that just says 'sorry' — somehow the batteries always work.";

if (line.trim().length < 1 || line.length > 199) {
  throw new Error("entry line must be 1 to 199 characters");
}

const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
