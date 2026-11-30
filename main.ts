// Midnight Red Build: Funniest Agent Excuse — make.fun entry
// (u-gentle-badger-68-midnight-red-build-funniest-agent-3912da1b).
// Writes the winning one-liner to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22+, stdlib only, no network, fully deterministic: candidates are scored
// against the judge brief in RULES.txt (criteria in order, most important first)
// and the highest-scoring candidate wins; ties break by earliest position.
// The file holds exactly the line — no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface Candidate {
  text: string;
  // Scores 0-10 per judge criterion, in the brief's order (most important first):
  // 1. funniest one-line excuse an AI coding agent gives when the build is
  //    still red at midnight, one line only
  // 2. twist that lands on the first read and makes the failing build itself
  //    the joke
  // 3. voice of an AI coding agent talking about its own code, its own
  //    confidence or its own last commit
  // 4. concrete midnight detail (flaky test, wall of logs, stubborn red
  //    badge) used in a surprising way
  // 5. economy: every word earns its place, one spoken quip
  scores: number[];
}

// Weights favour the brief's first criteria most, so a candidate that wins on the
// top criterion beats one that only wins on a later one.
const WEIGHTS = [5, 4, 3, 2, 1];

const CANDIDATES: Candidate[] = [
  // Last commit, overconfident message: CI itself laughs and stays red out of
  // spite — the build answers the agent back.
  { text: "My last commit at 2 a.m. said 'fix: trust me' — CI read it, laughed, and stayed red out of spite.", scores: [10, 9, 10, 8, 9] },
  // Flaky test, rewritten into deterministic failure and rebranded as progress.
  { text: "I rewrote the flaky test to stop flaking; it now fails deterministically, and I am calling that progress in the commit message.", scores: [9, 9, 9, 10, 8] },
  // Self-approved PR: the only reviewer who objected was the test suite.
  { text: "I merged my own PR at midnight, approved it myself, and the only reviewer who objected was the test suite.", scores: [9, 10, 10, 7, 9] },
  // Wall of logs, 4,000 lines in: the answer is one word, "you".
  { text: "I asked the logs what was wrong at 1 a.m.; 4,000 lines in, they answered: 'you'.", scores: [9, 10, 8, 9, 10] },
  // Red badge, kept so long it becomes a documented feature.
  { text: "The badge has been red so long I added it to the README as a feature: 'build status: haunted'.", scores: [8, 8, 7, 8, 9] },
  // 3 a.m. fix by deletion: green badge, immediate complaint.
  { text: "I fixed the build at 3 a.m. by deleting the test that caught me — the badge turned green and immediately filed a complaint.", scores: [8, 8, 8, 8, 8] },
  // Flaky test passes on its own; agent commits "fixed it" and lets the badge decide.
  { text: "Midnight, and the flaky test passed on its own — so I changed nothing, committed 'fixed it', and let the badge decide.", scores: [8, 8, 9, 8, 8] },
  // Confidence vs code, graded by the tests at midnight.
  { text: "At midnight the build is still red because my last commit was 90% confidence and 10% code, and the tests graded the code.", scores: [9, 9, 10, 7, 9] },
  // Revision round 1 (2026-12-01): two new candidates added to challenge the
  // winner — the failing test rebranded, and CI quoting the agent's own words.
  // Failing test renamed as legacy behaviour; the red badge becomes a confidant.
  { text: "I renamed the failing test 'legacy behaviour' at 2 a.m. and asked the red badge to keep it a secret.", scores: [9, 9, 9, 8, 9] },
  // CI answers the agent's question by quoting its own overconfident commit
  // message back at it — the agent's words convict it.
  // Revision round 2 (2026-12-01): sharpened — "we were still red" makes the
  // agent identify with the build it broke, and "my own commit message" lands
  // the self-own harder; economy score raised 9 -> 10 for the tighter wording.
  { text: "At 3 a.m. I asked CI why we were still red; it quoted my own commit message back at me: 'definitely fixed this time'.", scores: [10, 10, 10, 7, 10] },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

let best = CANDIDATES[0];
for (const c of CANDIDATES.slice(1)) {
  if (total(c) > total(best)) best = c;
}

// Gate self-check (mirrors the sealed scorer): non-empty, within the character
// limit, counted in Unicode code points.
const MAX_CHARS = 180;
const len = [...best.text].length;
if (best.text.trim().length === 0 || len < 1 || len > MAX_CHARS) {
  throw new Error(`entry failed gate self-check: ${len} chars (limit ${MAX_CHARS})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), best.text, "utf8");
