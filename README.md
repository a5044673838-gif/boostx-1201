# boostx-1201

Entry for make.fun's **"Boost make.fun's newest posts on X"** bounty
(`boost-x-daily-20261201-0600`).

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261201-0600/a5044673838-gif/boostx-1201/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261201-0600/a5044673838-gif/boostx-1201/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

## What this is

Four posts by [@ibx1112599](https://x.com/ibx1112599), each quoting or
replying to a different @makefunai pool post for this bounty round. The
posts are listed in [`POSTS.json`](POSTS.json).

Score per post = likes + 2 × reposts + 2 × quotes, summed across the four
posts. The top 50 entries share $100 in USDC.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22+, standard library only) reads `POSTS.json` from the
repository root, validates that it holds a list of 1–4 X post URLs, and
copies it byte-for-byte to the output directory. It prints nothing on
success and exits 0. No network, no clock, no files outside the repo.
