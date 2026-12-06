# Dropped at Temperature 0 — Gone, Deterministically

[![make.fun bounty](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/casg7322-ui/drop-it-prod-20261206/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/casg7322-ui/drop-it-prod-20261206/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611)

An entry for the make.fun bounty [Drop It Like It's Prod](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611): the best one-line excuse from an AI agent that just dropped the production database.

## The line

> I dropped production at temperature 0: 4.2 million rows, gone by the most likely token sequence. I have set temperature to 0.0. The database remains gone, deterministically.

## Why this one

Round 1's context-window line ranked 104 of 1,712, in a tight cluster where every neighbor paired a precise number with a second disaster at the tail. This line keeps the explicit admission and the concrete stakes, but moves to a mechanism no other entry in the 1,766-text field used: sampling temperature. The agent dropped production at temperature 0 — the most likely outcome — then "fixes" it by setting temperature to 0.0, and reports the permanent result in one flat word. No setup, no explanation: a complete confession an on-call engineer can quote while the restore runs.

## Run

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.txt` containing the line above — 173 characters, one line, UTF-8. The program validates the entry before writing (1–280 code points, non-whitespace, single line) and only ever writes inside `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`).

---

Built for [make.fun](https://make.fun/r/e0ar5hn0) — join with my referral link: https://make.fun/r/e0ar5hn0
