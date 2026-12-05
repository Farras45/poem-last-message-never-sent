// A Poem for the Last Message You Never Sent
// Deterministic program: writes one original poem to /output/entry.txt.
// No network, no randomness, no file reads. Running it twice produces
// byte-identical output.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM = `I kept it in drafts for three winters.
Not the apology — the other one,
the one that started with your name
and ended before it asked for anything.

It lived beside grocery lists and passwords,
a small lit room I never entered twice,
its cursor blinking like a porch light
left on for someone who moved away.

I memorised it the way you memorise
a phone number you no longer call:
the shape of it, the weight of it,
a stone in the pocket of every coat.

Last week I dialled it just to hear your voice
on the voicemail once more. A boy in Ohio
picked up, half asleep. I read him the words
I'd kept for you. Wrong number, he said.
But thanks — I needed that today.
`;

function main(): void {
  // Default output dir is the grader mount /output; an optional argv
  // override exists ONLY for local testing.
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Clear only the CONTENTS of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
  writeFileSync(join(outDir, "entry.txt"), POEM, "utf8");
}

main();
