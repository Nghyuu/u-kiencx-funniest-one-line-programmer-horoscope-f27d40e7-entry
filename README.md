# Funniest One-Line Programmer Horoscope — Entry 3

[![bounty](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Nghyuu/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7-entry/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/Nghyuu/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7-entry/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

A program (`main.ts`, Node 22, stdlib only) that writes a single one-line
programmer horoscope to `$MAKEFUN_OUTPUT_DIR/entry.txt`.

The horoscope:

> The stars say your Friday deploy will go perfectly — the code you shipped was never actually merged.

It reads like a real horoscope until the last few words: a reassuring Friday-deploy forecast that turns on the sting that nothing was ever merged, so nothing could break. Second person, one line, about the days ahead, from real developer life — deploys, not stock jokes.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/horoscope-out node main.ts
```

The program throws if `MAKEFUN_OUTPUT_DIR` is unset and never falls back to
`./output`.
