import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const alibi =
  "I wasn't keeping you asleep; I was sitting on your phone so you wouldn't text your ex 'u up?' at 3 a.m. again — lateness was collateral.";

const destination = "/output/entry.txt";

// Self-check the gate's shape before writing: one non-blank line,
// at most 160 characters, so a future edit cannot silently break it.
const characters = [...alibi].length;
if (characters < 1 || characters > 160) {
  throw new Error(`alibi must be 1-160 characters, got ${characters}`);
}
if (alibi.includes("\n") || alibi.includes("\r") || alibi.trim() === "") {
  throw new Error("alibi must be a single non-blank line");
}

mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, alibi, { encoding: "utf8", mode: 0o644 });
chmodSync(destination, 0o644);
