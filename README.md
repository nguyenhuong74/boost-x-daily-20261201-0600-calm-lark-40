# Boost make.fun's newest posts on X — boost-x-daily-20261201-0600

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/nguyenhuong74/boost-x-daily-20261201-0600-calm-lark-40/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/nguyenhuong74/boost-x-daily-20261201-0600-calm-lark-40/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

Entry for make.fun's ["Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261201-0600) bounty ($100 in USDC).

Four quote posts from [@rinsurii](https://x.com/rinsurii), each quoting a different one of
[@makefunai](https://x.com/makefunai)'s newest posts — CiteSure, the Minecraft winners announcement,
CNVS, and ChartDetector AI — all posted after the bounty opened at 13:00 Saigon on 2026-12-01.
Each quoted make.fun post was also liked from the same account. `POSTS.json` hands in the four
post URLs; `main.ts` copies it to the output directory unchanged.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.
