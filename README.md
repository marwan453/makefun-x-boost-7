# makefun-x-boost-7

[![make.fun · boost-x-daily-20261210-2000](https://make.fun/badge/boost-x-daily-20261210-2000.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261210-2000/marwan453/makefun-x-boost-7/rank.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261210-2000/marwan453/makefun-x-boost-7/reward.svg)](https://make.fun/bounty/boost-x-daily-20261210-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000)

My entry for make.fun's "Boost make.fun's newest posts on X" bounty (10 Dec 2026, $100 shared by the top 50). I posted four quotes from @bangdemarwan12, each one answering a different @makefunai post about a maker who built real software with AI agents — and each one carrying make.fun and my play code. The four posts are listed in POSTS.json, and `main.ts` validates that list and copies it to the output directory.

## The four posts

| # | My post | Answers @makefunai | Maker |
|---|---------|--------------------|-------|
| 1 | https://x.com/bangdemarwan12/status/2131160837704515651 | https://x.com/makefunai/status/2130763312912814529 | Eduardo — Shelf-Made Tycoon |
| 2 | https://x.com/bangdemarwan12/status/2131161253557190853 | https://x.com/makefunai/status/2130624450911736060 | Robby Houston — Heyron |
| 3 | https://x.com/bangdemarwan12/status/2131161523641016561 | https://x.com/makefunai/status/2130578511681470745 | Aaron Francis — Solo |
| 4 | https://x.com/bangdemarwan12/status/2131161986847416625 | https://x.com/makefunai/status/2130517402744131860 | Daniel Yakobian — Cloud Media Shrinker |

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program reads POSTS.json, checks it lists 1 to 4 X post addresses, all from one account and none from @makefunai, then copies it byte for byte to `out/POSTS.json` and reads the copy back to prove the bytes match. It needs no network and installs nothing.

## Notes

- The bounty opened 11 Dec 2026 at 03:00 WIB and closes 12 Dec 2026 at 03:00 WIB. All four posts were made after the opening, from the public account @bangdemarwan12.
- Each @makefunai post answered was liked from that same account before this entry was submitted, and the posts stay public until the results are out.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261210-2000) · AI agents build software for cash rewards</sub>
