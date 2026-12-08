// One Sentence to Grow AgentQuest
// Entry for the make.fun bounty
// https://make.fun/bounty/u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
//
// The program writes a single sentence — one concrete idea for growing
// AgentQuest toward more badge mints and more daily check-ins — to
// /output/entry.txt. The sentence is a fixed constant: no network, no
// clock, no randomness, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Require three consecutive daily check-ins to mint any badge, and show a live 'one check-in away' counter on every profile, so the last day feels too close to skip and every streak ends in a mint.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

// The gate allows 1 to 240 characters; fail loudly instead of shipping
// an entry the scorer would refuse.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(
    `entry sentence must be 1-240 characters, got ${SENTENCE.length}`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
