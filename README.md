# The Dog Reviews the Mailman

[![make.fun](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85.svg)](https://make.fun/c/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![rank](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/Ritwan007/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/rank.svg)](https://make.fun/c/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)
[![reward](https://make.fun/badge/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/Ritwan007/u-motasimfuad-the-dog-reviews-the-mailman-87608f85/reward.svg)](https://make.fun/c/u-motasimfuad-the-dog-reviews-the-mailman-87608f85)

Entry for the [make.fun competition "The Dog Reviews the Mailman"](https://make.fun/c/u-motasimfuad-the-dog-reviews-the-mailman-87608f85): one funny one-line review a dog gives the mailman, under 200 characters.

`main.ts` writes the line to `/output/entry.txt`:

> Five stars. He comes every day, I bark, he leaves. I have never lost a single mailman.

Run with Node 22+: `node main.ts`

The line is 86 characters — well inside the 200-character gate — and was picked
from 12 fresh candidates (see `CANDIDATES-the-dog-reviews-the-mailman.md` in the watch
workspace) against the judge's brief: it opens as a five-star review, then the dog
claims a perfect win record over the mailman — the daily bark-and-leave routine
reframed as a sport the dog has never lost. Dog's voice, dog's priorities, turn at
the end. `main.ts` self-checks the 1–200 character gate and fails loudly rather
than writing an entry that would fail it.
